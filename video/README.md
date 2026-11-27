# public/video

One folder per reel: `r1/`, `r2/`, `r3/`, `r4/`, `r0/`. Generate contents with `scripts/prepare-video.sh` (see `docs/05_video_spec.md`).

1. Download the masters from Slack into `raw/` (gitignored):
   - `raw/commissioned_r1_creditwhereitsdue_final_v3.mp4`
   - `raw/commissioned_r2_quotebylunch_narrated_v1.mp4`
2. Put MeshMesh exports next to them if you have them: `raw/r1.srt`, `raw/r1-vertical.mp4`, etc.
3. Run:
   ```
   scripts/prepare-video.sh r1 raw/commissioned_r1_creditwhereitsdue_final_v3.mp4 --scenes
   scripts/prepare-video.sh r1 raw/commissioned_r1_creditwhereitsdue_final_v3.mp4 --loop 52 59 --poster 3 --srt raw/r1.srt
   scripts/prepare-video.sh r2 raw/commissioned_r2_quotebylunch_narrated_v1.mp4 --scenes
   scripts/prepare-video.sh r2 raw/commissioned_r2_quotebylunch_narrated_v1.mp4 --loop <in> <out> --poster <sec> --srt raw/r2.srt
   ```
4. Copy the 9:16 cut to `rN/vertical.mp4`. Hand-write `rN/chapters.vtt` from the scene list.

Keep every file under 100 MB (GitHub's limit) and the main reel at or under ~25 MB. GitHub Pages does not serve Git LFS files.
