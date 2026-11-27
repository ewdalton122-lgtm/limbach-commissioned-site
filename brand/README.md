# public/brand

Official logo files only. Never redraw, recolor, or add effects. Approvals on record (Nov 26, 2026): Limbach co-brand OK.

```
public/brand/
  limbach/
    limbach-logo-black.svg           ← public file from limbachinc.com (gray wordmark, color mark) — paper sections
    limbach-logo-white.svg           ← public file from limbachinc.com (white wordmark, color mark) — dark scene
    limbach-site-icon-300.png        ← public site icon from limbachinc.com — browser tab icon
  salesforce/
    salesforce-logo-full-color.png   ← Brand Central corporate logo (RGB, 1134×794, transparent) — both themes
```

`scripts/fetch-brand-assets.sh` re-downloads the Limbach files. Limbach's own filename for the white file is `limback-icon_white.svg`, but it is the full reversed wordmark, not the icon alone.

`<LogoLockup>` (`src/components/LogoLockup.tsx`) is the only reader of these files. `<LogoPlaceholder>` still renders for any file that fails to load.

**Upgrade later:** an SVG of the Salesforce logo from the Brand Central Asset Library (https://salesforce.widencollective.com/dam/dashboard) will be crisper than the PNG at large sizes. If Limbach sends official files or guidelines that differ from the website versions, swap them in here.
