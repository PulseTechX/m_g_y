import { TEMPLATES, getTemplate } from './js/templates/index.js';

const chosenTemplates = [
  // 00. Intro (2)
  { slot: "intro/2.mp4", id: "daily-edition" },
  { slot: "intro/3.mp4", id: "banner" },

  // 01. Fed RRP (3)
  { slot: "seg01/2.mp4", id: "liquidity-tank" },
  { slot: "seg01/4.mp4", id: "dual-kpi" },
  { slot: "seg01/6.mp4", id: "rate-path" },

  // 02. Treasury Auction Tails (3)
  { slot: "seg02/2.mp4", id: "annotated-chart" },
  { slot: "seg02/4.mp4", id: "comparison-card" },
  { slot: "seg02/6.mp4", id: "us-debt-clock" },

  // 03. Qatari LNG (3)
  { slot: "seg03/2.mp4", id: "maritime-chokepoint" },
  { slot: "seg03/4.mp4", id: "commodities-board" },
  { slot: "seg03/6.mp4", id: "dual-kpi" },

  // 04. Cocoa Crash (3)
  { slot: "seg04/2.mp4", id: "line-chart" },
  { slot: "seg04/4.mp4", id: "donut-chart" },
  { slot: "seg04/6.mp4", id: "comparison-card" },

  // 05. Glass Substrates (3)
  { slot: "seg05/2.mp4", id: "big-tech-capex" },
  { slot: "seg05/4.mp4", id: "comparison-card" },
  { slot: "seg05/6.mp4", id: "semi-supply-chain" },

  // 06. HBM4 Memory (3)
  { slot: "seg06/2.mp4", id: "comparison-card" },
  { slot: "seg06/4.mp4", id: "dual-kpi" },
  { slot: "seg06/6.mp4", id: "semi-supply-chain" },

  // 07. Subprime Delinquencies (3)
  { slot: "seg07/2.mp4", id: "delinquency-cliff" },
  { slot: "seg07/4.mp4", id: "dual-kpi" },
  { slot: "seg07/6.mp4", id: "comparison-card" },

  // 08. CRE Maturity Wall (3)
  { slot: "seg08/2.mp4", id: "debt-maturity-wall" },
  { slot: "seg08/4.mp4", id: "comparison-card" },
  { slot: "seg08/6.mp4", id: "area-chart" },

  // 09. Sovereign AI Grid (3)
  { slot: "seg09/2.mp4", id: "gdp-leaderboard" },
  { slot: "seg09/4.mp4", id: "dual-kpi" },
  { slot: "seg09/6.mp4", id: "semi-supply-chain" },

  // 10. India Retail Credit (3)
  { slot: "seg10/2.mp4", id: "comparison-card" },
  { slot: "seg10/4.mp4", id: "dual-kpi" },
  { slot: "seg10/6.mp4", id: "banner" },

  // 11. Outro (3)
  { slot: "outro/2.mp4", id: "key-takeaways" },
  { slot: "outro/3.mp4", id: "subscribe-endscreen" },
  { slot: "outro/4.mp4", id: "subscribe-bell" }
];

console.log(`Checking ${chosenTemplates.length} templates against MotionForge registry:`);
let allValid = true;
chosenTemplates.forEach(t => {
  const found = TEMPLATES.find(tpl => tpl.id === t.id);
  if (!found) {
    console.error(`❌ Template ID NOT FOUND: ${t.id} (slot ${t.slot})`);
    allValid = false;
  } else {
    console.log(`✅ [${t.slot}] ${t.id} -> "${found.name}" (${found.category})`);
  }
});

console.log(`\nOverall Validation Status: ${allValid ? "ALL 35 TEMPLATES VALID AND REGISTERED" : "SOME FAILED"}`);
