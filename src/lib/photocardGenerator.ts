import fs from "fs";
import os from "os";
import path from "path";

const CARD_SIZE = 1080;
const PHOTO_X = 44;
const PHOTO_Y = 114;
const PHOTO_W = 992;
const PHOTO_H = 560;

let fontReady = false;

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatBengaliDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function setupFontConfig(): string {
  const fontsDir = path.join(process.cwd(), "fonts");
  const fontFile = path.join(fontsDir, "HindSiliguri-Bold.ttf");

  if (!fontReady) {
    try {
      const cacheDir = path.join(os.tmpdir(), "pc-fc-cache");
      const confPath = path.join(os.tmpdir(), "pc-fonts.conf");
      fs.mkdirSync(cacheDir, { recursive: true });

      const xml = `<?xml version="1.0"?>
<fontconfig>
  <dir>${escapeXml(fontsDir)}</dir>
  <cachedir>${escapeXml(cacheDir)}</cachedir>
</fontconfig>`;

      fs.writeFileSync(confPath, xml, "utf8");
      process.env.FONTCONFIG_FILE = confPath;
    } catch (err) {
      console.error("Fontconfig setup warning:", err);
    }
    fontReady = true;
  }

  return fontFile;
}

async function fetchPhotoBuffer(imageUrl: string): Promise<Buffer | null> {
  if (!imageUrl || !imageUrl.startsWith("http")) return null;
  try {
    const res = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) return null;
    const arrayBuf = await res.arrayBuffer();
    if (arrayBuf.byteLength < 500) return null;
    return Buffer.from(arrayBuf);
  } catch {
    return null;
  }
}

export async function generatePhotocardBuffer(input: {
  title: string;
  category: string;
  image: string;
  date?: Date;
}): Promise<Buffer> {
  // sharp ইমপোর্ট করার আগেই FONTCONFIG_FILE সেট করা জরুরি
  const fontFile = setupFontConfig();
  const hasFontFile = fs.existsSync(fontFile);
  const { default: sharp } = await import("sharp");

  const cleanTitle = input.title.trim().slice(0, 140);
  const cleanCategory = (input.category || "সর্বশেষ").trim().slice(0, 24);
  const dateText = formatBengaliDate(input.date || new Date());

  const renderPangoText = async (opts: {
    text: string;
    color: string;
    dpi: number;
    maxWidth: number;
    maxHeight?: number;
    align?: "left" | "centre" | "right";
  }) => {
    const { data, info } = await sharp({
      text: {
        text: `<span foreground="${opts.color}">${escapeXml(opts.text)}</span>`,
        font: "Hind Siliguri Bold",
        ...(hasFontFile ? { fontfile: fontFile } : {}),
        width: opts.maxWidth,
        align: opts.align || "left",
        dpi: opts.dpi,
        rgba: true,
        wrap: "word-char",
      },
    })
      .png()
      .toBuffer({ resolveWithObject: true });

    if (
      (opts.maxHeight && info.height > opts.maxHeight) ||
      info.width > opts.maxWidth
    ) {
      return sharp(data)
        .resize({
          width: opts.maxWidth,
          height: opts.maxHeight || info.height,
          fit: "inside",
          withoutEnlargement: true,
        })
        .png()
        .toBuffer({ resolveWithObject: true });
    }

    return { data, info };
  };

  // ১. মূল সংবাদ ছবি প্রসেস করা (মুখ যেন না কাটে সেজন্য attention crop)
  const rawPhoto = await fetchPhotoBuffer(input.image);
  const roundedMask = Buffer.from(
    `<svg width="${PHOTO_W}" height="${PHOTO_H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${PHOTO_W}" height="${PHOTO_H}" rx="18" ry="18" fill="#ffffff" />
    </svg>`
  );

  let photoLayer: Buffer;
  if (rawPhoto) {
    try {
      photoLayer = await sharp(rawPhoto)
        .resize(PHOTO_W, PHOTO_H, { fit: "cover", position: "attention" })
        .composite([{ input: roundedMask, blend: "dest-in" }])
        .png()
        .toBuffer();
    } catch {
      photoLayer = await sharp({
        create: {
          width: PHOTO_W,
          height: PHOTO_H,
          channels: 4,
          background: { r: 30, g: 41, b: 59, alpha: 1 },
        },
      })
        .composite([{ input: roundedMask, blend: "dest-in" }])
        .png()
        .toBuffer();
    }
  } else {
    photoLayer = await sharp({
      create: {
        width: PHOTO_W,
        height: PHOTO_H,
        channels: 4,
        background: { r: 30, g: 41, b: 59, alpha: 1 },
      },
    })
      .composite([{ input: roundedMask, blend: "dest-in" }])
      .png()
      .toBuffer();
  }

  // ২. সব বাংলা টেক্সট লেয়ার রেন্ডার করা
  const headlineDpi =
    cleanTitle.length <= 45 ? 295 : cleanTitle.length <= 78 ? 255 : 220;

  const [brandText, categoryText, dateLabel, headlineText, footerLeft, footerRight] =
    await Promise.all([
      renderPangoText({
        text: "প্রতিদিনের চিত্র",
        color: "#FFFFFF",
        dpi: 215,
        maxWidth: 520,
        maxHeight: 56,
      }),
      renderPangoText({
        text: cleanCategory,
        color: "#FFFFFF",
        dpi: 145,
        maxWidth: 320,
        maxHeight: 38,
      }),
      renderPangoText({
        text: dateText,
        color: "#E2E8F0",
        dpi: 120,
        maxWidth: 360,
        maxHeight: 32,
      }),
      renderPangoText({
        text: cleanTitle,
        color: "#FFFFFF",
        dpi: headlineDpi,
        maxWidth: 968,
        maxHeight: 255,
        align: "centre",
      }),
      renderPangoText({
        text: "বিস্তারিত পড়ুন কমেন্টের লিংকে",
        color: "#FDE047",
        dpi: 138,
        maxWidth: 560,
        maxHeight: 38,
      }),
      renderPangoText({
        text: "protidinerchitro.site",
        color: "#FFFFFF",
        dpi: 132,
        maxWidth: 380,
        maxHeight: 36,
      }),
    ]);

  // ৩. ব্যাকগ্রাউন্ড, হেডার, ক্যাটাগরি পিল, তারিখ ব্যাজ ও ফুটার ফ্রেম (SVG)
  const pillW = Math.min(360, categoryText.info.width + 44);
  const pillH = 48;
  const pillX = CARD_SIZE - 44 - pillW;
  const pillY = 30;

  const dateBadgeW = Math.min(400, dateLabel.info.width + 32);
  const dateBadgeH = 38;
  const dateBadgeX = PHOTO_X + PHOTO_W - dateBadgeW - 16;
  const dateBadgeY = PHOTO_Y + PHOTO_H - dateBadgeH - 16;

  const frameSvg = Buffer.from(
    `<svg width="${CARD_SIZE}" height="${CARD_SIZE}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F172A" />
          <stop offset="65%" stop-color="#0B1324" />
          <stop offset="100%" stop-color="#070D19" />
        </linearGradient>
        <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#991B1B" />
          <stop offset="55%" stop-color="#7F1D1D" />
          <stop offset="100%" stop-color="#1E3A8A" />
        </linearGradient>
      </defs>

      <!-- মূল ব্যাকগ্রাউন্ড -->
      <rect x="0" y="0" width="${CARD_SIZE}" height="${CARD_SIZE}" fill="url(#bgGrad)" />

      <!-- উপরের লাল অ্যাকসেন্ট লাইন -->
      <rect x="0" y="0" width="${CARD_SIZE}" height="8" fill="#DC2626" />

      <!-- বাম পাশে ব্র্যান্ড বার -->
      <rect x="44" y="30" width="9" height="48" rx="4" fill="#DC2626" />

      <!-- ডান পাশে ক্যাটাগরি ব্যাজ -->
      <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="24" fill="#DC2626" />

      <!-- ছবির পেছনে হালকা বর্ডার ফ্রেম -->
      <rect x="${PHOTO_X - 3}" y="${PHOTO_Y - 3}" width="${PHOTO_W + 6}" height="${PHOTO_H + 6}" rx="21" fill="none" stroke="#334155" stroke-width="3" />

      <!-- শিরোনামের উপরে ছোট ডিভাইডার -->
      <rect x="470" y="694" width="140" height="5" rx="2.5" fill="#DC2626" />

      <!-- নিচের ব্র্যান্ড ফুটার -->
      <rect x="0" y="994" width="${CARD_SIZE}" height="86" fill="url(#footerGrad)" />
      <rect x="0" y="994" width="${CARD_SIZE}" height="3" fill="#EF4444" />
    </svg>`
  );

  const dateBadgeSvg = Buffer.from(
    `<svg width="${dateBadgeW}" height="${dateBadgeH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${dateBadgeW}" height="${dateBadgeH}" rx="8" fill="rgba(15,23,42,0.82)" />
    </svg>`
  );

  // ৪. সব লেয়ার একসাথে কম্পোজিট করে চূড়ান্ত JPEG তৈরি করা
  const headlineTop = Math.round(714 + (264 - headlineText.info.height) / 2);
  const headlineLeft = Math.round((CARD_SIZE - headlineText.info.width) / 2);

  return sharp(frameSvg)
    .composite([
      // ব্র্যান্ড নাম
      {
        input: brandText.data,
        top: Math.round(54 - brandText.info.height / 2),
        left: 68,
      },
      // ক্যাটাগরি টেক্সট
      {
        input: categoryText.data,
        top: Math.round(pillY + (pillH - categoryText.info.height) / 2),
        left: Math.round(pillX + (pillW - categoryText.info.width) / 2),
      },
      // মূল ছবি
      {
        input: photoLayer,
        top: PHOTO_Y,
        left: PHOTO_X,
      },
      // ছবির নিচে ডান কোনায় তারিখ ব্যাজ
      {
        input: dateBadgeSvg,
        top: dateBadgeY,
        left: dateBadgeX,
      },
      {
        input: dateLabel.data,
        top: Math.round(dateBadgeY + (dateBadgeH - dateLabel.info.height) / 2),
        left: Math.round(dateBadgeX + (dateBadgeW - dateLabel.info.width) / 2),
      },
      // মূল শিরোনাম
      {
        input: headlineText.data,
        top: Math.max(706, headlineTop),
        left: Math.max(44, headlineLeft),
      },
      // ফুটার বাম ও ডান লেখা
      {
        input: footerLeft.data,
        top: Math.round(996 + (84 - footerLeft.info.height) / 2),
        left: 44,
      },
      {
        input: footerRight.data,
        top: Math.round(996 + (84 - footerRight.info.height) / 2),
        left: CARD_SIZE - 44 - footerRight.info.width,
      },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}