const ROOT_URL = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

export const farcasterConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: "",
  },
  miniapp: {
    version: "1",
    name: "Base Coin Rush",
    subtitle: "Tap coins, beat records!",
    description:
      "A fast-paced coin-tapping mini game on Base. Tap 🪙💰💎 before they fall to earn points!",
    screenshotUrls: [],
    iconUrl: `${ROOT_URL}/icon.png`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: "#0a0a1a",
    heroImageUrl: `${ROOT_URL}/hero.png`,
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "games",
    tags: ["game", "coins", "base", "tap"],
    tagline: "Tap coins, beat records!",
    ogTitle: "Base Coin Rush - Mini Game",
    ogDescription:
      "Tap coins before they fall! Play Base Coin Rush on Base mini app.",
    ogImageUrl: `${ROOT_URL}/og.png`,
  },
} as const;
