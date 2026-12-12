import { defineConfig } from "astro/config";

// The user site of GitHub Pages: served at the root of somansch.github.io.
export default defineConfig({
  site: "https://somansch.github.io",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  // English at the root, every other language below its code.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de", "fr", "it", "es", "pt", "nl", "sv", "nb", "pl", "cs", "ru", "ja", "zh-Hans", "zh-Hant"],
    routing: { prefixDefaultLocale: false },
  },
});
