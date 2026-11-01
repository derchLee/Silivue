# Silivue website

Static product website in English, Korean, German and Simplified Chinese. Website language is separate from the app, which offers English, Korean and German.

- Public support: https://github.com/derchLee/Silivue/issues
- Public contact email: lidongqiang_java@163.com
- App Store: https://apps.apple.com/us/app/silivue/id6806790470?mt=12
- `dist/privacy.html`: copy of the existing four-language privacy policy.
- `dist/assets`: actual application screenshots extracted from project marketing assets.
- No analytics, cookies or contact form. Language preference is stored in browser local storage. Hosting providers and external destinations apply their own policies.

## Preview

Run `python3 -m http.server 4173 --directory dist`, then open http://localhost:4173.

## Update

Edit `dist/index.html`, `dist/styles.css` and translations in `dist/app.js`. Download links follow the current website language using App Store's `l` parameter (`en-US`, `ko`, `de`, `zh-Hans`). The `/us/` storefront is retained from the supplied URL; the language parameter does not change a visitor's App Store account region.

To refresh screenshot assets, run `prepare_assets.py` with Pillow installed. Source screenshot crops are defined there. Keep privacy policy content synchronized with `AppStoreAssets/PrivacyPolicy/index.html`.
