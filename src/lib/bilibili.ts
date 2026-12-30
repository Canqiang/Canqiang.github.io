import { bilibiliSnapshot, type BilibiliFigures } from '../data/profile';

// Public endpoints: channel UID 255230761 and the Transformer explainer.
const channelEndpoint = 'https://api.bilibili.com/x/relation/stat?vmid=255230761';
const videoEndpoint = 'https://api.bilibili.com/x/web-interface/view?bvid=BV1A4XWBqEhW';

async function readData(endpoint: string) {
  const res = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = await res.json();
  // Bilibili also reports refusals as HTTP 200 with a non-zero code.
  if (body?.code !== 0) throw new Error(`API code ${Number(body?.code)}`);
  return body.data;
}

// Dates on the site are Shanghai dates (UTC+8, no daylight saving).
const shanghaiToday = () => new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10);

/**
 * Current figures from Bilibili, dated today. If anything about the answer is
 * wrong, the typed figures come back with their own date: the two requests
 * share one date on the page, so they are used together or not at all.
 */
export async function fetchBilibiliFigures(typed: BilibiliFigures): Promise<BilibiliFigures> {
  try {
    const [channel, video] = await Promise.all([readData(channelEndpoint), readData(videoEndpoint)]);
    const counts = { followers: channel?.follower, views: video?.stat?.view, saves: video?.stat?.favorite };
    for (const key of ['followers', 'views', 'saves'] as const) {
      // Half the typed count is far below any real dip, so less than that is a bad answer.
      if (!Number.isSafeInteger(counts[key]) || counts[key] < typed[key] / 2) {
        throw new Error(`implausible ${key} count`);
      }
    }
    return { checkedOn: shanghaiToday(), ...counts };
  } catch (error) {
    console.warn(`[bilibili] keeping the figures typed on ${typed.checkedOn}: ${error instanceof Error ? error.message : 'unknown error'}`);
    return typed;
  }
}

let current: Promise<BilibiliFigures> | undefined;

/** One pair of requests per build, so every page shows the same figures. */
export const currentBilibiliFigures = () => (current ??= fetchBilibiliFigures(bilibiliSnapshot));
