import { setVapidDetails, sendNotification } from "web-push";
import { prisma } from "@/lib/prisma";

let configured = false;

function ensureVapidConfigured(): boolean {
  if (configured) return true;
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim();
  const privateKey = process.env.VAPID_PRIVATE_KEY?.trim();
  const subject =
    process.env.VAPID_SUBJECT?.trim() || "mailto:news@protidinerchitro.site";

  if (!publicKey || !privateKey) return false;

  try {
    setVapidDetails(subject, publicKey, privateKey);
    configured = true;
    return true;
  } catch (err) {
    console.error("VAPID configuration error:", err);
    return false;
  }
}

export async function sendPushToAll(payload: {
  title: string;
  body: string;
  url: string;
}) {
  try {
    if (!ensureVapidConfigured()) {
      return { sent: 0, skipped: true };
    }

    const subscriptions = await prisma.pushSubscription.findMany();
    if (subscriptions.length === 0) return { sent: 0, skipped: false };

    const jsonPayload = JSON.stringify(payload);
    let sent = 0;

    await Promise.allSettled(
      subscriptions.map(async (sub) => {
        try {
          await sendNotification(
            {
              endpoint: sub.endpoint,
              keys: { p256dh: sub.p256dh, auth: sub.auth },
            },
            jsonPayload,
            { timeout: 6000 }
          );
          sent++;
        } catch (err: unknown) {
          const statusCode = (err as { statusCode?: number })?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            await prisma.pushSubscription
              .delete({ where: { id: sub.id } })
              .catch(() => {});
          }
        }
      })
    );

    return { sent, skipped: false };
  } catch (err) {
    console.error("Push send failed:", err);
    return { sent: 0, skipped: true };
  }
}