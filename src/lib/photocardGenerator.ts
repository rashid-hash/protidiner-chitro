import fs from "fs";
import os from "os";
import path from "path";

const CARD_SIZE = 1080;
const PHOTO_X = 44;
const PHOTO_Y = 108;
const PHOTO_W = 992;
const PHOTO_H = 552;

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

function buildHighlightedHeadlineMarkup(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) {
    return `<span foreground="#FACC15">${escapeXml(title.trim())}</span>`;
  }

  let splitIndex = words.length >= 6 ? 3 : 2;
  for (let i = 0; i < Math.min(3, words.length - 1); i++) {
    if (/[:!।|—–-]$/.test(words[i])) {
      splitIndex = i + 1;
      break;
    }
  }

  const highlighted = words.slice(0, splitIndex).join(" ");
  const rest = words.slice(splitIndex).join(" ");

  return `<span foreground="#FACC15">${escapeXml(
    highlighted
  )}</span> <span foreground="#FFFFFF">${escapeXml(rest)}</span>`;
}

function resolveLogoPath(): string | null {
  const candidates = [
    path.join(process.cwd(), "public", "logo.png"),
    path.join(process.cwd(), "public", "images", "logo.png"),
    path.join(process.cwd(), "public", "icon-192x192.png"),
    path.join(process.cwd(), "public", "icon-512x512.png"),
    path.join(process.cwd(), "public", "icons", "icon-192x192.png"),
    path.join(process.cwd(), "public", "icons", "icon-512x512.png"),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) return filePath;
  }
  return null;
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
  const fontFile = setupFontConfig();
  const hasFontFile = fs.existsSync(fontFile);
  const { default: sharp } = await import("sharp");

  const cleanTitle = input.title.trim().slice(0, 140);
  const cleanCategory = (input.category || "সর্বশেষ").trim().slice(0, 24);
  const dateText = formatBengaliDate(input.date || new Date());

  const renderPangoText = async (opts: {
    text: string;
    color?: string;
    isMarkup?: boolean;
    dpi: number;
    maxWidth: number;
    maxHeight?: number;
    align?: "left" | "centre" | "right";
  }) => {
    const markup = opts.isMarkup
      ? opts.text
      : `<span foreground="${opts.color || "#FFFFFF"}">${escapeXml(
          opts.text
        )}</span>`;

    const { data, info } = await sharp({
      text: {
        text: markup,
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

  // ১. পিএনজি লোগো লোড ও সাইজ নির্ধারণ
  let logoLayer: { data: Buffer; width: number; height: number; isWide: boolean } | null =
    null;
  const logoPath = resolveLogoPath();
  if (logoPath) {
    try {
      const meta = await sharp(logoPath).metadata();
      const origW = meta.width || 100;
      const origH = meta.height || 100;
      const isWide = origW / origH >= 1.55;

      const { data, info } = await sharp(logoPath)
        .resize({
          width: isWide ? 380 : 68,
          height: 68,
          fit: "inside",
        })
        .png()
        .toBuffer({ resolveWithObject: true });

      logoLayer = { data, width: info.width, height: info.height, isWide };
    } catch (err) {
      console.error("Logo load fallback:", err);
    }
  }

  // ২. মূল সংবাদ ছবি প্রসেস করা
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

  // ৩. বড় ও হলুদ-হাইলাইটেড শিরোনাম এবং অন্যান্য টেক্সট রেন্ডার করা
  const headlineDpi =
    cleanTitle.length <= 40
      ? 410
      : cleanTitle.length <= 65
      ? 365
      : cleanTitle.length <= 95
      ? 325
      : 285;

  const headlineMarkup = buildHighlightedHeadlineMarkup(cleanTitle);

  const [
    brandText,
    categoryText,
    dateLabel,
    headlineText,
    footerLeft,
    footerRight,
  ] = await Promise.all([
    logoLayer?.isWide
      ? Promise.resolve(null)
      : renderPangoText({
          text: "প্রতিদিনের চিত্র",
          color: "#FFFFFF",
          dpi: 255,
          maxWidth: 500,
          maxHeight: 62,
        }),
    renderPangoText({
      text: cleanCategory,
      color: "#FFFFFF",
      dpi: 175,
      maxWidth: 340,
      maxHeight: 42,
    }),
    renderPangoText({
      text: dateText,
      color: "#F1F5F9",
      dpi: 145,
      maxWidth: 380,
      maxHeight: 36,
    }),
    renderPangoText({
      text: headlineMarkup,
      isMarkup: true,
      dpi: headlineDpi,
      maxWidth: 992,
      maxHeight: 274,
      align: "centre",
    }),
    renderPangoText({
      text: "বিস্তারিত পড়ুন কমেন্টের লিংকে",
      color: "#FDE047",
      dpi: 165,
      maxWidth: 600,
      maxHeight: 46,
    }),
    renderPangoText({
      text: "protidinerchitro.site",
      color: "#FFFFFF",
      dpi: 158,
      maxWidth: 390,
      maxHeight: 44,
    }),
  ]);

  // ৪. ব্যাকগ্রাউন্ড ও ফ্রেম SVG
  const pillW = Math.min(380, categoryText.info.width + 52);
  const pillH = 54;
  const pillX = CARD_SIZE - 44 - pillW;
  const pillY = 31;

  const dateBadgeW = Math.min(420, dateLabel.info.width + 36);
  const dateBadgeH = 44;
  const dateBadgeX = PHOTO_X + PHOTO_W - dateBadgeW - 16;
  const dateBadgeY = PHOTO_Y + PHOTO_H - dateBadgeH - 16;

  const fallbackAccentBar = logoLayer
    ? ""
    : `<rect x="44" y="31" width="10" height="54" rx="5" fill="#DC2626" />`;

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

      <rect x="0" y="0" width="${CARD_SIZE}" height="${CARD_SIZE}" fill="url(#bgGrad)" />
      <rect x="0" y="0" width="${CARD_SIZE}" height="8" fill="#DC2626" />
      ${fallbackAccentBar}
      <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="27" fill="#DC2626" />
      <rect x="${PHOTO_X - 3}" y="${PHOTO_Y - 3}" width="${PHOTO_W + 6}" height="${PHOTO_H + 6}" rx="21" fill="none" stroke="#334155" stroke-width="3" />
      <rect x="465" y="678" width="150" height="5" rx="2.5" fill="#DC2626" />
      <rect x="0" y="992" width="${CARD_SIZE}" height="88" fill="url(#footerGrad)" />
      <rect x="0" y="992" width="${CARD_SIZE}" height="3" fill="#EF4444" />
    </svg>`
  );

  const dateBadgeSvg = Buffer.from(
    `<svg width="${dateBadgeW}" height="${dateBadgeH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${dateBadgeW}" height="${dateBadgeH}" rx="9" fill="rgba(15,23,42,0.84)" />
    </svg>`
  );

  // ৫. সব লেয়ার একসাথে কম্পোজিট করা
  const layers: Array<{ input: Buffer; top: number; left: number }> = [];

  if (logoLayer) {
    layers.push({
      input: logoLayer.data,
      top: Math.max(14, Math.round(58 - logoLayer.height / 2)),
      left: 44,
    });
  }

  if (brandText) {
    const brandLeft = logoLayer ? 44 + logoLayer.width + 16 : 68;
    layers.push({
      input: brandText.data,
      top: Math.max(14, Math.round(58 - brandText.info.height / 2)),
      left: brandLeft,
    });
  }

  const headlineTop = Math.round(696 + (290 - headlineText.info.height) / 2);
  const headlineLeft = Math.round((CARD_SIZE - headlineText.info.width) / 2);

  layers.push(
    {
      input: categoryText.data,
      top: Math.round(pillY + (pillH - categoryText.info.height) / 2),
      left: Math.round(pillX + (pillW - categoryText.info.width) / 2),
    },
    {
      input: photoLayer,
      top: PHOTO_Y,
      left: PHOTO_X,
    },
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
    {
      input: headlineText.data,
      top: Math.max(692, headlineTop),
      left: Math.max(44, headlineLeft),
    },
    {
      input: footerLeft.data,
      top: Math.round(1036 - footerLeft.info.height / 2),
      left: 44,
    },
    {
      input: footerRight.data,
      top: Math.round(1036 - footerRight.info.height / 2),
      left: CARD_SIZE - 44 - footerRight.info.width,
    }
  );

  return sharp(frameSvg)
    .composite(layers)
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}