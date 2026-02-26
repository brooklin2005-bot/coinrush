#!/usr/bin/env node
/**
 * Generates 10 standalone Base mini-app skeletons inside ./apps/
 * Run once:  node setup-apps.js
 * Then in each project:  cd apps/game-XX && npm install && npm run dev
 */

const fs   = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, 'apps');
fs.mkdirSync(BASE_DIR, { recursive: true });

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('    +', path.relative(__dirname, filePath));
}

// ─────────────────────────────────────────────
//  GAME DEFINITIONS  (unique per project)
// ─────────────────────────────────────────────
const games = [
  {
    id: '01', slug: 'coin-rush',
    name: 'Coin Rush',
    subtitle: 'Catch coins before they fall!',
    description: 'A fast-paced coin-catching mini game on Base. Tap falling coins to earn points before time runs out!',
    tags: ['coins', 'tap', 'casual', 'arcade'],
    tagline: 'Catch coins, beat records!',
    ogTitle: 'Coin Rush – Tap Coins on Base',
    ogDescription: 'Fast-paced coin tapping game on Base. How many can you catch in 30 seconds?',
    emoji: '🪙', color: '#FFD700',
    hint: 'Tap the falling coins to earn points. 30 seconds on the clock!',
  },
  {
    id: '02', slug: 'block-blast',
    name: 'Block Blast',
    subtitle: 'Blast blocks before they pile up!',
    description: 'Tap colorful falling blocks to blast them before they stack to the top. Survive as long as you can!',
    tags: ['blocks', 'blast', 'survival', 'arcade'],
    tagline: 'Blast blocks, survive longer!',
    ogTitle: 'Block Blast – Survival Mini Game on Base',
    ogDescription: 'Blast falling blocks before they pile up. A fast-paced survival game on Base.',
    emoji: '🟦', color: '#4488FF',
    hint: 'Tap blocks to blast them before they reach the top!',
  },
  {
    id: '03', slug: 'star-catcher',
    name: 'Star Catcher',
    subtitle: 'Catch shooting stars across the galaxy!',
    description: 'Swipe through the cosmos and collect shooting stars. Each star is a piece of the Base universe!',
    tags: ['stars', 'space', 'casual', 'collect'],
    tagline: 'Catch stars, light up the universe!',
    ogTitle: 'Star Catcher – Cosmic Mini Game on Base',
    ogDescription: 'Catch shooting stars as they fly across the galaxy. A cosmic mini game on Base.',
    emoji: '⭐', color: '#9B59B6',
    hint: 'Tap shooting stars before they escape into the void!',
  },
  {
    id: '04', slug: 'crypto-jump',
    name: 'Crypto Jump',
    subtitle: 'Jump over obstacles to survive!',
    description: 'An endless runner on Base. Jump over crypto obstacles and dodge market crashes to keep running!',
    tags: ['jump', 'runner', 'endless', 'crypto'],
    tagline: 'Jump high, dodge crashes!',
    ogTitle: 'Crypto Jump – Endless Runner on Base',
    ogDescription: 'Jump over crypto obstacles in this endless runner built on Base. How far can you go?',
    emoji: '🚀', color: '#2ECC71',
    hint: 'Tap to jump over obstacles. Dodge market crashes!',
  },
  {
    id: '05', slug: 'gem-hunter',
    name: 'Gem Hunter',
    subtitle: 'Dig deep, find hidden gems!',
    description: 'Mine through the Base blockchain layers to uncover rare gems. Each layer hides bigger treasures!',
    tags: ['gems', 'mining', 'treasure', 'base'],
    tagline: 'Dig deeper, earn more!',
    ogTitle: 'Gem Hunter – Mining Mini Game on Base',
    ogDescription: 'Hunt hidden gems in the Base blockchain depths. Rare gems await the bravest miners!',
    emoji: '💎', color: '#1ABC9C',
    hint: 'Tap tiles to dig. Find rare gems before time runs out!',
  },
  {
    id: '06', slug: 'pixel-racer',
    name: 'Pixel Racer',
    subtitle: 'Race through pixel tunnels at full speed!',
    description: 'Pilot your pixel ship through neon tunnels at blistering speed. Dodge walls and collect power-ups!',
    tags: ['racing', 'pixel', 'speed', 'neon'],
    tagline: 'Speed through the neon grid!',
    ogTitle: 'Pixel Racer – Neon Speed Mini Game on Base',
    ogDescription: 'Race through neon pixel tunnels at full speed on Base. Dodge or crash trying!',
    emoji: '🏎️', color: '#E74C3C',
    hint: 'Steer left and right to avoid neon walls. Go fast!',
  },
  {
    id: '07', slug: 'card-flipper',
    name: 'Card Flipper',
    subtitle: 'Match NFT cards to win!',
    description: 'Flip cards to find matching pairs of on-chain collectibles. Each match earns Base points. Beat the clock!',
    tags: ['cards', 'memory', 'nft', 'match'],
    tagline: 'Flip, match, and win!',
    ogTitle: 'Card Flipper – NFT Memory Game on Base',
    ogDescription: 'Match NFT card pairs before time runs out. A memory game built on Base.',
    emoji: '🃏', color: '#F39C12',
    hint: 'Flip two cards to find matching pairs. Use your memory!',
  },
  {
    id: '08', slug: 'chain-breaker',
    name: 'Chain Breaker',
    subtitle: 'Break chains to earn rewards!',
    description: 'Tap rapidly to break blockchain chains before they lock up. The faster you break, the more you earn!',
    tags: ['chain', 'tap', 'break', 'rewards'],
    tagline: 'Break chains, earn rewards!',
    ogTitle: 'Chain Breaker – Tap Mini Game on Base',
    ogDescription: 'Break blockchain chains as fast as you can in this tap-to-earn mini game on Base.',
    emoji: '⛓️', color: '#E67E22',
    hint: 'Tap as fast as possible to break all chains before time runs out!',
  },
  {
    id: '09', slug: 'base-bounce',
    name: 'Base Bounce',
    subtitle: 'Bounce your way to the top!',
    description: 'Control a bouncing ball through Base-themed platforms. Jump higher, collect badges, reach the top!',
    tags: ['bounce', 'platforms', 'jump', 'base'],
    tagline: 'Bounce higher every round!',
    ogTitle: 'Base Bounce – Platform Mini Game on Base',
    ogDescription: 'Bounce through Base-themed platforms and reach the top. Can you make it all the way?',
    emoji: '🔵', color: '#0052FF',
    hint: 'Tap left or right to bounce between platforms and climb higher!',
  },
  {
    id: '10', slug: 'token-tower',
    name: 'Token Tower',
    subtitle: 'Stack tokens to build your empire!',
    description: 'Stack falling tokens perfectly to build the tallest tower on Base. Precision earns bonus points!',
    tags: ['tower', 'stack', 'tokens', 'precision'],
    tagline: 'Stack tokens, build empires!',
    ogTitle: 'Token Tower – Stacking Mini Game on Base',
    ogDescription: 'Stack tokens with precision to build the tallest tower on Base. One wrong move and it all falls!',
    emoji: '🏗️', color: '#8E44AD',
    hint: 'Tap to drop the token. Stack them perfectly for bonus points!',
  },
];

// ─────────────────────────────────────────────
//  FILE TEMPLATES
// ─────────────────────────────────────────────

function packageJson(g) {
  return JSON.stringify({
    name: `game-${g.id}`,
    version: '0.1.0',
    private: true,
    scripts: { dev: 'next dev', build: 'next build', start: 'next start', lint: 'next lint' },
    dependencies: {
      '@farcaster/miniapp-sdk': '^0.2.0',
      '@farcaster/miniapp-wagmi-connector': '^1.1.0',
      '@farcaster/quick-auth': '^0.0.7',
      '@tanstack/react-query': '^5.81.5',
      'next': '^16.1.6',
      'react': '^19.0.0',
      'react-dom': '^19.0.0',
      'viem': '^2.31.6',
      'wagmi': '^2.16.3',
    },
    devDependencies: {
      '@eslint/eslintrc': '^3',
      '@next/eslint-plugin-next': '^15.3.4',
      '@react-native-async-storage/async-storage': '^1.24.0',
      '@types/node': '^20',
      '@types/react': '^19',
      '@types/react-dom': '^19',
      'eslint': '^9',
      'eslint-config-next': '15.3.4',
      'typescript': '^5',
    },
  }, null, 2);
}

const TSCONFIG = `{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
`;

const NEXT_CONFIG = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    return config;
  },
};

export default nextConfig;
`;

const GITIGNORE = `node_modules/
.next/
out/
build/
.env
.env.local
.env.*.local
.DS_Store
*.pem
npm-debug.log*
*.tsbuildinfo
next-env.d.ts
`;

const EXAMPLE_ENV = `NEXT_PUBLIC_URL=http://localhost:3000
`;

const WELL_KNOWN_ROUTE = `import { farcasterConfig } from "../../../farcaster.config";

export async function GET() {
  return Response.json(farcasterConfig);
}
`;

const MINI_APP_PROVIDER = `"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import sdk from "@farcaster/miniapp-sdk";

interface MiniAppCtx {
  user?: { fid?: number; username?: string; displayName?: string; pfpUrl?: string };
  client?: { safeAreaInsets?: { top?: number; bottom?: number; left?: number; right?: number } };
}

interface MiniAppContextValue {
  context: MiniAppCtx | null;
  isReady: boolean;
}

const MiniAppContext = createContext<MiniAppContextValue | null>(null);

export function useMiniApp() {
  const ctx = useContext(MiniAppContext);
  if (!ctx) throw new Error("useMiniApp must be used within MiniAppProvider");
  return ctx;
}

export function MiniAppProvider({ children }: { children: ReactNode }) {
  const [context, setContext] = useState<MiniAppCtx | null>(null);
  const [isReady, setIsReady]   = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const isIn = await sdk.isInMiniApp();
        if (isIn) setContext((await sdk.context) as MiniAppCtx);
        await sdk.actions.ready();
      } catch (e) {
        console.error("MiniApp SDK:", e);
      } finally {
        setIsReady(true);
      }
    }
    init();
  }, []);

  return (
    <MiniAppContext.Provider value={{ context, isReady }}>
      {children}
    </MiniAppContext.Provider>
  );
}
`;

const SAFE_AREA = `"use client";

import { ReactNode } from "react";
import { useMiniApp } from "../providers/MiniAppProvider";

export function SafeArea({ children, className }: { children: ReactNode; className?: string }) {
  const { context, isReady } = useMiniApp();
  if (!isReady || !context) return <div className={className}>{children}</div>;
  const i = context.client?.safeAreaInsets;
  return (
    <div
      className={className}
      style={{ paddingTop: i?.top ?? 0, paddingBottom: i?.bottom ?? 0,
               paddingLeft: i?.left ?? 0, paddingRight: i?.right ?? 0 }}
    >
      {children}
    </div>
  );
}
`;

const PROVIDERS_TSX = `"use client";

import { ReactNode, useState } from "react";
import { base } from "wagmi/chains";
import { createConfig, http, WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { farcasterMiniApp } from "@farcaster/miniapp-wagmi-connector";
import { MiniAppProvider } from "./providers/MiniAppProvider";

const config = createConfig({
  chains: [base],
  transports: { [base.id]: http() },
  connectors: [farcasterMiniApp()],
});

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <MiniAppProvider>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </WagmiProvider>
    </MiniAppProvider>
  );
}
`;

const LAYOUT_TSX = `import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SafeArea } from "./components/SafeArea";
import { farcasterConfig } from "../farcaster.config";
import { Providers } from "./providers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: farcasterConfig.miniapp.name,
    description: farcasterConfig.miniapp.description,
    other: {
      "fc:frame": JSON.stringify({
        version: farcasterConfig.miniapp.version,
        imageUrl: farcasterConfig.miniapp.heroImageUrl,
        button: {
          title: \`Play \${farcasterConfig.miniapp.name}\`,
          action: {
            name: \`Launch \${farcasterConfig.miniapp.name}\`,
            type: "launch_frame",
          },
        },
      }),
    },
  };
}

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <html lang="en">
        <body className={inter.variable}>
          <SafeArea>{children}</SafeArea>
        </body>
      </html>
    </Providers>
  );
}
`;

const GLOBALS_CSS = `*, *::before, *::after { box-sizing: border-box; padding: 0; margin: 0; }
html, body { height: 100%; overflow: hidden; }
body {
  font-family: var(--font-inter), system-ui, sans-serif;
  background: linear-gradient(160deg, #0a0a1a 0%, #0d1b4b 100%);
  color: #fff;
  -webkit-font-smoothing: antialiased;
}
.loading {
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 1rem; height: 100dvh;
  color: rgba(255,255,255,0.7); font-size: 1rem;
}
.loading span { font-size: 3rem; animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.main {
  display: flex; align-items: center; justify-content: center;
  min-height: 100dvh; padding: 1.5rem;
}
.card {
  display: flex; flex-direction: column; align-items: center;
  gap: 0.9rem; text-align: center; width: 100%; max-width: 400px;
}
.game-emoji {
  font-size: 5rem;
  filter: drop-shadow(0 0 20px rgba(255,215,0,0.5));
  animation: float 3s ease-in-out infinite;
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-12px); }
}
.game-name {
  font-size: 2rem; font-weight: 800;
  background: linear-gradient(90deg, #ffd700, #ffb300, #ffd700);
  background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.game-subtitle { color: rgba(255,255,255,0.7); font-size: 1rem; }
.player-name   { color: rgba(255,255,255,0.45); font-size: 0.85rem; }
.game-hint {
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px; padding: 0.7rem 1.2rem;
  color: rgba(255,255,255,0.8); font-size: 0.9rem; line-height: 1.5;
}
.play-btn {
  border: none; border-radius: 999px; padding: 0.9rem 3rem;
  font-size: 1.1rem; font-weight: 800; letter-spacing: 0.06em;
  color: #fff; cursor: pointer; font-family: inherit;
  box-shadow: 0 4px 24px rgba(0,0,0,0.35);
  transition: transform 0.1s, box-shadow 0.1s;
}
.play-btn:active { transform: scale(0.95); }
`;

// ─── unique per game ───────────────────────────────────────

function farcasterConfigTs(g) {
  const tags = g.tags.map(t => `"${t}"`).join(', ');
  /* \${ is a literal dollar-brace in the output TS file (not a JS interpolation) */
  return (
`const ROOT_URL = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

export const farcasterConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: "",
  },
  miniapp: {
    version: "1",
    name: "${g.name}",
    subtitle: "${g.subtitle}",
    description: "${g.description}",
    screenshotUrls: [\`\${ROOT_URL}/screenshot.png\`],
    iconUrl: \`\${ROOT_URL}/icon.png\`,
    splashImageUrl: \`\${ROOT_URL}/splash.png\`,
    splashBackgroundColor: "#0a0a1a",
    heroImageUrl: \`\${ROOT_URL}/hero.png\`,
    homeUrl: ROOT_URL,
    webhookUrl: \`\${ROOT_URL}/api/webhook\`,
    primaryCategory: "games",
    tags: [${tags}],
    tagline: "${g.tagline}",
    ogTitle: "${g.ogTitle}",
    ogDescription: "${g.ogDescription}",
    ogImageUrl: \`\${ROOT_URL}/og.png\`,
  },
} as const;
`);
}

function pageTsx(g) {
  return (
`"use client";

import { useMiniApp } from "./providers/MiniAppProvider";

export default function GamePage() {
  const { context, isReady } = useMiniApp();

  const userName =
    context?.user?.displayName ??
    context?.user?.username ??
    "Player";

  if (!isReady) {
    return (
      <div className="loading">
        <span>${g.emoji}</span>
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <main className="main">
      <div className="card">
        <div className="game-emoji">${g.emoji}</div>
        <h1 className="game-name">${g.name}</h1>
        <p className="game-subtitle">${g.subtitle}</p>
        <p className="player-name">Hey, {userName}!</p>
        <p className="game-hint">${g.hint}</p>
        <button
          className="play-btn"
          style={{ background: "linear-gradient(135deg, ${g.color}, ${g.color}bb)" }}
          onClick={() => alert("Game coming soon! 🚀")}
        >
          ▶ Play Now
        </button>
      </div>
    </main>
  );
}
`);
}

// ─────────────────────────────────────────────
//  GENERATE ALL PROJECTS
// ─────────────────────────────────────────────

for (const g of games) {
  const projectName = `game-${g.id}`;
  const dir = path.join(BASE_DIR, projectName);

  if (fs.existsSync(dir)) {
    console.log(`⏭  Skipping (already exists): ${projectName}`);
    continue;
  }

  console.log(`\n📦  ${projectName}  –  ${g.name}`);

  write(path.join(dir, 'package.json'),   packageJson(g));
  write(path.join(dir, 'tsconfig.json'),  TSCONFIG);
  write(path.join(dir, 'next.config.ts'), NEXT_CONFIG);
  write(path.join(dir, '.gitignore'),     GITIGNORE);
  write(path.join(dir, '.example.env'),   EXAMPLE_ENV);

  write(path.join(dir, 'farcaster.config.ts'), farcasterConfigTs(g));

  write(path.join(dir, 'app', 'layout.tsx'),   LAYOUT_TSX);
  write(path.join(dir, 'app', 'globals.css'),  GLOBALS_CSS);
  write(path.join(dir, 'app', 'page.tsx'),     pageTsx(g));
  write(path.join(dir, 'app', 'providers.tsx'), PROVIDERS_TSX);

  write(path.join(dir, 'app', 'providers',   'MiniAppProvider.tsx'), MINI_APP_PROVIDER);
  write(path.join(dir, 'app', 'components',  'SafeArea.tsx'),        SAFE_AREA);
  write(path.join(dir, 'app', '.well-known', 'farcaster.json', 'route.ts'), WELL_KNOWN_ROUTE);
}

console.log('\n✅  Done! All projects created in apps/');
console.log('\nTo run any project:');
console.log('  cd apps/game-01  &&  npm install  &&  npm run dev');
