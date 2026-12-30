# Live Bilibili figures and Kaggle medals — 30 December 2026

Bilibili figures are now read at build time, which replaces the dated snapshots described in `2026-10-29-profile-refresh.md`. The daily deployment refreshes them; the typed copy in `src/data/profile.ts` is the fallback.

## Public evidence

Checked on 30 December 2026, Asia/Shanghai:

| Claim | Verified value | Public source |
| --- | --- | --- |
| Competition tier and medals | Competitions Expert; 3 silver, 5 bronze | [Completed competitions](https://www.kaggle.com/canqiang/competitions) |
| Third silver medal | Enveda CASMI 2026 — Molecule ID From Mass Spectra, 209 / 7,275 | Same list, silver medal icon; solo entry |
| Notebook tier and medals | Notebooks Master; 6 gold, 4 silver | [Kaggle notebooks](https://www.kaggle.com/canqiang/code) |
| Bilibili followers | 28,699 | [Relation API](https://api.bilibili.com/x/relation/stat?vmid=255230761), `data.follower` |
| Transformer explainer | 159,955 views; 12,244 saves | [Video API](https://api.bilibili.com/x/web-interface/view?bvid=BV1A4XWBqEhW), `data.stat.view` and `data.stat.favorite` |

The seven medal placements already on the site match the same list. The new entry describes the competition only; it makes no claim about the approach used.

## Checks

- GitHub's servers can read both Bilibili endpoints: six separate runners each got HTTP 200 and `code: 0` from both, in under 0.7 seconds.
- On a first visit to an English project page, web fonts could load after the jump to an anchor and shorten the text above it by 54px, which pushed the heading out of view. With the new `scroll-margin-top`, the heading stayed in view in all 18 combinations of page, screen size and connection speed that were tried.
- The four résumé PDFs were exported again because their Kaggle line changed.
