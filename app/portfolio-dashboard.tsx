"use client";

import { useMemo, useState } from "react";

type Holding = { ticker: string; weight: number; color: string };

const portfolios: Record<string, { label: string; note: string; holdings: Holding[] }> = {
  signal: {
    label: "Signal Five",
    note: "Equal-risk view of the five stocks that passed the latest momentum and liquidity rules.",
    holdings: [
      { ticker: "RTX", weight: 25, color: "#34d399" },
      { ticker: "JNJ", weight: 20, color: "#8b5cf6" },
      { ticker: "ACN", weight: 20, color: "#38bdf8" },
      { ticker: "T", weight: 20, color: "#fb7185" },
      { ticker: "TMO", weight: 15, color: "#fbbf24" },
    ],
  },
  catalyst: {
    label: "Core + Catalyst",
    note: "A diversified paper portfolio with a deliberately small, speculative INO research sleeve.",
    holdings: [
      { ticker: "RTX", weight: 22, color: "#34d399" },
      { ticker: "JNJ", weight: 22, color: "#8b5cf6" },
      { ticker: "ACN", weight: 18, color: "#38bdf8" },
      { ticker: "T", weight: 18, color: "#fb7185" },
      { ticker: "TMO", weight: 15, color: "#fbbf24" },
      { ticker: "INO", weight: 5, color: "#f97316" },
    ],
  },
  defense: {
    label: "Defense Tilt",
    note: "Concentrates on the strongest historical confirmations while retaining a cash buffer.",
    holdings: [
      { ticker: "RTX", weight: 30, color: "#34d399" },
      { ticker: "JNJ", weight: 25, color: "#8b5cf6" },
      { ticker: "T", weight: 20, color: "#fb7185" },
      { ticker: "TMO", weight: 15, color: "#fbbf24" },
      { ticker: "CASH", weight: 10, color: "#64748b" },
    ],
  },
};

const stocks = [
  { ticker: "RTX", name: "RTX Corporation", score: 85.1, move: 12.3, strategy: 46.1, hold: 164.7, risk: "Medium", status: "Qualifies" },
  { ticker: "ACN", name: "Accenture", score: 76.3, move: 6.4, strategy: -19.2, hold: -48.6, risk: "Medium", status: "Watch" },
  { ticker: "T", name: "AT&T", score: 73.7, move: 11.3, strategy: 5.0, hold: 97.0, risk: "Medium", status: "Watch" },
  { ticker: "TMO", name: "Thermo Fisher", score: 71.3, move: 6.3, strategy: -15.9, hold: 3.0, risk: "Medium", status: "Watch" },
  { ticker: "JNJ", name: "Johnson & Johnson", score: 71.0, move: 6.9, strategy: 38.7, hold: 73.3, risk: "Low", status: "Qualifies" },
  { ticker: "INO", name: "Inovio Pharmaceuticals", score: 7.9, move: -11.0, strategy: 0, hold: -84.7, risk: "Extreme", status: "Research only" },
];

const todayLeaders = [
  {
    rank: 1,
    ticker: "NCRA",
    name: "Nocera",
    price: "$3.12",
    change: 118.18,
    dollarMove: "+$1.69",
    setup: "Acquisition headline",
    analysis: "A QMAX Technology acquisition announcement drove exceptional volume. A 1-for-30 reverse split took effect July 7, so the reduced float can amplify both gains and reversals.",
    verdict: "Do not chase",
  },
  {
    rank: 2,
    ticker: "DFNS",
    name: "T3 Defense",
    price: "$50.22",
    change: 109.25,
    dollarMove: "+$26.22",
    setup: "Post-split float event",
    analysis: "A 1-for-125 reverse split took effect July 20. The split changes the share count and quoted price—not the business value—and can create an unusually thin trading float.",
    verdict: "Avoid / observe",
  },
  {
    rank: 3,
    ticker: "SPRC",
    name: "SciSparc",
    price: "$9.09",
    change: 70.54,
    dollarMove: "+$3.76",
    setup: "Clinical-stage momentum",
    analysis: "Its subsidiary recently initiated a Phase IIb Tourette syndrome trial site. No new same-day operating disclosure was verified at the close, making the move harder to underwrite.",
    verdict: "Research only",
  },
  {
    rank: 4,
    ticker: "AMIX",
    name: "Autonomix Medical",
    price: "$4.57",
    change: 66.18,
    dollarMove: "+$1.82",
    setup: "Pre-revenue medical device",
    analysis: "Patent and preclinical progress support the story, but the latest annual filing described a pre-revenue company with cash expected to last into—but not beyond—Q3 2026.",
    verdict: "Financing risk",
  },
  {
    rank: 5,
    ticker: "GSUN",
    name: "Golden Sun Health Technology",
    price: "$0.3232",
    change: 65.74,
    dollarMove: "+$0.1282",
    setup: "Sub-dollar volatility",
    analysis: "The percentage move is large, but the stock finished below $1. It fails Signal Atlas price-quality rules and carries severe liquidity, listing and reversal risk.",
    verdict: "Fails screen",
  },
];

const dailySources = [
  ["Nasdaq market movers", "https://www.nasdaq.com/market-activity/most-active"],
  ["AP closing-market recap", "https://apnews.com/article/wall-street-stocks-dow-nasdaq-a483060a0aa9c24c50f589b0b7713497"],
  ["NCRA reverse-split filing", "https://www.sec.gov/Archives/edgar/data/1756180/000168316826005361/nocera_8k.htm"],
  ["DFNS reverse-split filing", "https://www.sec.gov/Archives/edgar/data/1787518/000121390026078551/ea0298224-8k_t3defense.htm"],
  ["SPRC trial disclosure", "https://www.sec.gov/Archives/edgar/data/1611746/000121390026078316/ea029809502ex99-1.htm"],
  ["AMIX annual filing", "https://www.sec.gov/Archives/edgar/data/1617867/000143774926018573/amix20260331_10k.htm"],
];

const inoSources = [
  ["Q1 2026 SEC filing", "https://www.sec.gov/Archives/edgar/data/1055726/000105572626000018/ino-20260331.htm"],
  ["INO-3107 Phase 1/2 study", "https://pubmed.ncbi.nlm.nih.gov/39939590/"],
  ["PAPZIMEOS FDA label", "https://www.fda.gov/media/188264/download?attachment="],
  ["INO-3107 trial record", "https://clinicaltrials.gov/study/NCT04398433"],
];

function pct(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export default function PortfolioDashboard() {
  const [portfolioKey, setPortfolioKey] = useState("signal");
  const [capital, setCapital] = useState(10000);
  const [stockFilter, setStockFilter] = useState("All");
  const selected = portfolios[portfolioKey];
  const conic = useMemo(() => {
    let cursor = 0;
    return `conic-gradient(${selected.holdings.map((h) => {
      const start = cursor;
      cursor += h.weight;
      return `${h.color} ${start}% ${cursor}%`;
    }).join(",")})`;
  }, [selected]);
  const filtered = stocks.filter((stock) => stockFilter === "All" || stock.status === stockFilter);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Signal Atlas home">
          <span className="brand-mark">SA</span>
          <span>Signal Atlas</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#today">Today&apos;s leaders</a>
          <a href="#portfolios">Portfolios</a>
          <a href="#research">Research</a>
          <a href="#ino">INO dossier</a>
        </nav>
        <span className="asof"><i /> Close · Jul 29, 2026</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">Daily tape / closing edition</span>
          <h1>Today&apos;s winners,<br />without <em>chasing.</em></h1>
          <p>See which stocks gained the most, what likely drove the move, and whether liquidity, filings and float quality support a second look.</p>
          <div className="hero-actions">
            <a className="button primary" href="#today">Analyze the leaders <span>↘</span></a>
            <a className="button ghost" href="#portfolios">Explore portfolios</a>
          </div>
        </div>
        <div className="signal-card" aria-label="Top market gainer summary">
          <div className="signal-card-head"><span>Raw market leader</span><b>Jul 29 close</b></div>
          <div className="signal-rank"><span>01</span><strong>NCRA</strong><div><b>+118%</b><small>one-day move</small></div></div>
          <div className="spark" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="signal-foot"><span><small>Close</small><b>$3.12</b></span><span><small>Share volume</small><b>124.6M</b></span><span><small>Decision</small><b className="warning">Do not chase</b></span></div>
        </div>
      </section>

      <section className="metric-strip" aria-label="Research statistics">
        <div><span>5</span><p>raw leaders analyzed</p></div>
        <div><span>4</span><p>moves above 65%</p></div>
        <div><span>1</span><p>liquid benchmark</p></div>
        <div><span>0</span><p>chase signals</p></div>
      </section>

      <section className="today-section" id="today">
        <div className="section-heading today-heading">
          <div><span className="eyebrow">Market leaders / July 29 close</span><h2>Big gains. Unequal quality.</h2></div>
          <p>Nasdaq&apos;s percentage leaderboard was dominated by speculative, event-driven stocks even as the S&amp;P 500 fell 1.5% and the Nasdaq Composite lost 1.7%.</p>
        </div>

        <div className="market-context" aria-label="July 29 market performance">
          <div><small>S&amp;P 500</small><strong className="negative">−1.5%</strong></div>
          <div><small>Dow</small><strong className="negative">−2.2%</strong></div>
          <div><small>Nasdaq</small><strong className="negative">−1.7%</strong></div>
          <div><small>Russell 2000</small><strong className="negative">−1.6%</strong></div>
          <div><small>Brent crude</small><strong className="positive">+7.3%</strong></div>
        </div>

        <div className="leader-grid">
          {todayLeaders.map((leader) => (
            <article className="leader-card" key={leader.ticker}>
              <div className="leader-rank"><span>0{leader.rank}</span><span className="extreme-tag">Extreme risk</span></div>
              <div className="leader-quote"><div><strong>{leader.ticker}</strong><small>{leader.name}</small></div><div><b>{pct(leader.change)}</b><small>{leader.price} · {leader.dollarMove}</small></div></div>
              <span className="setup-label">{leader.setup}</span>
              <p>{leader.analysis}</p>
              <div className="leader-foot"><span>Hindsight: $1,000 gained</span><b>${Math.round(leader.change * 10).toLocaleString()}</b></div>
              <div className="verdict">Signal Atlas view <strong>{leader.verdict}</strong></div>
            </article>
          ))}
        </div>

        <p className="hindsight-note">The $1,000 figures assume a perfect prior-close purchase and closing sale, allow fractional shares, and exclude spreads, slippage, fees and taxes. They describe what happened—not what was knowable in advance.</p>

        <div className="quality-panel">
          <div className="quality-copy">
            <span className="card-kicker">Liquidity-adjusted leader</span>
            <h3>ADBE was the cleaner signal.</h3>
            <p>Adobe gained 5.72% to $263.43, the strongest move in Nasdaq&apos;s Nasdaq-100 table. The return was far smaller than the micro-cap spikes, but the price, scale and institutional liquidity make it more suitable for follow-through research.</p>
          </div>
          <div className="quality-quote"><span>ADBE</span><strong>+5.72%</strong><small>$263.43 close</small></div>
          <div className="quality-rules">
            <span>Research next</span>
            <ul><li>Identify and verify the earnings or news catalyst.</li><li>Compare volume with its 20-day average.</li><li>Wait for a pullback or stable close; never buy only because it led today.</li></ul>
          </div>
        </div>

        <div className="decision-rules">
          <div><span className="card-kicker">Next-session discipline</span><h3>A leaderboard is a research queue—not an order ticket.</h3></div>
          <ol>
            <li><b>Verify</b><span>Require an SEC filing or first-party release for the catalyst.</span></li>
            <li><b>Filter</b><span>Reject sub-$2 stocks, recent reverse splits and unquantified dilution.</span></li>
            <li><b>Wait</b><span>Observe at least one full session after any move above 40%.</span></li>
            <li><b>Control</b><span>Cash only, no same-day round trips and no automated orders.</span></li>
          </ol>
        </div>

        <div className="source-row daily-source-row"><span>Sources &amp; filings</span>{dailySources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={label}>{label} ↗</a>)}</div>
        <p className="data-stamp">Nasdaq snapshot: Jul 29, 2026, 10:50 PM ET. Nasdaq-100 table: 4:00 PM ET. Prices may include late updates in the raw market-movers feed.</p>
      </section>

      <section className="section" id="portfolios">
        <div className="section-heading">
          <div><span className="eyebrow">Allocation lab</span><h2>Three ways to frame the research</h2></div>
          <p>Switch portfolios and capital to see paper allocations. These are scenario tools—not trade instructions.</p>
        </div>
        <div className="portfolio-shell">
          <div className="portfolio-tabs" role="tablist" aria-label="Paper portfolios">
            {Object.entries(portfolios).map(([key, portfolio]) => (
              <button key={key} role="tab" aria-selected={portfolioKey === key} className={portfolioKey === key ? "active" : ""} onClick={() => setPortfolioKey(key)}>{portfolio.label}</button>
            ))}
          </div>
          <div className="allocation-grid">
            <div className="allocation-copy">
              <span className="index-label">Portfolio / {selected.label}</span>
              <h3>{selected.label}</h3>
              <p>{selected.note}</p>
              <label className="capital-input">Paper capital <span>$</span><input aria-label="Paper capital" type="number" min="1000" step="1000" value={capital} onChange={(e) => setCapital(Math.max(0, Number(e.target.value)))} /></label>
              <div className="guardrails"><span>Cash only</span><span>5-day minimum hold</span><span>1% risk budget</span></div>
            </div>
            <div className="donut-wrap">
              <div className="donut" style={{ background: conic }}><div><strong>{selected.holdings.length}</strong><small>positions</small></div></div>
            </div>
            <div className="holdings-list">
              {selected.holdings.map((holding) => (
                <div className="holding" key={holding.ticker}>
                  <i style={{ background: holding.color }} />
                  <strong>{holding.ticker}</strong>
                  <span>{holding.weight}%</span>
                  <b>${Math.round(capital * holding.weight / 100).toLocaleString()}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section research-section" id="research">
        <div className="section-heading">
          <div><span className="eyebrow">Research library</span><h2>Every stock, one decision record</h2></div>
          <div className="filters" role="group" aria-label="Filter stocks">
            {["All", "Qualifies", "Watch", "Research only"].map((filter) => <button key={filter} onClick={() => setStockFilter(filter)} className={stockFilter === filter ? "active" : ""}>{filter}</button>)}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Company</th><th>Signal</th><th>5D move</th><th>3Y model</th><th>Buy & hold</th><th>Risk</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map((stock) => (
                <tr key={stock.ticker}>
                  <td><span className="ticker-tile">{stock.ticker.slice(0, 2)}</span><div><strong>{stock.ticker}</strong><small>{stock.name}</small></div></td>
                  <td><span className="score-bar"><i style={{ width: `${stock.score}%` }} /></span><b>{stock.score}</b></td>
                  <td className={stock.move >= 0 ? "positive" : "negative"}>{pct(stock.move)}</td>
                  <td className={stock.strategy > 0 ? "positive" : stock.strategy < 0 ? "negative" : "muted"}>{stock.ticker === "INO" ? "No trades" : pct(stock.strategy)}</td>
                  <td className={stock.hold >= 0 ? "positive" : "negative"}>{pct(stock.hold)}</td>
                  <td><span className={`risk ${stock.risk.toLowerCase()}`}>{stock.risk}</span></td>
                  <td><span className={`status ${stock.status.toLowerCase().replace(" ", "-")}`}>{stock.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">Model returns use next-session execution, five-session holds and 0.10% estimated cost each way. INO did not clear the $10 price and $20M daily-liquidity guardrails.</p>
      </section>

      <section className="ino-section" id="ino">
        <div className="ino-title">
          <div><span className="eyebrow orange">Special situation / biotechnology</span><h2>INO: asymmetric science,<br />unforgiving balance sheet.</h2></div>
          <div className="ino-price"><small>Jul 27 close</small><strong>$0.97</strong><span className="negative">−11.0% / 5D</span></div>
        </div>

        <div className="ino-grid">
          <article className="catalyst-card">
            <span className="card-kicker">Primary catalyst</span>
            <div className="countdown"><strong>94</strong><span>days to<br />PDUFA</span></div>
            <h3>INO-3107 FDA decision</h3>
            <p>Accelerated-approval BLA for adults with recurrent respiratory papillomatosis. Target action date: October 30, 2026.</p>
            <div className="timeline"><i /><i /><i /><i className="future" /></div>
            <div className="timeline-labels"><span>BLA accepted<small>Dec ’25</small></span><span>Mid-cycle<small>Apr ’26</small></span><span>Today<small>Jul ’26</small></span><span>PDUFA<small>Oct ’26</small></span></div>
          </article>

          <article className="evidence-card">
            <span className="card-kicker">Clinical evidence</span>
            <div className="evidence-stat"><strong>81%</strong><span>of 32 patients reduced surgeries at year one</span></div>
            <div className="evidence-stat"><strong>50%</strong><span>of 28 evaluable patients needed no surgery in year two</span></div>
            <p>Promising, durable and well tolerated—but derived from a small, open-label, single-arm Phase 1/2 study.</p>
          </article>

          <article className="risk-card">
            <span className="card-kicker">What can break the thesis</span>
            <ol>
              <li><b>Pathway risk.</b> FDA questioned whether accelerated approval is justified.</li>
              <li><b>Competition.</b> PAPZIMEOS already holds full approval and booked $21.6M in Q1 2026 sales.</li>
              <li><b>Financing.</b> Management disclosed substantial doubt beyond late Q4 2026.</li>
              <li><b>Dilution.</b> Roughly 49.3M warrants sit above the common-share count.</li>
            </ol>
          </article>
        </div>

        <div className="ino-facts">
          <div><small>Basic market cap</small><b>~$79.8M</b><span>82.3M shares × $0.97</span></div>
          <div><small>Reported cash + investments</small><b>$37.7M</b><span>Mar 31, before $16M offering</span></div>
          <div><small>52-week range</small><b>$0.97–$2.87</b><span>At the period low</span></div>
          <div><small>Technical score</small><b>7.9 / 100</b><span>Downtrend; deeply oversold</span></div>
        </div>

        <div className="scenario-panel">
          <div className="scenario-intro"><span className="card-kicker">Illustrative valuation map</span><h3>Potential depends on both approval and commercial share.</h3><p>Ranges include assumed future financing and dilution. They are sensitivity tests, not targets.</p></div>
          <div className="scenarios">
            <div className="scenario bear"><span>Bear / CRL</span><strong>$0.08–$0.25</strong><p>Approval fails or requires a costly comparative trial; residual cash is consumed.</p></div>
            <div className="scenario base"><span>Base / modest launch</span><strong>$0.75–$2.00</strong><p>Approval, $40–55M potential 2028 sales, meaningful dilution and a 2.5–3.5× sales range.</p></div>
            <div className="scenario bull"><span>Bull / strong adoption</span><strong>$2.75–$5.40</strong><p>Approval, differentiated adoption, $100–125M potential sales and a 4–5× range.</p></div>
          </div>
        </div>

        <div className="source-row"><span>Primary sources</span>{inoSources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={label}>{label} ↗</a>)}</div>
      </section>

      <section className="method-section">
        <div><span className="eyebrow">Method, not magic</span><h2>The rules stay fixed when the market gets emotional.</h2></div>
        <div className="method-grid"><p><b>01</b><span>Screen</span>5- and 20-day momentum, 50-day trend, volume, volatility, liquidity and SPY regime.</p><p><b>02</b><span>Test</span>Signals enter on the following session to avoid looking into the future.</p><p><b>03</b><span>Size</span>Cash-only positions, 1% risk budget and no same-day round trips.</p></div>
      </section>

      <footer><div className="brand"><span className="brand-mark">SA</span><span>Signal Atlas</span></div><p>Research and paper-trading only. No model can guarantee profit. Verify data and broker rules before risking capital.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
