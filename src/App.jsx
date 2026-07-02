import { useState, useCallback } from 'react';
import WalletArea from './wallet.jsx';

const MODULES = [
  ['TradeCalc', 'Customs, duties & sanctions screening by HS code', '$99/mo'],
  ['Quotes / RFQ', 'Freight requests, statuses, documents', '$39/seat'],
  ['Tracking', 'Real-time cargo status, ETA, timeline', '$0.90/shipment'],
  ['Consolidation', 'FTL groupage, contractor split, tariffs', '$59/mo'],
  ['AI Inbox', 'Parse emails → loading/unloading, refs, contacts', '$49/mo'],
  ['CRM', 'Companies, contacts, deals, tasks', '$15/seat'],
  ['Invoicing', 'Invoices, EN16931, client portal', '$19/mo'],
  ['Mail hosting', '@yourdomain mailboxes + migration', '$4/mailbox'],
  ['White-label', 'Your domain, logo, branded mail', '$199/mo'],
];

const PLANS = [
  { name: 'Free', price: '$0', tag: 'Get started', feats: ['1 seat', '3 free actions / module', 'Try every module', 'No card required'] },
  { name: 'Starter', price: '$49', per: '/mo', feats: ['3 seats', '200 quotes', 'Invoicing', 'Mail (3 boxes)'] },
  { name: 'Business', price: '$199', per: '/mo', pop: true, feats: ['10 seats', 'TradeCalc + Sanctions', 'AI Inbox', 'CRM, Consolidation'] },
  { name: 'Enterprise', price: 'from $599', per: '/mo', feats: ['Unlimited', 'Full API', 'White-label', 'SLA + manager'] },
];

const Logo = ({ dark }) => (
  <span className="logo">
    <svg width="34" height="24" viewBox="0 0 58 40" fill="none" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor={dark ? '#F3F5F7' : '#0B0B0C'} /><stop offset="1" stopColor="#FF6A00" /></linearGradient></defs>
      <path d="M8 31C13 15 22 15 27 27C32 15 41 15 47 23" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 20L49 22L47 31" stroke="#FF6A00" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="31" r="4.4" fill={dark ? '#F3F5F7' : '#0B0B0C'} />
    </svg>
    <b style={{ color: dark ? '#F3F5F7' : '#0B0B0C' }}>milog</b>
  </span>
);

export default function App({ walletEnabled, apiBase }) {
  const [wallet, setWallet] = useState('');
  const onAddress = useCallback((a) => setWallet(a || ''), []);

  return (
    <div className="page">
      <header className="hdr">
        <div className="wrap hdr-in">
          <Logo />
          <nav className="nav">
            <a href="#product">Product</a>
            <a href="#pricing">Pricing</a>
            <a href="#token">Token</a>
            <a href="#roadmap">Roadmap</a>
          </nav>
          <div className="hdr-cta">
            {walletEnabled && <WalletArea onAddress={onAddress} compact />}
            <a href="#waitlist" className="btn btn-p">Join whitelist</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="streak" />
        <div className="wrap hero-in">
          <span className="badge">● 9 modules live today · Presale 29 Sep 2026</span>
          <h1>The modular back office<br />for freight forwarders.</h1>
          <p className="sub">Quotes, customs &amp; sanctions screening, tracking, invoicing and client comms — in one workspace. Pay only for the modules you use, in fiat or MIYA token.</p>
          <div className="row">
            <a href="#waitlist" className="btn btn-p big">Join the whitelist</a>
            <a href="#product" className="btn btn-s big">See the product</a>
          </div>
          <div className="meta">Not a whitepaper — a working product. Building in public, shipping weekly.</div>
        </div>
      </section>

      {/* PRODUCT PROOF */}
      <section id="product" className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="over">Live product</div>
            <h2>Nine modules, already running</h2>
            <p className="sec-sub">Everything below is deployed on portal.milog.org today. The token is a payments layer on top — not the product.</p>
          </div>
          <div className="mods">
            {MODULES.map(([n, d, p]) => (
              <div className="mod" key={n}>
                <div className="mod-top"><b>{n}</b><span className="mod-price">{p}</span></div>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="section section-alt">
        <div className="wrap">
          <div className="sec-head">
            <div className="over">Pricing</div>
            <h2>Pay per module, or take a bundle</h2>
            <p className="sec-sub">Every module gives you 3 free actions a month — then top up MIYA or subscribe. Prices in USD (EUR at parity). Annual −20%. Pay in MIYA for an extra loyalty discount.</p>
          </div>
          <div className="plans">
            {PLANS.map((pl) => (
              <div className={`plan${pl.pop ? ' plan-pop' : ''}`} key={pl.name}>
                {pl.pop && <div className="plan-badge">Most popular</div>}
                <div className="plan-name">{pl.name}</div>
                <div className="plan-price">{pl.price}<small>{pl.per || ''}</small></div>
                <ul>{pl.feats.map((f) => <li key={f}>{f}</li>)}</ul>
                <a href="#waitlist" className={`btn ${pl.pop ? 'btn-p' : 'btn-s'} full`}>Get early access</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOKEN */}
      <section id="token" className="section dark">
        <div className="wrap">
          <div className="sec-head">
            <div className="over" style={{ color: '#FF7A1A' }}>MIYA token</div>
            <h2>A utility credit for the platform</h2>
            <p className="sec-sub dk">Hold MIYA token and pay for services at a discount. Prices are always quoted in USD; the token amount is calculated at payment time from an on-chain oracle. It is a payments &amp; loyalty layer — not an investment.</p>
          </div>
          <div className="tgrid">
            <div className="tcard"><div className="tnum">Solana-native</div><p>MIYA is a single SPL token on Solana — no bridge, no second issuance. Connect Phantom, Solflare or Backpack.</p></div>
            <div className="tcard"><div className="tnum">Pay from any chain</div><p>Contribute in USDT/USDC on Ethereum, BNB Chain, Tron or Polygon — or SOL directly. Just add a Solana address to receive MIYA.</p></div>
            <div className="tcard"><div className="tnum">Claim on Solana</div><p>After the presale, claim MIYA to your Solana wallet from an audited claim contract (vesting on-chain). No manual bridging.</p></div>
          </div>
          <div className="xchain">Paid on Ethereum or BNB Chain? You still receive MIYA on Solana. During the sale we record your allocation against the Solana address you provide; after 29 Sep you claim your tokens there — safely, without bridges.</div>
          <div className="disc">
            ⚠️ MIYA token is a <b>utility credit</b> for platform services. It is <b>not an investment, security, or a promise of profit</b>. Value may fluctuate. The presale is <b>not available to residents of the USA, China, or sanctioned jurisdictions</b>. Nothing here is financial advice. Token issuance and the public sale are subject to legal review, smart-contract audit and KYC/AML.
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="section">
        <div className="wrap">
          <div className="sec-head"><div className="over">Roadmap</div><h2>The road to 29 September 2026</h2></div>
          <div className="road">
            {[
              ['Now', 'Product live', '9 modules on portal.milog.org, weekly releases'],
              ['Jul–Aug', 'Go West', 'English + German + Polish, in-app payments (fiat)'],
              ['Aug–Sep', 'Token & audit', 'MIYA SPL + claim contract on Solana, independent audit, multisig'],
              ['29 Sep', 'Presale / TGE', 'Whitelisted public round · KYC · geo-restricted'],
            ].map(([w, t, d], i) => (
              <div className="rstep" key={i}>
                <div className="rnum">{i + 1}</div>
                <div className="rwhen">{w}</div>
                <b>{t}</b><span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <Waitlist walletEnabled={walletEnabled} apiBase={apiBase} wallet={wallet} setWallet={setWallet} />

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <Logo dark />
            <p className="fabout">Modular back office for small &amp; mid freight forwarders. Pay per module, in fiat or token.</p>
          </div>
          <div className="fcols">
            <div><h4>Product</h4><a href="#product">Modules</a><a href="#pricing">Pricing</a><a href="https://portal.milog.org">Log in</a></div>
            <div><h4>Presale</h4><a href="#token">Token</a><a href="#roadmap">Roadmap</a><a href="#waitlist">Whitelist</a></div>
            <div><h4>Contact</h4><a href="mailto:hello@milog.org">hello@milog.org</a></div>
          </div>
        </div>
        <div className="wrap fbottom">
          <span>© 2026 milog. The MIYA token is a utility credit, not a security or investment. Not for US/China/sanctioned persons.</span>
        </div>
      </footer>
    </div>
  );
}

function Waitlist({ walletEnabled, apiBase, wallet, setWallet }) {
  const [email, setEmail] = useState('');
  const [type, setType] = useState('product');
  const [geo, setGeo] = useState('');
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault(); setStatus('sending');
    try {
      const r = await fetch(`${apiBase}/api/presale/whitelist`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, wallet, type, geo }),
      });
      if (!r.ok) throw new Error('bad');
      setStatus('done');
    } catch { setStatus('error'); }
  };

  return (
    <section id="waitlist" className="section section-alt">
      <div className="wrap wl">
        <div className="wl-head">
          <div className="over">Whitelist</div>
          <h2>Get early access</h2>
          <p className="sec-sub">Choose the product waitlist (free early access) or the token whitelist (presale). We&apos;ll email you.</p>
        </div>
        {status === 'done' ? (
          <div className="wl-done">✓ You&apos;re on the list. We&apos;ll be in touch.</div>
        ) : (
          <form className="wl-form" onSubmit={submit}>
            <div className="seg">
              <button type="button" className={type === 'product' ? 'on' : ''} onClick={() => setType('product')}>Product early access</button>
              <button type="button" className={type === 'token' ? 'on' : ''} onClick={() => setType('token')}>Token whitelist</button>
            </div>
            <input type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            {type === 'token' && (
              <>
                {walletEnabled
                  ? <div className="wl-wallet"><WalletArea onAddress={setWallet} /><input readOnly placeholder="Connect a wallet above (optional)" value={wallet} /></div>
                  : <input placeholder="Wallet address (optional)" value={wallet} onChange={(e) => setWallet(e.target.value)} />}
                <input placeholder="Country (for eligibility)" value={geo} onChange={(e) => setGeo(e.target.value)} />
              </>
            )}
            <button className="btn btn-p full big" disabled={status === 'sending'}>{status === 'sending' ? 'Submitting…' : 'Join the whitelist'}</button>
            {status === 'error' && <div className="wl-err">Something went wrong — try again.</div>}
            {type === 'token' && <p className="wl-note">By joining you confirm you are not a US/China/sanctioned resident. Not an offer to sell securities.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
