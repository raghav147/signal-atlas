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
          <a href="#portfolios">Portfolios</a>
          <a href="#research">Research</a>
          <a href="#ino">INO dossier</a>
        </nav>
        <span className="asof"><i /> Data through Jul 27, 2026</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">Independent research workspace</span>
          <h1>From stock study<br />to portfolio <em>discipline.</em></h1>
          <p>Track every thesis, compare model signals, and turn research into paper portfolios—with risk visible before return.</p>
          <div className="hero-actions">
            <a className="button primary" href="#portfolios">Explore portfolios <span>↘</span></a>
            <a className="button ghost" href="#ino">Read the INO thesis</a>
          </div>
        </div>
        <div className="signal-card" aria-label="Latest screen summary">
          <div className="signal-card-head"><span>Latest screen</span><b>Jul 27</b></div>
          <div className="signal-rank"><span>01</span><strong>RTX</strong><div><b>85.1</b><small>signal score</small></div></div>
          <div className="spark" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="signal-foot"><span><small>5D move</small><b className="positive">+12.3%</b></span><span><small>20D move</small><b className="positive">+16.2%</b></span><span><small>3Y model</small><b className="positive">+46.1%</b></span></div>
        </div>
      </section>

      <section className="metric-strip" aria-label="Research statistics">
        <div><span>52</span><p>stocks backtested</p></div>
        <div><span>5</span><p>current signals</p></div>
        <div><span>3,319</span><p>historical trades</p></div>
        <div><span>0</span><p>same-day round trips</p></div>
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
