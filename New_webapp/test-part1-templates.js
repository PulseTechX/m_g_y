import { TEMPLATES } from './js/templates/index.js';

const part1Test = [
  { id: "plain-english-translator", params: { jargon: "Overnight Reverse Repo", plain: "Fed Cash Parking Lot", accent: "#d4af37" } },
  { id: "liquidity-tank", params: { totalAssets: 6.76, peakAssets: 8.97, runoffRate: 25, reverseRepo: 0.317, bankReserves: 3.00, status: "QT DRAIN", accent: "#ef4444" } },
  { id: "word-strike-replacement", params: { myth: "Abundant Liquidity", truth: "Reserve Scarcity", accent: "#ef4444" } },
  { id: "sponge-saturation", params: { label: "RRP LIQUIDITY SPONGE", absorbed: 2.55, capacity: 2.60, accent: "#38bdf8" } },
  { id: "dual-kpi", params: { title: "BANK RESERVES & LCLR", label1: "LCLR Target", value1: 3.0, prefix1: "$", suffix1: "T", label2: "QT Cap", value2: 25, prefix2: "$", suffix2: "B/mo", decimals: 1, accent: "#ef4444" } },
  { id: "fed-statement-diff", params: { title: "FOMC DIRECTIVE", lines: "RUNOFF CAP\n- $60B per month\n+ $25B per month", accent: "#d4af37" } },
  { id: "liquidity-pipes", params: { nodes: "Fed ($6.76T) | QT\nRRP ($317M) | Drained\nReserves ($3.00T) | LCLR", valve: 25, accent: "#ef4444" } },
  { id: "tri-party-repo-clearing", params: { volume: 2.85, accent: "#00e5ff" } },
  { id: "rate-path", params: { path: "Fed Funds | 5.33\nSOFR Repo | 5.48\nSpread | +15 bps", accent: "#ef4444" } },
  { id: "central-bank-liquidity-swap-lines", params: { amount: 2.65, accent: "#d4af37" } },
  { id: "the-bottom-line-summary", params: { summary: "RRP buffer exhausted.\nQT drains bank cash directly.", accent: "#d4af37" } },
  { id: "stat-with-editorial-context", params: { stat: "$317M", unit: "RRP BALANCE", bullets: "Drained from $2.55T\nBank reserves test $3.0T\nSOFR repo spreads spike", accent: "#ef4444" } }
];

console.log("Checking Part 1 template definitions in registry:");
part1Test.forEach((t, i) => {
  const found = TEMPLATES.find(tpl => tpl.id === t.id);
  if (!found) console.error(`❌ [${i+1}] Not found: ${t.id}`);
  else console.log(`✅ [${i+1}] ${t.id} -> "${found.name}" (${found.category})`);
});
