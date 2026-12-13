// The integrations the page lists, in the order it shows them.
// `site`: the integration's own website, if it has one.
// `card`: it brings a dashboard card. `listed`: it is in the Marketplace's
// default list; otherwise it is added there as a custom repository.
// `successor`: it is no longer maintained, and this repository replaces it.
export const OWNER = "somansch";
export const COFFEE = "https://buymeacoffee.com/ou4lgpvlju";

export const INTEGRATIONS = [
  { repo: "annuals", name: "Annuals", card: true, listed: true, site: "https://somansch.github.io/annuals/" },
  { repo: "market_ticker_ultra", name: "Market Ticker Ultra", card: true, listed: true, site: "https://somansch.github.io/market_ticker_ultra/" },
  { repo: "netatmo_weather", name: "Netatmo Weather Station", card: true, listed: false, site: "https://somansch.github.io/netatmo_weather/" },
  { repo: "scalable", name: "Scalable Capital", card: true, listed: true, site: "https://somansch.github.io/scalable/" },
  { repo: "tibberbridge", name: "Tibber Bridge", card: true, listed: true, site: "https://somansch.github.io/tibberbridge/" },
  { repo: "tomtom", name: "TomTom", card: true, listed: true, site: "https://somansch.github.io/tomtom/" },
  { repo: "blitzer", name: "Blitzer.de", card: true, listed: true, successor: "tomtom" },
  { repo: "lufop_radar", name: "Lufop Radar", card: false, listed: true, successor: "tomtom" },
];

export const repoUrl = (repo) => `https://github.com/${OWNER}/${repo}`;
export const marketplaceUrl = (repo) =>
  `https://my.home-assistant.io/redirect/marketplace_repository/?owner=${OWNER}&repository=${repo}&category=Integration`;
