import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bilibiliSnapshot, publicAchievements } from '../../src/data/profile';
import { fetchBilibiliFigures } from '../../src/lib/bilibili';

const typed = { checkedOn: '2026-01-02', followers: 1_000, views: 50_000, saves: 4_000 };

const channel = (follower: unknown = 1_234) => ({ code: 0, data: { follower } });
const video = (view: unknown = 56_789, favorite: unknown = 4_321) => ({ code: 0, data: { stat: { view, favorite } } });
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

// Every test replaces fetch, so nothing here reaches the network.
const answerWith = (channelAnswer: () => Response, videoAnswer = () => json(video())) => {
  const fetchMock = vi.fn(async (url: string) => (url.includes('/relation/stat') ? channelAnswer() : videoAnswer()));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-03-04T17:30:00Z'));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('fetchBilibiliFigures', () => {
  it('uses the current figures, dated today in Shanghai', async () => {
    answerWith(() => json(channel()));

    await expect(fetchBilibiliFigures(typed)).resolves.toEqual({
      checkedOn: '2026-03-05', followers: 1_234, views: 56_789, saves: 4_321,
    });
    expect(console.warn).not.toHaveBeenCalled();
  });

  it.each<[string, () => Response, (() => Response)?]>([
    ['the network is down', () => { throw new TypeError('fetch failed'); }],
    ['Bilibili refuses the request', () => json(channel(), 412)],
    ['Bilibili refuses inside an HTTP 200', () => json({ ...channel(), code: -352 })],
    ['the answer is not JSON', () => new Response('<html></html>')],
    ['the answer is empty', () => json({ code: 0, data: null })],
    ['the count is text', () => json(channel('1234'))],
    ['the count is zero', () => json(channel(0))],
    ['the count has collapsed', () => json(channel(499))],
    ['only the video request fails', () => json(channel()), () => json(video(), 503)],
    ['only the save count is missing', () => json(channel()), () => json(video(56_789, null))],
  ])('keeps every typed figure and its date when %s', async (_reason, channelAnswer, videoAnswer) => {
    answerWith(channelAnswer, videoAnswer);

    await expect(fetchBilibiliFigures(typed)).resolves.toEqual(typed);
    expect(console.warn).toHaveBeenCalledOnce();
  });

  it('stops waiting for an answer after five seconds', async () => {
    const controller = new AbortController();
    const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(controller.signal);
    // Never answers by itself: only the timeout can end these requests.
    vi.stubGlobal('fetch', (_url: string, { signal }: { signal: AbortSignal }) => new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason));
    }));

    const figures = fetchBilibiliFigures(typed);
    controller.abort(new DOMException('timed out', 'TimeoutError'));

    await expect(figures).resolves.toEqual(typed);
    expect(timeout).toHaveBeenCalledWith(5000);
  });
});

describe('currentBilibiliFigures', () => {
  it('asks once per build, so every page shows the same figures', async () => {
    vi.resetModules();
    const { currentBilibiliFigures } = await import('../../src/lib/bilibili');
    const followers = bilibiliSnapshot.followers + 1;
    const fetchMock = answerWith(
      () => json(channel(followers)),
      () => json(video(bilibiliSnapshot.views, bilibiliSnapshot.saves)),
    );

    const pages = await Promise.all([currentBilibiliFigures(), currentBilibiliFigures(), currentBilibiliFigures()]);

    expect(pages.map((figures) => figures.followers)).toEqual([followers, followers, followers]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe('publicAchievements', () => {
  it('writes the figures and their date into both languages', () => {
    const [, bilibili] = publicAchievements({ checkedOn: '2026-03-05', followers: 28_699, views: 159_955, saves: 12_244 });

    expect(bilibili.checkedOn).toBe('2026-03-05');
    expect(bilibili.metric).toEqual({ en: '28,699 followers', zh: '28,699 名粉丝' });
    expect(bilibili.work?.label).toEqual({
      en: 'Transformer explainer: 159,955 views · 12,244 saves',
      zh: 'Transformer 代表作：159,955 次播放 · 12,244 次收藏',
    });
  });
});
