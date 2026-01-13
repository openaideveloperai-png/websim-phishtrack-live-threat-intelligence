import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom';
import { 
  Shield, 
  Search, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  Globe, 
  Terminal,
  Zap,
  Info,
  ChevronRight,
  Filter,
  PlusCircle,
  Clock,
  Send,
  X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Components ---

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const INITIAL_THREATS = [
  {
    id: '1',
    url: 'https://secure-login-microsoft.online/auth/login.php',
    target: 'Microsoft Office 365',
    type: 'Credential Harvesting',
    discovered: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    lastVerified: new Date().toISOString(),
    status: 'active',
    risk: 'high',
    source: 'OpenPhish Feed'
  },
  {
    id: '2',
    url: 'https://paypal-security-check-v2.net/verify',
    target: 'PayPal',
    type: 'Credential Harvesting',
    discovered: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    lastVerified: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    status: 'active',
    risk: 'critical',
    source: 'Twitter Intel'
  },
  {
    id: '3',
    url: 'https://netflix-payment-update.shop/account',
    target: 'Netflix',
    type: 'Card Skimming',
    discovered: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    lastVerified: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    status: 'active',
    risk: 'medium',
    source: 'Urlscan.io'
  }
];

const BRANDS = ['Microsoft', 'PayPal', 'Netflix', 'Chase Bank', 'Apple', 'Meta', 'Amazon', 'Binance'];
const TYPES = ['Credential Harvesting', 'Card Skimming', 'Malware Delivery', 'Crypto Drainer'];

function AnalysisModal({ threat, onClose }) {
  if (!threat) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl h-[85vh] bg-[#111] border border-zinc-800 rounded-lg flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <Activity className="text-red-500 animate-pulse" size={20} />
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Analysis Sandbox: {threat.target}</h2>
              <p className="text-[10px] text-zinc-500 font-mono truncate max-w-md">{threat.url}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Preview Panel */}
          <div className="flex-1 bg-zinc-950 flex flex-col p-4">
            <div className="mb-2 flex items-center gap-2 text-[10px] text-zinc-400">
              <Shield size={12} className="text-green-500" />
              <span>Proxied Sandboxed View (Scripts Disabled)</span>
            </div>
            <div className="flex-1 bg-white rounded border border-zinc-700 overflow-hidden relative group">
              <iframe 
                src={`https://api.allorigins.win/raw?url=${encodeURIComponent(threat.url)}`}
                className="w-full h-full pointer-events-none"
                title="Sandbox Preview"
                sandbox="allow-same-origin"
              />
              <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                 <div className="bg-black/80 px-4 py-2 rounded text-xs text-white border border-white/20">
                   INTERACTION DISABLED IN DEMO SANDBOX
                 </div>
              </div>
            </div>
          </div>

          {/* Analysis Side Panel */}
          <div className="w-80 border-l border-zinc-800 bg-zinc-900/30 p-4 space-y-6 overflow-y-auto">
            <div>
              <h3 className="text-[11px] font-bold text-zinc-500 uppercase mb-3 flex items-center gap-2">
                <Terminal size={12} /> Heuristics
              </h3>
              <ul className="space-y-2">
                <li className="p-2 bg-red-500/10 border border-red-500/20 rounded text-[11px] text-red-400">
                  🚩 Suspicious Form Action: External Domain
                </li>
                <li className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-[11px] text-yellow-400">
                  ⚠️ Domain Age: 2 days (Newly Registered)
                </li>
                <li className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-[11px] text-yellow-400">
                  ⚠️ SSL Issuer: Let's Encrypt R3 (Common for Phish)
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold text-zinc-500 uppercase mb-3 flex items-center gap-2">
                <Globe size={12} /> Target Metadata
              </h3>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-2 bg-zinc-800/50 rounded">
                  <div className="text-zinc-500">ASN</div>
                  <div className="text-zinc-300">AS13335 (Cloudflare)</div>
                </div>
                <div className="p-2 bg-zinc-800/50 rounded">
                  <div className="text-zinc-500">Country</div>
                  <div className="text-zinc-300">United States</div>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-2">
                <Shield size={14} /> Report to Safe Browsing
              </button>
              <button className="w-full py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded text-xs font-bold transition-colors">
                Download Screenshot
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ stats, onAddClick }) {
  return (
    <div className="w-64 border-r border-zinc-800 bg-[#0a0a0a] flex flex-col p-4 gap-6 shrink-0">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center glow-red">
          <Shield className="text-white" size={20} strokeWidth={3} />
        </div>
        <div>
          <h1 className="text-sm font-black tracking-tighter text-white italic">PHISHTRACK</h1>
          <div className="text-[10px] text-red-500 font-bold animate-pulse">LIVE INTEL FEED</div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="text-[10px] text-zinc-500 font-bold uppercase mb-2">Global Stats</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-zinc-900 rounded border border-zinc-800">
              <span className="text-[11px] text-zinc-400">Live Threats</span>
              <span className="text-xs font-bold text-green-400">{stats.active}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-zinc-900 rounded border border-zinc-800">
              <span className="text-[11px] text-zinc-400">Scanned (24h)</span>
              <span className="text-xs font-bold text-zinc-200">2,841</span>
            </div>
          </div>
        </div>

        <button 
          onClick={onAddClick}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-100 hover:bg-white text-black rounded text-[11px] font-bold transition-all shadow-lg active:scale-95"
        >
          <PlusCircle size={14} /> SUBMIT URL
        </button>
      </div>

      <div className="mt-auto p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg">
        <div className="text-[10px] text-zinc-500 leading-tight">
          <strong>DISCLAIMER:</strong> This platform is for research and awareness only. 
          <span className="block mt-1 italic text-zinc-600">"owner takes no responsability for your actions"</span>
        </div>
      </div>
    </div>
  );
}

function ThreatRow({ threat, onAnalyze }) {
  const isFresh = new Date().getTime() - new Date(threat.discovered).getTime() < 1000 * 60 * 60;

  return (
    <tr className="group border-b border-zinc-900 hover:bg-zinc-900/40 transition-colors">
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-2 h-2 rounded-full",
            threat.status === 'active' ? "bg-green-500 animate-pulse" : "bg-zinc-700"
          )} />
          <div>
            <div className="text-xs font-bold text-zinc-100 flex items-center gap-2">
              {threat.target}
              {isFresh && <span className="text-[9px] bg-red-600 px-1 py-0.5 rounded text-white font-black uppercase tracking-tighter">New</span>}
            </div>
            <div className="text-[10px] text-zinc-500 truncate max-w-xs font-mono group-hover:text-zinc-400 transition-colors">
              {threat.url.substring(0, 45)}...
            </div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-[10px] bg-zinc-800 border border-zinc-700 text-zinc-300 px-2 py-0.5 rounded uppercase font-bold">
          {threat.type}
        </span>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-col">
          <span className="text-[10px] text-zinc-300 flex items-center gap-1">
            <Clock size={10} /> {new Date(threat.discovered).toLocaleTimeString()}
          </span>
          <span className="text-[9px] text-zinc-600">
            via {threat.source}
          </span>
        </div>
      </td>
      <td className="py-4 px-4 text-right">
        <button 
          onClick={() => onAnalyze(threat)}
          className="px-3 py-1.5 bg-red-950/30 text-red-500 hover:bg-red-500 hover:text-white border border-red-900/50 rounded text-[10px] font-bold transition-all flex items-center gap-2 ml-auto"
        >
          <Zap size={12} fill="currentColor" /> BAIT / ANALYZE
        </button>
      </td>
    </tr>
  );
}

function AddModal({ onAdd, onClose }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    // Simulate verification delay
    setTimeout(() => {
      onAdd({
        url,
        target: BRANDS[Math.floor(Math.random() * BRANDS.length)],
        type: TYPES[Math.floor(Math.random() * TYPES.length)],
        discovered: new Date().toISOString(),
        lastVerified: new Date().toISOString(),
        status: 'active',
        risk: 'high',
        source: 'User Submission'
      });
      setLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-lg p-6 shadow-2xl">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Send size={16} className="text-zinc-400" /> Submit New Threat URL
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase font-bold">Target URL</label>
            <input 
              required
              type="url"
              placeholder="https://..."
              className="w-full bg-black border border-zinc-800 rounded p-3 text-xs focus:ring-1 focus:ring-red-500 outline-none transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-[10px] text-red-400">
            System will automatically verify connectivity and form presence before indexing.
          </div>
          <div className="flex gap-2">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-2 text-zinc-500 hover:text-white transition-colors text-xs font-bold"
            >
              CANCEL
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 py-2 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 text-white rounded text-xs font-bold transition-all"
            >
              {loading ? 'VERIFYING...' : 'INITIATE SCAN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [threats, setThreats] = useState(INITIAL_THREATS);
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [search, setSearch] = useState('');
  const [scanning, setScanning] = useState(true);

  // Simulate incoming live threats
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newThreat = {
          id: Math.random().toString(36).substr(2, 9),
          url: `https://${Math.random().toString(36).substr(2, 5)}-verify-${Math.random().toString(36).substr(2, 5)}.com/login`,
          target: BRANDS[Math.floor(Math.random() * BRANDS.length)],
          type: TYPES[Math.floor(Math.random() * TYPES.length)],
          discovered: new Date().toISOString(),
          lastVerified: new Date().toISOString(),
          status: 'active',
          risk: 'high',
          source: 'Live Crawler'
        };
        setThreats(prev => [newThreat, ...prev].slice(0, 50));
      }
    }, 10000);

    // Initial "scanning" feel
    const scanTimer = setTimeout(() => setScanning(false), 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(scanTimer);
    };
  }, []);

  const filteredThreats = useMemo(() => {
    return threats.filter(t => 
      t.url.toLowerCase().includes(search.toLowerCase()) || 
      t.target.toLowerCase().includes(search.toLowerCase())
    );
  }, [threats, search]);

  return (
    <div className="h-screen w-full flex bg-[#0a0a0a] cyber-grid">
      <Sidebar 
        stats={{ active: threats.filter(t => t.status === 'active').length }} 
        onAddClick={() => setShowAddModal(true)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-14 border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-sm flex items-center px-6 justify-between gap-4">
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
            <input 
              type="text" 
              placeholder="Search targets or domains..."
              className="w-full bg-black/50 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-xs focus:border-red-500/50 outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              <span className="text-[10px] font-bold text-zinc-400">ENGINE: ONLINE</span>
            </div>
            <div className="h-4 w-[1px] bg-zinc-800" />
            <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono">
              <Globe size={12} />
              SCANNING: WORLDWIDE
            </div>
          </div>
        </header>

        {/* List Content */}
        <div className="flex-1 overflow-auto relative">
          {scanning ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]/50">
              <Activity className="text-red-600 animate-spin" size={32} />
              <span className="text-xs font-mono animate-pulse">SYNCHRONIZING THREAT FEED...</span>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-zinc-900/80 backdrop-blur shadow-sm z-10">
                <tr>
                  <th className="py-3 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800">Threat Source / URL</th>
                  <th className="py-3 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800">Classification</th>
                  <th className="py-3 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800">Timestamp</th>
                  <th className="py-3 px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredThreats.map((threat) => (
                  <ThreatRow 
                    key={threat.id} 
                    threat={threat} 
                    onAnalyze={setSelectedThreat}
                  />
                ))}
                {filteredThreats.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-20 text-center">
                      <div className="flex flex-col items-center gap-2 opacity-30">
                        <Search size={40} />
                        <span className="text-xs">NO THREATS MATCHING CRITERIA</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>

      <AnalysisModal 
        threat={selectedThreat} 
        onClose={() => setSelectedThreat(null)} 
      />
      
      {showAddModal && (
        <AddModal 
          onAdd={(t) => setThreats(prev => [t, ...prev])}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));