// The integrations the page lists, in the order it shows them.
// `site`: the integration's own website, if it has one.
// `picture`: its overview picture, a file in the repository's docs folder.
// `successor`: it is no longer maintained, and this repository replaces it.
export const OWNER = "somansch";
export const COFFEE = "https://buymeacoffee.com/ou4lgpvlju";

export const INTEGRATIONS = [
  { repo: "annuals", name: "Annuals", site: "https://somansch.github.io/annuals/", picture: "annuals-card-summary.png" },
  { repo: "market_ticker_ultra", name: "Market Ticker Ultra", site: "https://somansch.github.io/market_ticker_ultra/", picture: "market-ticker-card-overview.gif" },
  { repo: "netatmo_weather", name: "Netatmo Weather Station", site: "https://somansch.github.io/netatmo_weather/", picture: "netatmo-weather-card-overview.jpg" },
  { repo: "scalable", name: "Scalable Capital", site: "https://somansch.github.io/scalable/", picture: "scalable-card-overview.png" },
  { repo: "tibberbridge", name: "Tibber Bridge", site: "https://somansch.github.io/tibberbridge/", picture: "tibberbridge-overview.gif" },
  { repo: "tomtom", name: "TomTom", site: "https://somansch.github.io/tomtom/", picture: "tomtom-card-overview.png" },
  { repo: "blitzer", name: "Blitzer.de", successor: "tomtom" },
  { repo: "lufop_radar", name: "Lufop Radar", successor: "tomtom" },
];

export const repoUrl = (repo) => `https://github.com/${OWNER}/${repo}`;
export const marketplaceUrl = (repo) =>
  `https://my.home-assistant.io/redirect/marketplace_repository/?owner=${OWNER}&repository=${repo}&category=Integration`;
