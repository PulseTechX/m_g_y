---
name: motion-graphics
description: >-
  Create, customize, and render professional 16:9 1080p motion graphics videos (MP4) and PNG graphics
  for YouTube business and finance videos directly from natural language requests using MotionForge Studio templates.
---

# Motion Graphics Generation Skill (MotionForge Studio)

This skill enables Antigravity and Gemini 3.7 Flash to programmatically create, customize, and render broadcast-quality **16:9 (1920x1080 @ 60fps)** motion graphics directly from natural language user prompts.

---

## 🎯 Strict Core Rules

1. **Aspect Ratio**: **ALWAYS render in 16:9 landscape** (`1920x1080`). Do NOT generate 9:16 vertical videos unless explicitly requested by the user.
2. **Quality**: Standard export is **60fps H.264 MP4 (Silent)** or high-resolution **1080p PNG**.
3. **Execution**: Use the `run_command` tool to execute `node render-cli.js` with the chosen template and parameters.
4. **File Output**: Always save generated media to `New_webapp/exports/<descriptive-name>.mp4` (or `.png`).

---

## 🚀 How to Render a Motion Graphic

Run the command from `d:\youtube_video_motion_graphic_business_and_finance\New_webapp`:

```bash
node render-cli.js -t "<template-id>" -p '<json-params>' -o "exports/<filename>.mp4"
```

### Options:
- `-t, --template <id>`: The template ID (e.g. `global-markets-grid`, `fed-rate-gauge`, `breaking-news`).
- `-p, --params <json>`: JSON string of field values matching the template defaults.
- `-o, --output <path>`: Destination path (e.g. `exports/nvda_earnings.mp4`).
- `-f, --format <mp4|png>`: `mp4` for video (default) or `png` for image snapshot.
- `-d, --duration <seconds>`: Override default template duration (optional).

---

## 📋 Comprehensive Template Catalog (335+ Templates)

### 0. Documentary Batch 1 (`documentary-batch1.js`)
- `causality-domino-chain`: Domino tile chain reaction with shock & contagion bookends.
- `trade-route-divert`: Geopolitical shipping lane diversion map with blocked route and animated detour ship.
- `chiplet-exploded`: 3D layered chiplet exploded view with spec leader lines.
- `iceberg-risk`: Visible vs hidden off-balance-sheet debt iceberg with underwater risk items.
- `fed-statement-diff`: FOMC rate statement policy redline comparison with additions & strike-throughs.
- `liquidity-pipes`: Interbank liquidity conduit pipes with adjustable valve flow rate and pressure gauges.
- `feedback-loop`: Self-reinforcing economic loop with circulating pulse and node chips.
- `memory-bus-highway`: Multi-lane data bus width bandwidth comparison with animated data packet cars.
- `court-docket`: Regulatory court docket ruling with text highlight, gavel strike, and verdict stamp.
- `k-shaped-divergence`: Economic divergence K-fork with dual trajectories and backdrop watermark.

### 0.2 Documentary Batch 2 (`documentary-batch2.js`)
- `sponge-saturation`: Porous dealer Treasury sponge saturation tank with rising cash level & leak droplets.
- `t-account`: Double-entry T-account balance sheet with assets, liabilities/equity, and live balance/gap check.
- `seniority-stack`: Liquidation waterfall priority stack with recovery ¢ pills and assets depth marker.
- `margin-call-cascade`: Price drop cascade with margin call flag poles and forced selling bars.
- `settlement-chokepoint`: Central clearinghouse chokepoint with flow particle queue buildup and single-point-of-failure alert.
- `monopoly-radar`: Geographic monopoly single points of failure with pulsating radar rings and market share chips.
- `sanctions-curtain`: Digital technology iron curtain descending between economic blocs with blacklist chips.
- `subsea-cable`: Undersea internet fiber cable highway cross-section with landing stations & data pulses.
- `energy-pipeline`: Energy pipeline chokepoint with shutoff valve animation and alternative LNG tanker curve.
- `tariff-ladder`: Tit-for-tat tariff escalation stairs with alternating country colors and consumer cost warning.

### 0.3 Documentary Batch 3 (`documentary-batch3.js`)
- `shadow-bank`: Shadow banking flow with unregulated dashed node & spread badge.
- `fx-swap-loop`: Cross-currency dollar funding loop with two-way arcs and basis stress pill.
- `credit-multiplier`: Fractional reserve step-down bar series with deposits created total.
- `run-on-bank`: 3-zone bank run deposit outflow speedometer with panic threshold indicator.
- `bloc-polarizer`: Multipolar sovereign bloc gravity with migrating nation dots G7 -> BRICS+.
- `mineral-globe`: Critical minerals globe with rotating wireframe meridians and gigafactory supply lines.
- `aid-capital-flow`: Sovereign wealth FDI flows with weighted dynamic curves.
- `reserve-crosshair`: Strategic reserve barrel gauge with rotating crosshair and days-of-consumption countdown.
- `sec-10k-highlighter`: SEC 10-K document inspection with moving magnifying glass and fine print highlight.
- `dual-mandate`: Central bank dual mandate balance beam with tilting pans (Inflation vs Unemployment).

### 0.4 Documentary Batch 4 (`documentary-batch4.js`)
- `executive-order-seal`: Unrolling parchment decree with slamming red wax seal.
- `antitrust-market-share-pie`: Market share pie with forced spin-off break-away slice over antitrust threshold.
- `hawk-dove-scale`: Dove-to-Hawk central banker spectrum track with governor position pins.
- `lobbying-funnel`: Lobbying capital gravity funnel dropping funds into stamped approved legislation.
- `patent-moat-shield`: Defensive patent moat shield with generic competitor breach swarm.
- `liquidity-trap-drain`: Economy stimulus bucket with excess reserve, asset hoarding, and debt paydown drain holes.
- `cantillon-pyramid`: Money printer pyramid with downward sweeping inflation wave.
- `flywheel-accelerator`: Accelerating multi-node competitive moat flywheel.
- `moral-hazard-net`: High-wire leverage acrobat with safety net Fed put.
- `shrinkflation-scanner`: Laser scanner detecting product size reduction while price tag stays locked.

### 0.5 Documentary Batch 5 (`documentary-batch5.js`)
- `deal-structure-pie`: Exploding LBO capital stack donut pie with leverage multiple.
- `debt-service-coverage-gauge`: DSCR debt service coverage speedometer with covenant breach alarm.
- `revenue-mix-treemap`: Morphing revenue treemap visualizing business model shifts (e.g. Hardware -> SaaS).
- `insider-dump-alert`: Stock price chart with executive insider selling marker and price collapse drop.
- `free-cash-flow-burn-clock`: Circular runway countdown clock with monthly burn calculation.
- `supply-chain-single-point-failure`: Chokepoint dependency node with upstream halt triggers.
- `unit-economics-breakdown`: Unit economics step waterfall chart with COGS, CAC, and overhead erosion.
- `activist-investor-siege`: Boardroom fortress surrounded by activist stake accumulation and battering ram.
- `capex-vs-depreciation-gap`: CapEx vs Depreciation divergence curves with cash drain gap area.
- `merger-synergy-matrix`: Overlapping corporate merger circles with cost chop redundancies.

### 0.6 Documentary Batch 6 (`documentary-batch6.js`)
- `historical-parallel-split`: Side-by-side Then vs Now cards with dynamic similarity percentage meter.
- `crisis-phase-stepper`: 4-phase crisis anatomy stepper (Catalyst -> Illiquidity -> Contagion -> Bailout) with status pulse.
- `event-ripple-chronometer`: Expanding shockwave ripple rings (Day 0, Day 30, Day 90) measuring second-order effects.
- `market-regime-matrix`: Macro 2x2 regime matrix (Inflation vs Growth) with live position coordinate marker.
- `yield-curve-reversion-history`: Historical curve un-inversion timeline mapping lag-to-recession milestones.
- `liquidation-cascade-meter`: Accelerating margin call liquidation bar cascade with sell order volume counter.
- `policy-lag-ruler`: Monetary policy timeline ruler measuring the invisible delay between rate hikes and real economy impact.
- `bubble-anatomy-curve`: 5-stage Minsky bubble lifecycle curve (Displacement to Panic) with tracing focus dot.
- `causality-domino-chain-b6`: Physical systemic contagion dominoes toppling sequentially under financial stress.
- `iceberg-shadow-risk`: Split waterline iceberg revealing massive off-balance-sheet shadow debt risks.

### 0.7 Documentary Batch 7 (`documentary-batch7.js`)
- `vicious-feedback-loop`: Circulating 4-node death spiral loop accelerating under financial stress.
- `waterfall-seniority-stack`: Liquidation waterfall claim bars with junior tranche wiped-out alerts.
- `margin-call-cascade-b7`: 4-stage forced deleveraging cascade with collateral haircut stats.
- `trade-route-divert-map`: Animated maritime diversion map with Suez canal blockage & Cape route ship.
- `sanctions-iron-curtain`: Digital export ban curtain descending between Western and target blocs.
- `tariff-escalation-ladder`: Symmetric tit-for-tat tariff escalation stairs across escalating rounds.
- `3d-chiplet-exploded-view`: 6-layer 3D advanced semiconductor packaging exploded view.
- `memory-bus-highway-b7`: Data highway width comparison (1024-bit vs 2048-bit) with live car packet flow.
- `datacenter-thermal-cooling`: AI compute cluster thermals with live coolant particle in/out flows and temperature gauge.
- `inference-cost-collapse`: Exponential AI token cost decay curve highlighting deflationary impact.

### 0.8 Kinetic Typography & Editorial Suite E1 (`kinetic-typography.js`)
- `kinetic-statement-slam`: Words slam in with motion blur ghosting and glowing underline highlight.
- `thesis-breakdown-card`: Main thesis banner with 3 numbered glass pillar cards.
- `editorial-definition-card`: Dictionary-style definition with pronunciation, formal body, and highlighted practical example box.
- `quote-attribution-spotlight`: Typewriter quote reveal with stylized quote marks and speaker attribution pill.
- `cross-examination-contrast`: Split green/red comparison cards (Public vs Internal statements) with VS badge.
- `regulatory-fine-print-reveal`: Dense legal document with marker highlight sweep and zoomed-in clause callout.
- `verdict-stamp-card`: Summary analysis card with slamming 3D rubber verdict stamp and impact ring.
- `keyword-cloud-pulse`: Orbiting market terminology cloud with organic size/brightness pulsation.
- `rhetorical-question-hook`: Warning prompt with typewriter question and blinking cursor.
- `two-sided-argument-slider`: Bull vs Bear point breakdown with dynamic evidence balance weight slider.
- `three-act-narrative-card`: Setup, Catalyst, and Aftermath cards lighting sequentially with progress timers.
- `number-headline-combo`: Massive hero metric with sliding headline card.
- `audit-checklist-inspection`: Regulatory compliance checklist with animated pass/fail stamps and violation counter.
- `headline-cascade-fader`: Cascading news headlines with fading secondary items and highlighted focal headline.
- `insider-whistleblower-excerpt`: Redacted testimony excerpt with glowing un-redaction sweep.
- `core-takeaway-banner`: Bottom third key takeaway banner with typewriter animation.
- `fact-vs-myth-flipper`: 3D card flip transitioning from Myth (Red) to Reality (Green).
- `stat-counter-with-narrative`: Odometer stat counter with expanding narrative context paragraph.
- `executive-bio-profile`: Executive portrait badge, title, metric, and vertical career milestone timeline.
- `chapter-act-title-card`: Cinematic Roman numeral act card with elegant gold framing borders.

### 0.9 Markets, Derivatives & Investigative Suite E2 (`markets-investigative.js`)
- `order-book-depth-ladder`: Level 2 order book with bid/ask depth walls and highlighted iceberg orders.
- `dark-pool-volume-split`: Visual volume breakdown comparing hidden dark pool off-exchange flow vs lit exchanges.
- `gamma-squeeze-accelerator`: 4-node options gamma squeeze flywheel with accelerating pulse indicator.
- `short-interest-float-tank`: Squeeze pressure tank with borrow fee metrics and critical short float trigger line.
- `yield-curve-morpher`: Dynamic 5-point Treasury yield curve transitioning through Normal, Flat, Inverted, and Steepening phases.
- `tri-party-repo-clearing`: Tri-party overnight liquidity clearing architecture (Cash Lender, Dealer Bank, Clearing Agent).
- `repo-haircut-discount`: Collateral par value slice showing haircut discount and actual borrowing capacity.
- `vix-term-structure`: VIX futures curve analyzer detecting market contango (complacency) vs backwardation (panic).
- `cross-asset-correlation-matrix`: 5x5 inter-market correlation matrix measuring diversification breakdown.
- `liquidity-vacuum-drop`: Rapid flash-crash price line collapsing as order book bids evaporate.
- `put-call-ratio-dial`: Semicircular sentiment dial swinging between extreme greed and institutional put hedging fear.
- `bond-convexity-cliff`: Nonlinear duration risk curve illustrating accelerated bond price drops as yields spike.
- `etf-creation-redemption-basket`: Authorized Participant arbitrage mechanism syncing ETF market price to NAV.
- `settlement-fail-tracker`: SEC fails-to-deliver (FTD) volume bar chart alerting on systemic settlement thresholds.
- `currency-peg-pressure-band`: Central bank currency band under speculative attack approaching break limits.
- `leaked-email-chain`: Confidential corporate correspondence card with yellow sentence highlight reveal.
- `redacted-declassification`: Classified intelligence memo with disappearing black redaction bars.
- `subpoena-evidence-tag`: Legal contract excerpt tagged with formal regulatory Exhibit badge.
- `boardroom-minutes-excerpt`: Official board of directors meeting minutes with handwritten red underline and vote record.
- `whistleblower-deposition-quote`: Shadow witness silhouette with highlighted transcript and live audio waveform.

### 0.10 Macroeconomics & Sovereign Debt Suite E3 (`macro-kinetic.js`)
- `debt-to-gdp-compounder`: Exponential debt trajectory overtaking linear GDP growth with danger threshold line.
- `quantitative-tightening-clock`: Central bank balance sheet runoff bar shrinking monthly liquidity.
- `petrodollar-recycling-loop`: Circulating 4-stage petrodollar circuit funding US sovereign deficits.
- `taylor-rule-gauge`: Dual-needle policy interest rate gauge measuring central bank curve lag.
- `inflation-components-basket`: Stacked CPI component contribution breakdown showing positive vs negative pressures.
- `seigniorage-money-printer`: Fiat currency production unit economics showing profit spread over physical print cost.
- `greshams-law-displacement`: Physical physics model of good money (Gold) hoarded while bad money (Fiat) floods circulation.
- `sovereign-default-haircut-meter`: Historical sovereign debt restructuring bar chart measuring bondholder principal loss.
- `real-yield-anchor`: Nominal yield minus expected inflation mathematical formula calculating real return.
- `foreign-exchange-reserve-pie`: Multipolar global reserve currency share pie tracking US Dollar share shifts.
- `liquidity-multiplier-funnel`: Fractional reserve expansion funnel translating narrow monetary base into broad M2 money supply.
- `wage-price-spiral-staircase`: Ascending inflation staircase connecting wage demands to escalating retail prices.
- `interest-expense-budget-takeover`: Vertical federal budget comparison showing interest payments surpassing defense & healthcare.
- `gold-repatriation-flight`: Animated sovereign bullion transport flights from foreign central banks back to domestic vaults.
- `fiscal-dominance-scale`: Tilting balance beam illustrating fiscal spending overpowering monetary rate policy.
- `single-word-impact-pulse`: Explosive single-word typography slam with chromatic aberration pulse and screen shake.
- `staggered-kinetic-staircase`: High-impact cascading word sequence building rhythm across sequential screen positions.
- `word-strike-replacement`: Misconception phrase crossed out with violent red slash and replaced by bold reality text.
- `speed-reader-rsvp`: Ultra-fast RSVP word sequencer flashing individual words before slamming the final thesis punchline.
- `kinetic-split-screen-clash`: Opposing economic philosophies slamming in from opposite screen edges with high-voltage center clash.

### 0.11 Corporate Finance, PE, M&A & Logic Suite E4 (`corporate-logic.js`)
- `lbo-debt-engineering-stack`: Leveraged buyout debt tranche stack (Sponsor Equity, Senior Bank Debt, High Yield, Mezzanine).
- `debt-covenant-tripwire`: Debt/EBITDA leverage creep gauge warning on covenant breach threshold and technical default.
- `saas-magic-number-card`: 4-quadrant SaaS operational card tracking ARR, Net Dollar Retention, CAC Payback, and Rule of 40.
- `ebitda-add-back-dissector`: Adjusted EBITDA forensic analyzer striking out questionable add-backs to expose true operating cash.
- `dividend-payout-danger-zone`: Comparative FCF vs dividend commitment bar chart flagging debt-financed shareholder payout traps.
- `goodwill-impairment-write-down`: M&A premium asset bar evaporating into non-cash goodwill impairment write-down.
- `working-capital-cash-conversion-cycle`: DSO + DIO - DPO segmented timeline measuring liquidity lock-up duration in days.
- `share-count-dilution-ladder`: Multi-year stock-based compensation compound curve illustrating stealth EPS dilution.
- `golden-parachute-executive-payout`: Hero exit package metric with itemized breakdown of executive severance and stock vesting.
- `spin-off-carve-out-tree`: Conglomerate parent node branching into independent subsidiary spinoff business entities.
- `corporate-bond-yield-spread`: Investment Grade vs High Yield credit spread bars measuring default risk premium.
- `unit-margin-cost-stack`: Vertical product unit economics stack breaking down manufacturing, packaging, logistics, markup, and margin.
- `burn-rate-runway-countdown`: Startup runway odometer calculating months of remaining cash before insolvency.
- `activist-hedge-fund-campaign`: 13D regulatory stake milestone card highlighting activist demands for restructuring.
- `enterprise-value-bridge`: Market Cap + Debt - Cash arithmetic bridge calculating true acquisition enterprise value.
- `premises-to-conclusion-logic`: Formal syllogism layout linking Premise 1 and Premise 2 through dynamic brackets into a conclusion.
- `if-then-conditional-card`: Two-stage economic cause-and-effect rule box linking market trigger condition to institutional response.
- `the-three-rules-list`: Numbered canonical market axioms in sequential glowing card containers.
- `four-pillar-matrix`: 2x2 modular matrix bounding structural market theses with precision corner reticles.
- `cause-and-effect-split-card`: Split-screen macroeconomic policy card contrasting intended policy vs unintended market distortions.

### 0.12 Tech, AI Hardware, Semiconductors & Narrative Suite E5 (`tech-narrative.js`)
- `transistor-nanometer-shrink`: Process node dimensional evolution from 28nm planar to 2nm Gate-All-Around nanosheets.
- `high-na-euv-lithography-path`: 13.5nm EUV extreme ultraviolet light ray trace bouncing through reflective mirrors onto wafer.
- `silicon-interposer-micro-bridge`: CoWoS packaging cross-section showing GPU dies, HBM stacks, and silicon interposer micro-bumps.
- `ai-token-generation-energy-cost`: Generational AI token energy efficiency comparison bar chart measuring kWh per million tokens.
- `data-center-pue-efficiency`: Power Usage Effectiveness (PUE) donut chart separating productive IT server load from cooling overhead.
- `nuclear-smr-datacenter-power`: Small Modular Reactor (SMR) clean power flow dedicated to gigawatt-scale AI computing campuses.
- `gpu-memory-bandwidth-bottleneck`: Visual bandwidth gap analysis contrasting raw compute capacity against lagging memory bandwidth.
- `wafer-yield-loss-heat-map`: Circular silicon wafer die yield matrix highlighting edge die defects and center cluster yield.
- `liquid-immersion-vs-cold-plate`: Split-card thermal cooling comparison between direct-to-chip cold plates and 2-phase liquid immersion tanks.
- `grid-frequency-stability-meter`: High-precision 60Hz grid frequency needle gauge warning on sudden AI compute power draw transients.
- `battery-gigafactory-capacity`: Gigafactory annual cell manufacturing run-rate odometer measured in GWh.
- `cloud-capex-depreciation-cliff`: Visual asset life timeline comparing 5-year server depreciation against 2-year AI chip obsolescence.
- `rare-earth-refining-monopoly`: Global critical minerals refining choke point pie chart isolating heavy rare earth processing dominance.
- `quantum-qubit-coherence-time`: Cryogenic dilution temperature scale and microsecond quantum coherence decay clock.
- `telecom-subsea-capacity-terabits`: 20-year transatlantic subsea fiber optic cable throughput exponential growth curve.
- `investigative-question-prompt`: Typewriter terminal query with pulsating gold cursor and investigative countdown bar.
- `the-counter-intuitive-truth`: Shattering myth statement revealing hidden data-driven macroeconomic reality.
- `the-bottom-line-summary`: Executive thesis card with high-contrast text and expanding gold underline bar.
- `myth-busting-red-stamp`: Misconception quote slammed with aggressive red "DEBUNKED" rubber stamp.
- `the-silent-risk-warning`: Pulsing warning siren card zooming into unpriced systemic macro and balance sheet hazards.

### 0.13 Consumer Stress, Housing, Banking & Jargon Suite E6 (`consumer-jargon.js`)
- `mortgage-rate-lock-in-golden-handcuffs`: Locked house visual contrasting locked-in 3% mortgage rates against 7%+ current market rates.
- `affordability-gap-divergence`: 40-year historical divergence gap between surging median home prices and stagnant wage growth.
- `rent-vs-own-monthly-spread`: Comparative cost bar chart displaying monthly dollar spread and premium percentage to own vs rent.
- `credit-score-migration-curve`: Sliding credit score particle migrating downward across Prime, Near-Prime, and Subprime risk tiers.
- `student-loan-payment-resumption`: Household budget shock metric calculating restored average monthly student debt service.
- `credit-card-minimum-payment-trap`: Amortization treadmill odometer showing decades to repay compounding high-APR revolving card debt.
- `regional-bank-cre-exposure-ratio`: Half-circle risk gauge tracking commercial real estate loans as a percentage of tier 1 risk-based capital.
- `real-wage-inflation-erosion`: Arithmetic breakdown deducting headline CPI inflation from nominal wage gains to reveal real loss.
- `layoff-severance-runway`: Horizontal runway timeline combining severance payout duration and emergency savings before depletion.
- `gig-economy-dual-jobholder-tracker`: High-impact percentage counter measuring workers forced to hold multiple concurrent jobs.
- `subprime-auto-repossession-spike`: 60-day auto loan delinquency spike leading to surging vehicle repossession rates.
- `consumer-sentiment-vs-hard-data`: Split-card divergence comparing pessimistic consumer sentiment indices against resilient GDP growth.
- `commercial-lease-expiration-cliff`: Multi-year office building lease expiration cliff odometer flagging imminent vacancy waves.
- `unrealized-securities-losses-tank`: Cross-section bank asset tank filling with HTM (Hold-to-Maturity) unrealized bond paper losses.
- `bnpl-phantom-debt-stack`: Stacked Buy-Now-Pay-Later application debt layer cards invisible to traditional credit reporting bureaus.
- `plain-english-translator`: Left-to-right animated translation bridge converting Wall Street jargon into clear plain English.
- `acronym-expander`: Cinematic acronym reveal expanding financial letters into full title and operational significance.
- `etymology-term-deconstruct`: Compound economic terminology splitting horizontally into its underlying root words.
- `analogy-visual-card`: Intuitive real-world metaphor box decoding institutional market plumbing mechanics.
- `lexicon-glossary-card`: Editorial dictionary definition card complete with pronunciation, part of speech, and market context example.

### 0.14 Geopolitical Risk, Sovereign Flows & Editorial Callouts Suite E7 (`geopolitics-editorial.js`)
- `swift-clearing-bypass`: SWIFT hub center bypass diagram showing branching alternative rails (CIPS, SPFS, mBridge).
- `petrodollar-settlement-split`: Three-currency oil settlement pie chart tracking USD decline and emerging local currency trade.
- `export-control-entity-list`: Regulatory technology blacklist card slamming red rejection stamps over prohibited semiconductor exports.
- `strategic-petroleum-reserve-drain`: Strategic Petroleum Reserve storage tank level odometer flagging multi-decade emergency inventory drawdowns.
- `central-bank-liquidity-swap-lines`: Central Fed hub routing emergency dollar swap lines across ECB, BOJ, BOE, and SNB nodes.
- `sovereign-wealth-fund-asset-allocation`: SWF capital allocation pie chart dividing trillions across global equities, real estate, PE, gold, and bonds.
- `shadow-tanker-fleet-tracker`: Dark fleet vessel radar tracking sanctions-evading oil tankers navigating with transponders disabled.
- `chokepoint-insurance-war-risk`: Maritime war risk insurance premium percentage explosion across contested straits and waterways.
- `critical-mineral-defense-stockpile`: Horizontal defense inventory bars measuring remaining days of national security mineral reserves.
- `multipolar-trade-corridor`: Animated supply chain corridor linking nodes across India, the Gulf, and Europe to bypass maritime chokepoints.
- `executive-memo-callout`: Aged parchment confidential boardroom memo card highlighting executive de-risking directives.
- `stat-with-editorial-context`: Massive hero stat paired with itemized contextual bullet points analyzing underlying macroeconomic drivers.
- `timeline-milestone-bullets`: Staggered policy inflection timeline alternating key institutional pivots and market expectations.
- `manifesto-bullet-reveal`: Strategic policy checklist with animated checkmark draw-ins establishing national economic doctrines.
- `pull-quote-focus`: Cinematic pull-quote card with oversized transparent quotation marks and author attribution.

### 1. Daily Staples (`daily-staples.js`)
- `global-markets-grid`: 6-market grid with sparklines & LIVE pulse.
- `econ-calendar`: Daily economic calendar with importance stars (★) & surprise coloring.
- `top-movers`: Dual Gainers & Losers leaderboard with relative bars.
- `company-profile`: Profile card with monogram sweep ring, market cap, P/E, div yield, description.
- `annotated-chart`: Price chart with interactive milestone event pins.
- `cold-open-stat`: High-impact cinematic stat reveal with expanding shockwave rings.
- `person-quote`: Speaker quote card with portrait monogram & staggered quote lines.
- `agenda-rundown`: Episode agenda timeline with numbered milestones & timecodes.
- `key-takeaways`: Summary bullets with animated checkmark draw-in.
- `disclaimer-card`: Financial disclaimer with "EDUCATIONAL ONLY" stamp slam.

### 2. Market Boards (`market-boards.js`)
- `futures-strip`: Flow-wrapped pre-market futures chips.
- `commodities-board`: Commodities board with auto emoji detection (Gold, Oil, Gas, Wheat).
- `crypto-board`: Major crypto coins (BTC, ETH, SOL) with count-up & sparklines.
- `bond-yield-board`: 2Y/10Y/30Y Treasury yields with live 2s10s spread & yield curve.
- `fx-dashboard`: Bi-directional currency strength bars.
- `sector-treemap`: S&P 500 recursive treemap heatmap.
- `earnings-week`: Mon-Fri earnings calendar with ticker chips.
- `ipo-radar`: Upcoming IPOs with animated radar sweep.
- `ex-dividend`: Ex-dividend dates with yield bars.
- `central-bank-board`: Global central bank rate decisions & policy status.

### 3. Openers & Hooks (`openers-storytelling.js`)
- `daily-edition`: Broadcast episode title card with corner ticks, episode # and date chips.
- `three-things`: High-impact "3 Things You Need To Know Today" teaser with giant glowing "3".
- `event-countdown`: Flip-clock boxes with blinking colons and HRS/MIN/SEC labels.
- `opening-bell`: Swinging bell animation, sound arcs, and "MARKET OPEN" stamp slam.

### 4. Storytelling & Explanations (`openers-storytelling.js` & `storytelling.js`)
- `then-vs-now`: Era comparison cards with auto-computed % change center badge.
- `headline-stack`: Paper-white news cards with slight rotations and source chips.
- `know-dont-know`: Split "What We Know" (✓) vs "What We Don't" (?) analysis panels.
- `how-it-works`: Connected step cards with arrows (responsive horizontal/vertical).
- `history-timeline`: Horizontal glowing line draw-in with popping year nodes.
- `analogy-card`: Floating emoji bubble + "=" reveal for memorable conceptual analogies.
- `headline-ticker`: Breaking headline ribbon with live badge.
- `chapter-countdown`: Visual chapter progress bar with duration countdown.
- `citation-card`: Source credibility citation with quote.
- `myth-reality`: Myth vs Reality side-by-side debunker card.
- `poll-prompt`: Community poll engagement card.
- `subscribe-endscreen`: Executive YouTube endscreen CTA.

### 5. Engagement & Retention (`engagement-deepdive.js` & `final-twelve.js`)
- `comment-of-the-day`: Featured viewer comment card with monogram avatar, likes pill & badge.
- `poll-results`: Community poll reveal with crowned winner, percentage bars, and count-up numbers.
- `prediction-scorecard`: Accountability scorecard tracking Hit/Miss record and accuracy rate.
- `term-of-the-day`: Dictionary-style financial term explainer with part-of-speech tag & example.
- `midway-recap`: Mid-episode rewind progress bar with "YOU ARE HERE" pin and bullet points.
- `next-video-teaser`: Up next teaser with pulsing play button rings and reminder pill.
- `milestone`: Subscriber milestone celebration with falling confetti and gold gradient count-up.

### 6. Company Deep-Dive (`engagement-deepdive.js` & `final-twelve.js`)
- `buyback-card`: Share repurchase authorization card with rotating arrows & % of market cap pill.
- `guidance-consensus`: Revenue/EPS guidance range band vs street consensus with RAISES verdict.
- `analyst-ratings`: Wall Street Buy/Hold/Sell consensus donut with auto upside % calculation.
- `price-target-ladder`: Sorted analyst firm price targets with dashed "NOW $X" price line.
- `insider-activity`: Dual Buy vs Sell insider transactions with bi-directional net flow bar.
- `institutional-holders`: Ranked major institutional shareholder stakes (Vanguard, BlackRock, etc.).

### 7. Closers & Next Steps (`final-twelve.js`)
- `week-ahead`: Mon-Fri weekly watchlist agenda cards with upcoming catalysts.
- `endscreen-dual`: Dual 16:9 thumbnail video recommendation cards + subscribe pill.
- `sources-strip`: Numbered citation card list with bottom ticker marquee credits strip.

### 8. Macro Policy & Global Economy (`final-twelve.js` & `macro-policy.js`)
- `rate-path`: Market-implied Fed rate path step line with basis points of cuts priced.
- `global-cpi`: International inflation comparison bar chart with 2% target reference line.
- `gdp-leaderboard`: Major economy GDP growth leaderboard with medals and bi-directional bars.
- `recession-gauge`: 3-zone economic cycle probability gauge (Expansion / Slowing / Recession).
- `geo-risk`: Geopolitical risk meter with heatmap bar, marker needle, and blinking hotspots.
- `policy-impact`: Policy-to-sectors winner/loser impact split bars with center spine.

### 3. Macro Policy (`macro-policy.js`)
- `fed-rate-gauge`: Radial FOMC rate probability gauge (Cut / Hold / Hike).
- `yield-curve-inversion`: 2Y vs 10Y yield curve inversion tracker.
- `cpi-inflation-breakdown`: CPI inflation components stacked bar.
- `us-debt-clock`: Fast-ticking national debt counter with per-taxpayer burden.
- `liquidity-tank`: Fed balance sheet QT/QE drainage fluid tank.
- `spr-gauge`: Strategic Petroleum Reserve capacity cavern with 40-yr average line.

### 4. Wall Street & Trading (`wall-street.js`)
- `fear-greed-gauge`: Classic 0-100 Fear & Greed radial meter.
- `market-breadth`: % of stocks above 200-day moving average.
- `nasdaq-liquidity`: 24-hour liquidity & trading volume curve.
- `sector-heatmap`: 11 S&P sector performance grid.
- `short-squeeze`: Short interest vs days-to-cover radar.
- `vix-spike`: Volatility index fear panic meter.

### 5. Big Tech & AI (`big-tech-ai.js`)
- `nvidia-revenue-waterfall`: Data Center vs Gaming revenue waterfall bridge.
- `ai-datacenter-pipeline`: Gigawatt power pipeline for AI hyperscalers.
- `inference-cost-paradox`: Token pricing drop vs compute explosion.
- `bitcoin-miner-pivot`: Hashrate & power redirect to AI HPC data centers.
- `semi-supply-chain`: ASML -> TSMC -> Nvidia -> Cloud choke points.
- `big-tech-capex`: Mag-7 CapEx spending bar comparisons.

### 6. Corporate Finance (`corporate-finance.js`)
- `pe-valuation`: P/E multiple benchmark vs 10-year average.
- `eps-beat-miss`: EPS surprise breakdown.
- `fcf-drain`: Operating cash flow -> CapEx -> True Free Cash Flow bridge.
- `ma-map`: M&A deal acquisition terms, premium, and synergy card.
- `debt-maturity-wall`: Upcoming debt maturity wall by year.
- `dividend-safety`: Dividend payout ratio & safety score radial gauge.

### 7. Global Trade (`global-trade.js`)
- `dxy-radar`: US Dollar Index vs basket of major currencies.
- `oil-inflation-tax`: Energy import dependency cost impact.
- `brics-g7`: BRICS vs G7 GDP share progression.
- `gold-reserves`: Central bank annual gold buying bar comparison.
- `tariff-impact`: Tariff escalation ladder and price pass-through.
- `fii-flows`: Foreign institutional investor capital flow tracker.

### 8. Consumer & Housing (`consumer-housing.js`)
- `delinquency-cliff`: Credit card & auto loan delinquency curves.
- `mortgage-lock-in`: Pandemic 3% vs current 7% monthly payment shock comparison.
- `savings-depletion`: Post-stimulus excess savings depletion trajectory.
- `cost-of-living`: Essential basket inflation vs wage growth.
- `trade-down-index`: Shift from name brands to private label.
- `layoff-tracker`: Tech & corporate workforce reduction counter.

### 9. Storytelling & Hooks (`storytelling.js` & `marketing.js`)
- `headline-ticker`: Breaking headline ribbon with live badge.
- `breaking-news`: High-urgency breaking news bottom third banner with marquee.
- `chapter-countdown`: Visual chapter progress bar with duration countdown.
- `citation-card`: Source credibility citation with quote.
- `myth-reality`: Myth vs Reality side-by-side debunker card.
- `poll-prompt`: Community poll engagement card.
- `subscribe-endscreen`: Executive YouTube endscreen CTA.

---

## 💡 Example Workflow

When a user asks:
> *"Create a 16:9 video showing NVIDIA's Q2 earnings beat with $30B revenue and EPS at $0.68 vs $0.64 expected."*

1. **Select template**: `eps-beat-miss` or `company-profile` or `nvidia-revenue-waterfall`.
2. **Format parameters**:
   ```json
   {
     "ticker": "NVDA",
     "company": "NVIDIA Corporation",
     "actualEPS": 0.68,
     "expectedEPS": 0.64,
     "revenue": 30.0,
     "accent": "#76b900"
   }
   ```
3. **Execute CLI**:
   ```bash
   node render-cli.js -t eps-beat-miss -p '{"ticker":"NVDA","actualEPS":0.68,"expectedEPS":0.64,"revenue":30.0,"accent":"#76b900"}' -o exports/nvda_q2_beat.mp4
   ```
4. **Respond to User**: Provide the clickable file link [nvda_q2_beat.mp4](file:///d:/youtube_video_motion_graphic_business_and_finance/New_webapp/exports/nvda_q2_beat.mp4), file size, and summary of the rendered animation.
