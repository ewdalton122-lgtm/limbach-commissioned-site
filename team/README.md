# public/team

Team headshots for `content/team.json`. Square, 512×512, WebP, under 80 KB each. Cards show initials if a file is missing.

| File | Person | Where to get it |
|---|---|---|
| `kevin-fischer.webp` | Kevin Fischer, Account Executive | [Slack profile photo](https://avatars.slack-edge.com/2025-06-06/9006354482166_d01f727fe5703e8eacd2_original.png) |
| `eric-dalton.webp` | Eric Dalton, Lead Solution Engineer | Your existing headshot from the Spatco deck repo: `photo-se.jpg` (or `photo-se-full.jpg` to re-crop) |
| `grant-stephens.webp` | Grant Stephens, Regional Vice President, Sales | [Slack profile photo](https://avatars.slack-edge.com/2025-09-15/9546432815888_76d08fd87a4e88c2b8e3_original.png), a wide action shot, cropped tight on Grant (112×112 at x 299, y 158). Swap in a studio headshot if he sends one |

Fastest: `bash scripts/fetch-brand-assets.sh path/to/photo-se.jpg` pulls Kevin's and Grant's Slack photos and converts all three (needs `ffmpeg` and `cwebp`). Or save the originals into `raw/team/` (gitignored), named `kevin-fischer.png`, `eric-dalton.jpg`, `grant-stephens.png`, and run the same crop-and-convert steps from the script by hand. If a face isn't centered after the square crop, adjust the crop offset for that one file.

Kevin and Grant approved their Slack photos for the site (Nov 26, 2026).
