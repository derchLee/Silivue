# Silivue website

Static product website in English, Korean, German and Simplified Chinese. Website language is separate from the app, which offers English, Korean and German.

- Public support: https://github.com/derchLee/Silivue/issues
- Public contact email: lidongqiang_java@163.com
- App Store: https://apps.apple.com/us/app/silivue/id6806790470?mt=12
- `dist/privacy.html`: copy of the existing four-language privacy policy.
- `dist/assets`: actual application screenshots extracted from project marketing assets.
- No analytics, cookies or contact form. Language preference is stored in browser local storage. Hosting providers and external destinations apply their own policies.

## Preview

Run `node build-seo.mjs`, then `python3 -m http.server 4173 --directory dist` and open http://localhost:4173.

## Update

Edit `index.template.html`, `dist/styles.css` and translations in `dist/app.js`, then run `node build-seo.mjs`. Do not edit generated homepages directly. Download links follow the current website language using App Store's `l` parameter (`en-US`, `ko`, `de`, `zh-Hans`). The `/us/` storefront is retained from the supplied URL; the language parameter does not change a visitor's App Store account region.

## Production deployment

Official origin: https://silivue.upupdays.com. Upload **the contents of `Website/silivue/dist/`** to the public web root. Do not use `AppStoreAssets/PrivacyPolicy/` as the web root: that serves the privacy policy as the product homepage. The old privacy-policy content remains at `/privacy.html`; set App Store Connect's Privacy Policy URL to that address before replacing an old policy-only homepage.

Generated static pages are `/`, `/ko/`, `/de/`, `/zh/` plus three English monitoring guides. Each locale includes its translated body without JavaScript, a self-referencing canonical URL and reciprocal language links. The build also writes `robots.txt`, `sitemap.xml` and application structured data. Existing `?lang=` homepage links redirect to the corresponding locale path in the browser. Preserve the host's managed crawler preferences when merging robots rules.

For a static server, serve real files and directory indexes rather than rewriting every missing path to `index.html`. Check the deployed sitemap returns XML and a missing URL returns HTTP 404. Submit `https://silivue.upupdays.com/sitemap.xml` to Google Search Console after verifying domain ownership.

The `.openai/hosting.json` file is for the separate Sites preview deployment. Updating it does not configure the custom domain or deploy to the existing Nginx/Cloudflare host.

To refresh screenshot assets, run `prepare_assets.py` with Pillow installed. Source screenshot crops are defined there. Keep privacy policy content synchronized with `AppStoreAssets/PrivacyPolicy/index.html`.

## Product walkthrough

The homepage and /tour/ pages use the same local 35-second silent H.264 video. The four localized pages have separate paths and default subtitles. The source is seven English screenshots with highlighted readings. WebVTT subtitles and the text transcript come from tour-copy.mjs. The six illustrated FAQ entries link to the corresponding full screenshot and video chapter.

Run `node build-seo.mjs && node verify-seo.mjs` after editing copy. The site only needs a static server. Serve .vtt as text/vtt, .mp4 as video/mp4 with byte range support and .webp as image/webp. Check playback, chapter seeking and each default subtitle language after deployment. Set the VideoObject uploadDate in tour.json (created) to the actual first publication timestamp when publishing the video. The generated default is the video creation date.

To rebuild media, use Node with sharp and FFmpeg with libx264. Run `node render-tour.cjs` before the site build. The FFMPEG environment variable can point to an executable outside PATH. The render uses Helvetica Neue on macOS. Keep site-icon.png as the source for the PNG and ICO favicon variants. This logo belongs to the website only.
