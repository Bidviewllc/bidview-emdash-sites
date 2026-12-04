// Build-time asset URLs. scripts/build.mjs hashes CSS and JS, then calls
// setAssetUrls() before rendering pages so HTML points at the hashed files.
export const assetUrls = {
  css: '/assets/main.css',
  js: '/assets/site.js',
};

export function setAssetUrls({ css, js }) {
  if (css) assetUrls.css = css;
  if (js) assetUrls.js = js;
}
