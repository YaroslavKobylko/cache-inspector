import { useSessionToken } from './hooks/useSessionToken';
import { useLiveMetrics } from './hooks/useLiveMetrics';
import { useCacheInspector } from './hooks/useCacheInspector';
import { useRequestLog } from './hooks/useRequestLog';
import { 
  KeyRound, Clock, Activity, Cpu, Database, Users, 
  Play, Pause, DatabaseZap, RefreshCw, Trash2,
  ListEnd, Filter, CheckCircle2, XCircle, Zap
} from 'lucide-react';
import { format } from 'date-fns';

function App() {
  const { token, createdAtFormatted, uptime, renewToken } = useSessionToken();
  const { metrics, isPaused, setIsPaused, getProgressColor } = useLiveMetrics();
  const { cacheItems, refreshCache } = useCacheInspector();
  const { logs, filter, setFilter, triggerMockRequest } = useRequestLog();

  const handleClearCache = () => {
    localStorage.clear();
    renewToken();
    setTimeout(refreshCache, 50);
  };

  return (
    <div className="min-h-screen p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-slate-100">Cache Inspector Dashboard</h1>
        
        {/* === БЛОК 1: Session Token === */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-2 mb-4 text-emerald-400">
            <KeyRound size={20} />
            <h2 className="text-xl font-semibold text-slate-100">Session Token</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-4 rounded-lg col-span-1 md:col-span-3 border border-slate-700">
              <span className="text-slate-400 text-sm block mb-1">Token Value</span>
              <code className="text-emerald-300 break-all">{token}</code>
            </div>
            
            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-center gap-3">
              <Clock className="text-blue-400" size={20} />
              <div>
                <span className="text-slate-400 text-sm block">Created At</span>
                <span className="font-mono">{createdAtFormatted}</span>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-center gap-3">
              <Activity className="text-purple-400" size={20} />
              <div>
                <span className="text-slate-400 text-sm block">Uptime</span>
                <span className="font-mono">{uptime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* === БЛОК 2: Live Metrics === */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-blue-400">
              <Activity size={20} />
              <h2 className="text-xl font-semibold text-slate-100">Live Metrics</h2>
            </div>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isPaused 
                  ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border border-yellow-500/50' 
                  : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/50'
              }`}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
              {isPaused ? 'Paused' : 'Live'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <Cpu size={18} />
                  <span>CPU Usage</span>
                </div>
                <span className="font-mono font-bold text-lg">{metrics.cpu}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`h-2.5 rounded-full transition-all duration-500 ${getProgressColor(metrics.cpu)}`} 
                  style={{ width: `${metrics.cpu}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <Database size={18} />
                  <span>Memory</span>
                </div>
                <span className="font-mono font-bold text-lg">{metrics.memory}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`h-2.5 rounded-full transition-all duration-500 ${getProgressColor(metrics.memory)}`} 
                  style={{ width: `${metrics.memory}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <Users size={18} />
                  <span>Active Sessions</span>
                </div>
                <span className="font-mono font-bold text-lg">{metrics.sessions}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5 opacity-50">
                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* === БЛОК 3: Cache Inspector === */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-2 text-purple-400">
              <DatabaseZap size={20} />
              <h2 className="text-xl font-semibold text-slate-100">Cache Inspector</h2>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={refreshCache}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors border border-slate-600"
              >
                <RefreshCw size={16} />
                <span>Refresh</span>
              </button>
              <button 
                onClick={handleClearCache}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors border border-red-500/50"
              >
                <Trash2 size={16} />
                <span>Clear Cache</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-700">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-medium border-b border-slate-700">
                <tr>
                  <th className="px-4 py-3">Key</th>
                  <th className="px-4 py-3">Value</th>
                  <th className="px-4 py-3">Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {cacheItems.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-slate-500">Cache is empty</td>
                  </tr>
                ) : (
                  cacheItems.map((item) => (
                    <tr 
                      key={item.key} 
                      className={`transition-colors ${
                        item.key === 'cache_token' 
                          ? 'bg-emerald-500/10 hover:bg-emerald-500/20'
                          : 'bg-slate-800 hover:bg-slate-700/50'
                      }`}
                    >
                      <td className={`px-4 py-3 font-mono ${item.key === 'cache_token' ? 'text-emerald-400 font-semibold' : ''}`}>
                        {item.key}
                      </td>
                      <td className="px-4 py-3 font-mono truncate max-w-xs sm:max-w-md" title={item.value}>
                        {item.value}
                      </td>
                      <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                        {item.size} bytes
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* === БЛОК 4: Request Log === */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-2 text-pink-400">
              <ListEnd size={20} />
              <h2 className="text-xl font-semibold text-slate-100">Request Log (Last 10)</h2>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={triggerMockRequest}
                className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-200 transition-colors"
                title="Send manual fetch"
              >
                <Zap size={16} />
                <span>Manual Fetch</span>
              </button>

              <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                <button
                  onClick={() => setFilter('all')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-colors ${filter === 'all' ? 'bg-slate-700 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Filter size={14} /> All
                </button>
                <button
                  onClick={() => setFilter('success')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-colors ${filter === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 hover:text-emerald-400/70'}`}
                >
                  <CheckCircle2 size={14} /> Success
                </button>
                <button
                  onClick={() => setFilter('error')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-colors ${filter === 'error' ? 'bg-red-500/20 text-red-400' : 'text-slate-400 hover:text-red-400/70'}`}
                >
                  <XCircle size={14} /> Error
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {logs.length === 0 ? (
              <div className="text-center py-8 text-slate-500 bg-slate-900/50 rounded-lg border border-slate-700 border-dashed">
                Waiting for requests...
              </div>
            ) : (
              logs.map((log) => (
                <div 
                  key={log.id} 
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    log.status === 'success' 
                      ? 'bg-emerald-500/5 border-emerald-500/20' 
                      : 'bg-red-500/5 border-red-500/20'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono px-2 py-1 rounded ${
                      log.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {log.statusCode}
                    </span>
                    <span className="font-mono text-slate-300 text-sm">{log.endpoint}</span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <span className={`font-mono ${log.latency > 800 ? 'text-yellow-400' : 'text-slate-400'}`}>
                      {log.latency}ms
                    </span>
                    <span className="text-slate-500 w-20 text-right">
                      {format(log.timestamp, 'HH:mm:ss')}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;