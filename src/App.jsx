import { useMemo, useState } from "react";

/*****************
 * Minimal UI Kit *
 *****************/
const Badge = ({ children, color = "gray", className = "" }) => (
  <span
    className={
      "inline-flex items-center px-2.5 py-0.5 text-xs rounded border select-none " +
      (color === "green"
        ? "border-green-600 text-green-700 bg-green-50"
        : color === "purple"
        ? "border-purple-600 text-purple-700 bg-purple-50"
        : color === "amber"
        ? "border-amber-600 text-amber-700 bg-amber-50"
        : color === "red"
        ? "border-red-600 text-red-700 bg-red-50"
        : "border-gray-300 text-gray-700 bg-white") +
      (className ? " " + className : "")
    }
  >
    {children}
  </span>
);

const Button = ({ children, onClick, variant = "default", disabled, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={
      "inline-flex justify-center items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-purple-300 " +
      (variant === "black"
        ? "bg-black text-white hover:bg-gray-900 disabled:opacity-50"
        : variant === "outline"
        ? "border border-gray-300 hover:bg-gray-50 text-gray-800 disabled:opacity-50"
        : "bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50") +
      (className ? " " + className : "")
    }
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }) => (
  <div className={"bg-white rounded-2xl shadow-sm border border-gray-100 " + className}>{children}</div>
);
const CardBody = ({ children, className = "p-12" }) => <div className={className}>{children}</div>;

const Modal = ({ open, onClose, title, children, actionLabel = "OK", onAction }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white w-[92vw] max-w-md rounded-2xl shadow-xl border border-gray-100">
        <div className="p-5 border-b">
          <h3 className="font-semibold">{title}</h3>
        </div>
        <div className="p-5 text-sm text-gray-700">{children}</div>
        <div className="p-5 pt-0 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="black" onClick={() => { onAction?.(); onClose(); }}>{actionLabel}</Button>
        </div>
      </div>
    </div>
  );
};

/************************
 * Brand + Token Icons   *
 ************************/
const BrandLogo = () => (
  // Segmented red/black/gray ring — inline to avoid missing asset in deploy
  <svg viewBox="0 0 100 100" className="w-9 h-9" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="r"><circle cx="50" cy="50" r="48"/></clipPath>
    </defs>
    <g clipPath="url(#r)">
      <path d="M50 0 A50 50 0 0 1 94 29 L79 40 A32 32 0 0 0 50 18Z" fill="#e53935"/>
      <path d="M100 50 A50 50 0 0 1 71 94 L60 79 A32 32 0 0 0 82 50Z" fill="#e53935"/>
      <path d="M50 100 A50 50 0 0 1 6 71 L21 60 A32 32 0 0 0 50 82Z" fill="#1f2937"/>
      <path d="M0 50 A50 50 0 0 1 29 6 L40 21 A32 32 0 0 0 18 50Z" fill="#1f2937"/>
      <path d="M92 22 A10 10 0 0 1 100 30 L89 35 A5 5 0 0 0 86 29Z" fill="#9ca3af"/>
    </g>
  </svg>
);

const TokenIcon = ({ sym, className = "w-7 h-7" }) => {
  if (sym === "ETH") {
    return (
      <svg viewBox="0 0 256 417" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#343434" d="M127.9 0l-1.4 5.4v277.4l1.4 1.4 127.9-75.4z"/>
        <path fill="#8C8C8C" d="M127.9 0L0 208.8l127.9 75.4V154.1z"/>
        <path fill="#3C3C3B" d="M127.9 315.4l-.8 1v100.1l.8 2.5 128-180.1z"/>
        <path fill="#8C8C8C" d="M127.9 419v-103.6L0 238.9z"/>
      </svg>
    );
  }
  if (sym === "BTC") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#f7931a"/>
        <path fill="#fff" d="M57 25h6v6h4v6h-3c3 3 3 8 0 11 6 2 6 12-1 15 2 1 3 3 3 6h-6c0-2-1-4-3-5h-4v5h-6v-5h-5v5h-6v-5h-6v-6h5V37h-5v-6h6v-6h6v6h5v-6h6v6h4c2 1 3 3 3 5s-1 4-3 5h-4v-10h4c2 0 3-1 3-3s-1-3-3-3h-4v-5z"/>
      </svg>
    );
  }
  if (sym === "MATIC") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#8247e5"/>
        <path fill="#fff" d="M30 59l20 12 20-12V41L50 29 30 41z" opacity=".9"/>
      </svg>
    );
  }
  if (sym === "ATOM") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#111827"/>
        <circle cx="50" cy="50" r="6" fill="#b9c0ff"/>
        <ellipse cx="50" cy="50" rx="34" ry="14" fill="none" stroke="#b9c0ff" strokeWidth="2"/>
        <ellipse cx="50" cy="50" rx="14" ry="34" fill="none" stroke="#b9c0ff" strokeWidth="2" transform="rotate(35 50 50)"/>
        <ellipse cx="50" cy="50" rx="14" ry="34" fill="none" stroke="#b9c0ff" strokeWidth="2" transform="rotate(-35 50 50)"/>
      </svg>
    );
  }
  if (sym === "SOL") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#0b0b0b"/>
        <rect x="22" y="30" width="56" height="10" rx="4" fill="#14f195"/>
        <rect x="22" y="45" width="56" height="10" rx="4" fill="#00ffa3"/>
        <rect x="22" y="60" width="56" height="10" rx="4" fill="#dc1fff"/>
      </svg>
    );
  }
  return <div className={"rounded-full bg-gray-200 " + className} />;
};

/*****************
 * Demo Data     *
 *****************/
const TOKENS = [
  { sym: "ETH", name: "Ethereum", amount: 3.21 },
  { sym: "BTC", name: "Bitcoin", amount: 0.56 },
  { sym: "MATIC", name: "Polygon", amount: 1240 },
  { sym: "ATOM", name: "Cosmos", amount: 85 },
  { sym: "SOL", name: "Solana", amount: 142 },
];
const RATES = { ETH: { BTC: 0.8512 }, BTC: { ETH: 1 / 0.8512 } };

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [privateMode, setPrivateMode] = useState(false);

  const [modal, setModal] = useState({ open: false, title: "", body: "", action: () => {} });
  const openModal = (title, body, action) => setModal({ open: true, title, body, action: action || (()=>{}) });
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  // Swap state
  const [fromAsset, setFromAsset] = useState("ETH");
  const [toAsset, setToAsset] = useState("BTC");
  const [fromAmt, setFromAmt] = useState(1);
  const toAmt = useMemo(() => {
    const rate = RATES[fromAsset]?.[toAsset] || 0;
    return (Number(fromAmt || 0) * rate).toFixed(4);
  }, [fromAsset, toAsset, fromAmt]);

  const fmt = (n) => (privateMode ? "****" : typeof n === "number" ? new Intl.NumberFormat().format(n) : n);
  const nav = (page) => setTab(page);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b bg-white sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <div>
            <h1 className="font-semibold leading-tight">Anoma IntentBridge</h1>
            <p className="text-xs text-gray-500">Privacy-Preserving DeFi Hub</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Private toggle with diagonal mark */}
          <button
            onClick={() => setPrivateMode((v) => !v)}
            className={
              "relative inline-flex items-center gap-2 px-2.5 py-1 text-xs rounded border transition " +
              (privateMode
                ? "border-gray-700 text-gray-800 bg-gray-100"
                : "border-gray-300 text-gray-700 bg-white hover:bg-gray-50")
            }
            title="Toggle private amounts"
          >
            {privateMode && (
              <svg className="absolute inset-0 w-full h-full opacity-30" aria-hidden>
                <line x1="0" y1="100%" x2="100%" y2="0" stroke="currentColor" strokeWidth="6" />
              </svg>
            )}
            Private
          </button>
          <Badge color="green">● Connected</Badge>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-5 gap-3 py-3">
            {[
              ["dashboard", "Dashboard"],
              ["swap", "Intent Swap"],
              ["launchpad", "Launchpad"],
              ["lending", "Lending"],
              ["multi", "Multi-Party"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => nav(key)}
                className={
                  "rounded-xl h-10 text-sm border transition px-4 " +
                  (tab === key
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-gray-50 hover:bg-white border-gray-200")
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard */}
      {tab === "dashboard" && (
        <main className="max-w-6xl mx-auto p-6 space-y-8">
          <Card>
            <CardBody>
              <div className="bg-gradient-to-tr from-purple-700 via-purple-800 to-purple-900 text-white p-12 rounded-2xl">
                <h2 className="text-3xl font-bold mb-3">Privacy-First Cross-Chain DeFi</h2>
                <p className="text-sm opacity-90 max-w-3xl">
                  Express your intent, we handle the complexity. Swap, lend, and launch across chains with complete privacy.
                </p>
                <div className="flex flex-wrap gap-3 mt-6 text-xs">
                  <Badge color="purple">Zero-Knowledge Proofs</Badge>
                  <Badge color="purple">Multi-Chain</Badge>
                  <Badge color="purple">Intent-Based</Badge>
                </div>
              </div>
            </CardBody>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-2">
              <CardBody>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-medium text-lg">Portfolio Overview</h3>
                  <Badge>$13,391</Badge>
                </div>
                <ul className="space-y-5">
                  {TOKENS.map((t) => (
                    <li key={t.sym} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <TokenIcon sym={t.sym} />
                        <div>
                          <p className="text-sm font-medium">{t.sym}</p>
                          <p className="text-xs text-gray-500">{t.name}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold">{fmt(t.amount)}</span>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-4">
                <h3 className="font-medium text-lg">Quick Actions</h3>
                <Button variant="outline" onClick={() => nav("swap")}>Intent Swap →</Button>
                <Button variant="outline" onClick={() => nav("launchpad")}>Explore Launches →</Button>
                <Button variant="outline" onClick={() => nav("lending")}>Lend & Borrow →</Button>
              </CardBody>
            </Card>
          </div>
        </main>
      )}

      {/* Swap */}
      {tab === "swap" && (
        <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardBody className="space-y-6">
              <h3 className="font-medium text-lg">Express Your Intent</h3>
              <p className="text-xs text-gray-500 -mt-3">Simply tell us what you want to swap. We'll find the best route with privacy guarantees.</p>
              <div>
                <label className="text-xs">From</label>
                <div className="mt-1 grid grid-cols-[1fr_auto] gap-2">
                  <input type="number" step="0.0001" value={fromAmt} onChange={(e)=>setFromAmt(e.target.value)} className="h-11 px-3 rounded-xl border border-gray-300"/>
                  <select value={fromAsset} onChange={(e)=>setFromAsset(e.target.value)} className="h-11 px-3 rounded-xl border border-gray-300">
                    <option>ETH</option>
                    <option>BTC</option>
                  </select>
                </div>
              </div>
              <div className="text-center text-xl">⇅</div>
              <div>
                <label className="text-xs">To</label>
                <div className="mt-1 grid grid-cols-[1fr_auto] gap-2">
                  <input disabled value={toAmt} className="h-11 px-3 rounded-xl border border-gray-300 bg-gray-50"/>
                  <select value={toAsset} onChange={(e)=>setToAsset(e.target.value)} className="h-11 px-3 rounded-xl border border-gray-300">
                    <option>BTC</option>
                    <option>ETH</option>
                  </select>
                </div>
              </div>
              <div className="text-xs text-gray-500 space-y-1">
                <Badge color="green">Maximum</Badge> Privacy Level<br/>
                Route Optimization: Auto-Selected<br/>
                Estimated Time: ~2–5 minutes
              </div>
              <Button variant="black" onClick={() => openModal("Execute Intent Swap", `Swap ${fromAmt} ${fromAsset} → ${toAmt} ${toAsset} with maximum privacy.`, ()=>{})}>⚡ Execute Intent Swap</Button>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="rounded-xl overflow-hidden mb-6 bg-gray-100 h-40 flex items-center justify-center text-gray-500">Zero-Knowledge Swaps</div>
              <ul className="space-y-2 text-sm">
                {["Transaction amounts hidden","Cross-chain routing obfuscated","Identity completely private","Atomic execution guaranteed"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><span className="text-purple-600">✔</span>{t}</li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </main>
      )}

      {/* Launchpad */}
      {tab === "launchpad" && (
        <main className="max-w-6xl mx-auto p-6 space-y-8">
          <h2 className="text-2xl font-bold text-center">Privacy-Preserving Launchpad</h2>
          <p className="text-center text-gray-500 text-sm -mt-3">Participate in token launches anonymously across multiple chains</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {name:'PrivateSwap Protocol', progress:42, raised:2100000, target:5000000, people:1247, time:'5d 12h', feature:'Complete anonymity'},
              {name:'ChainBridge Network', progress:42.5, raised:850000, target:2000000, people:542, time:'12d 8h', feature:'Encrypted participation'},
              {name:'Intent Layer', progress:80, raised:3200000, target:4000000, people:2156, time:'2d 15h', feature:'Shielded transactions'},
            ].map((p)=> (
              <Card key={p.name}>
                <CardBody className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{p.name}</h3>
                    <Badge color="purple">Private</Badge>
                  </div>
                  <div className="text-sm">Progress</div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-gray-900" style={{width: `${p.progress}%`}}/></div>
                  <div className="text-sm">{fmt(`$${(p.raised/1e6).toFixed(1)}M`)} / {fmt(`$${(p.target/1e6).toFixed(0)}M`)}</div>
                  <div className="grid grid-cols-2 text-xs text-gray-600">
                    <div>Participants<br/>{fmt(p.people)}</div>
                    <div>Time Left<br/>{p.time}</div>
                  </div>
                  <div className="text-xs text-gray-500">Privacy Feature<br/><span className="font-medium text-gray-800">{p.feature}</span></div>
                  <Button variant="black" onClick={() => openModal('Participate Privately', `You will join ${p.name} with shielded identity.`, ()=>{})}>Participate Privately</Button>
                </CardBody>
              </Card>
            ))}
          </div>
        </main>
      )}

      {/* Lending */}
      {tab === "lending" && (
        <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardBody className="space-y-6">
              <h3 className="font-medium text-lg">Express Lending Intent</h3>
              <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl w-56">
                <button className="h-8 rounded-lg bg-white text-sm font-medium">Lend</button>
                <button className="h-8 rounded-lg text-sm text-gray-500" disabled>Borrow</button>
              </div>
              <div>
                <label className="text-xs">Asset</label>
                <select className="mt-1 h-11 px-3 w-full rounded-xl border border-gray-300">
                  <option>ETH - 4.2% APY</option>
                  <option>BTC - 3.8% APY</option>
                  <option>MATIC - 8.5% APY</option>
                  <option>ATOM - 12.1% APY</option>
                </select>
              </div>
              <div>
                <label className="text-xs">Amount</label>
                <input type="number" step="0.0001" defaultValue={0} className="mt-1 h-11 px-3 w-full rounded-xl border border-gray-300"/>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Estimated APY<br/><span className="text-green-600 font-medium">4.2%</span></div>
                <div>Privacy Level<br/><Badge color="green">Shielded</Badge></div>
              </div>
              <Button variant="black" onClick={() => openModal('Execute Lending Intent', 'Your lending request is ready to be submitted privately.', ()=>{})}>+ Execute Lending Intent</Button>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-3">
              <h3 className="font-medium text-lg">Lending Pools</h3>
              {[
                {sym:'ETH', apy:'4.2%', supplied:'$125M', risk:'Low Risk', color:'green'},
                {sym:'BTC', apy:'3.8%', supplied:'$89M', risk:'Low Risk', color:'green'},
                {sym:'MATIC', apy:'8.5%', supplied:'$12M', risk:'Medium Risk', color:'amber'},
                {sym:'ATOM', apy:'12.1%', supplied:'$5.2M', risk:'Medium Risk', color:'amber'},
              ].map((l)=> (
                <div key={l.sym} className="flex justify-between items-center border p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <TokenIcon sym={l.sym} />
                    <div>
                      <div className="font-medium">{l.sym} <span className="text-gray-400 font-normal">• {l.sym==='ETH'?'Ethereum':l.sym==='BTC'?'Bitcoin':l.sym==='MATIC'?'Polygon':'Cosmos'}</span></div>
                      <div className="text-xs text-gray-500">APY <span className="text-green-600">{l.apy}</span></div>
                      <div className="text-xs text-gray-500">Total Supplied <span className="text-gray-800">{fmt(l.supplied)}</span></div>
                    </div>
                  </div>
                  <Badge color={l.color}>{l.risk}</Badge>
                </div>
              ))}
            </CardBody>
          </Card>
        </main>
      )}

      {/* Multi-Party */}
      {tab === "multi" && (
        <main className="max-w-6xl mx_auto p-6 space-y-8">
          <h2 className="text-2xl font-bold text-center">Multi-Party DeFi</h2>
          <p className="text-center text-gray-500 text-sm -mt-3">Coordinate complex financial operations with multiple participants</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardBody className="space-y-4">
                <h3 className="font-medium text-lg">Group Investment Pools</h3>
                <div className="rounded-2xl overflow-hidden h-28 bg-gradient-to-br from-amber-200 to-orange-200 grid place-items-center text-sm font-medium text-gray-700">Multi-Party Coordination</div>
                <div className="grid gap-3">
                  {[
                    {name:'DeFi Blue Chip Pool', meta:'12 participants • $2.4M pool', cta:'Join'},
                    {name:'Yield Farming Collective', meta:'28 participants • $850K pool', cta:'Join'},
                  ].map((g) => (
                    <div key={g.name} className="flex items-center justify-between border p-4 rounded-2xl">
                      <div>
                        <div className="font-medium">{g.name}</div>
                        <div className="text-xs text-gray-500">{g.meta}</div>
                      </div>
                      <Button variant="outline" className="w-auto" onClick={()=>openModal('Joined', `You joined ${g.name}.`, ()=>{})}>{g.cta}</Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full">+ Create New Pool</Button>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-4">
                <h3 className="font-medium text-lg">Multi-Party Trades</h3>
                <div className="rounded-2xl border-2 border-dashed h-28 grid place-items-center text-sm text-gray-500">Advanced Feature<br/>Multi-party computation protocols in development</div>
                <ul className="text-sm space-y-1">
                  <li className="flex items-center gap-2"><span className="text-green-600">✔</span>Threshold signatures</li>
                  <li className="flex items-center gap-2"><span className="text-green-600">✔</span>Privacy-preserving coordination</li>
                  <li className="flex items-center gap-2"><span className="text-green-600">✔</span>Atomic execution</li>
                </ul>
                <Button variant="black" className="w-full" disabled>Coming Soon</Button>
              </CardBody>
            </Card>
          </div>
        </main>
      )}

      <Modal open={modal.open} onClose={closeModal} title={modal.title} actionLabel="Confirm" onAction={modal.action}>
        {modal.body}
      </Modal>
    </div>
  );
}
