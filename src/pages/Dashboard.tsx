import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Zap, Plus, Play, Square, Upload, Package, Trash2, Terminal,
  Settings, LogOut, X, Clock, Cpu, HardDrive,
  Activity, ScrollText, Variable, RefreshCw, Search,
  FolderOpen, Bot, Gauge, Shield, BarChart3
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Server {
  id: string
  name: string
  status: 'running' | 'stopped' | 'error'
  pid?: number
  cpu: number
  ram: number
  uptime: string
  createdAt: string
  pythonVersion: string
  autoRestart: boolean
  envVars: Record<string, string>
  logs: string[]
}

const INITIAL_SERVERS: Server[] = [
  {
    id: 'srv-001',
    name: 'telegram-bot',
    status: 'running',
    pid: 4521,
    cpu: 2.4,
    ram: 64,
    uptime: '3d 12h',
    createdAt: '2024-12-10T08:00:00Z',
    pythonVersion: '3.11',
    autoRestart: true,
    envVars: { BOT_TOKEN: '***', API_KEY: '***', DEBUG: 'false' },
    logs: [
      '[2024-12-13 10:00:01] INFO: Bot started successfully',
      '[2024-12-13 10:00:02] INFO: Connected to Telegram API',
      '[2024-12-13 10:00:03] INFO: Webhook server running on port 8080',
      '[2024-12-13 10:05:12] INFO: Received message from user 123456789',
      '[2024-12-13 10:05:13] INFO: Processing /start command',
    ],
  },
  {
    id: 'srv-002',
    name: 'discord-mod-bot',
    status: 'stopped',
    cpu: 0,
    ram: 0,
    uptime: '-',
    createdAt: '2024-12-11T14:30:00Z',
    pythonVersion: '3.10',
    autoRestart: false,
    envVars: { DISCORD_TOKEN: '***', PREFIX: '!', MOD_ROLE: 'moderator' },
    logs: [
      '[2024-12-12 18:00:00] INFO: Server stopped by user',
      '[2024-12-12 17:45:22] WARN: High memory usage detected',
      '[2024-12-12 17:30:15] INFO: Auto-moderation enabled',
      '[2024-12-12 17:00:01] INFO: Bot connected to Discord gateway',
    ],
  },
]

export default function Dashboard() {
  const { user, isAdmin, logout } = useAuth()
  const [servers, setServers] = useState<Server[]>(INITIAL_SERVERS)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState<string | null>(null)
  const [showServerDetail, setShowServerDetail] = useState<string | null>(null)
  const [createMode, setCreateMode] = useState<'zip' | 'manual'>('zip')
  const [serverName, setServerName] = useState('')
  const [pythonVersion, setPythonVersion] = useState('3.11')
  const [searchQuery, setSearchQuery] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Simulated live stats update
  useEffect(() => {
    const interval = setInterval(() => {
      setServers(prev => prev.map(s => {
        if (s.status === 'running') {
          return { ...s, cpu: Math.max(0.1, +(s.cpu + (Math.random() - 0.5) * 2).toFixed(1)), ram: Math.max(32, Math.min(512, s.ram + Math.floor((Math.random() - 0.5) * 10))) }
        }
        return s
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleZipUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    Array.from(files).forEach((file) => {
      if (file.name.endsWith('.zip')) {
        const name = file.name.replace('.zip', '')
        const newServer: Server = {
          id: `srv-${Date.now()}`,
          name,
          status: 'stopped',
          cpu: 0, ram: 0, uptime: '-',
          createdAt: new Date().toISOString(),
          pythonVersion: '3.11', autoRestart: true,
          envVars: {}, logs: [`[${new Date().toISOString().replace('T', ' ').slice(0, 19)}] INFO: Server created from ${file.name}`],
        }
        setServers(prev => [...prev, newServer])
      }
    })
    setShowCreateDialog(false)
  }

  const handleCreateManual = (e: React.FormEvent) => {
    e.preventDefault()
    if (!serverName.trim()) return
    const newServer: Server = {
      id: `srv-${Date.now()}`,
      name: serverName,
      status: 'stopped',
      cpu: 0, ram: 0, uptime: '-',
      createdAt: new Date().toISOString(),
      pythonVersion,
      autoRestart: true,
      envVars: {},
      logs: [`[${new Date().toISOString().replace('T', ' ').slice(0, 19)}] INFO: Server "${serverName}" created manually`],
    }
    setServers(prev => [...prev, newServer])
    setServerName('')
    setShowCreateDialog(false)
  }

  const toggleServer = (id: string) => {
    setServers(prev => prev.map(s => {
      if (s.id !== id) return s
      const now = new Date().toISOString().replace('T', ' ').slice(0, 19)
      if (s.status === 'stopped' || s.status === 'error') {
        return { ...s, status: 'running', pid: Math.floor(Math.random() * 9000) + 1000, cpu: 1.2, ram: 48, uptime: '0m', logs: [...s.logs, `[${now}] INFO: Server started`, `[${now}] INFO: Python ${s.pythonVersion} environment loaded`] }
      }
      return { ...s, status: 'stopped', pid: undefined, cpu: 0, ram: 0, uptime: '-', logs: [...s.logs, `[${now}] INFO: Server stopped`] }
    }))
  }

  const deleteServer = (id: string) => {
    setServers(prev => prev.filter(s => s.id !== id))
    setShowDeleteDialog(null)
  }

  const startAll = () => {
    setServers(prev => prev.map(s => s.status === 'stopped' || s.status === 'error' ? { ...s, status: 'running', pid: Math.floor(Math.random() * 9000) + 1000, cpu: 1.2, ram: 48, uptime: '0m' } : s))
  }
  const stopAll = () => {
    setServers(prev => prev.map(s => s.status === 'running' ? { ...s, status: 'stopped', pid: undefined, cpu: 0, ram: 0, uptime: '-' } : s))
  }
  const restartAll = () => { stopAll(); setTimeout(startAll, 500) }

  const runningCount = servers.filter(s => s.status === 'running').length
  const totalRam = servers.reduce((acc, s) => acc + s.ram, 0)
  const totalCpu = servers.reduce((acc, s) => acc + s.cpu, 0)

  const filteredServers = servers.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
  const detailServer = servers.find(s => s.id === showServerDetail)

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-[#0a0a0a] sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight">NE HOST</span>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link to="/admin" className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 text-xs font-medium rounded-lg transition-colors">
              <Shield className="w-3.5 h-3.5" />
              Admin
            </Link>
          )}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-[10px] font-bold">
              {user?.firstName?.[0]?.toUpperCase() || 'U'}
            </div>
            <span className="text-xs text-gray-300 hidden sm:block">{user?.firstName} {user?.lastName}</span>
          </div>
          <button onClick={logout} className="p-1.5 text-gray-500 hover:text-red-400 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-56 border-r border-white/5 bg-[#0a0a0a] min-h-screen flex-col py-4 sticky top-12">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-blue-400 bg-blue-500/10 border-r-2 border-blue-500 text-sm font-medium">
            <Gauge className="w-4 h-4" />
            Dashboard
          </Link>
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-gray-400 hover:text-white hover:bg-white/5 text-sm transition-colors">
            <Bot className="w-4 h-4" />
            My Bots
          </Link>
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-gray-400 hover:text-white hover:bg-white/5 text-sm transition-colors">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Link>
          <div className="mt-auto px-4 py-4 border-t border-white/5">
            <div className="bg-white/[0.02] rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Plan</p>
              <p className="text-sm font-bold text-white">Free Tier</p>
              <p className="text-xs text-gray-500 mt-1">{runningCount}/5 bots running</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-8 max-w-6xl">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Bots', value: servers.length, icon: Bot, color: 'blue' },
              { label: 'Running', value: runningCount, icon: Activity, color: 'green' },
              { label: 'CPU Usage', value: `${totalCpu.toFixed(1)}%`, icon: Cpu, color: 'purple' },
              { label: 'RAM Usage', value: `${totalRam} MB`, icon: HardDrive, color: 'orange' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
                  <RefreshCw className="w-3.5 h-3.5 text-gray-600" />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2">
              <button onClick={startAll} className="flex items-center gap-1.5 px-4 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 text-sm rounded-lg transition-colors">
                <Play className="w-3.5 h-3.5" />
                Start All
              </button>
              <button onClick={stopAll} className="flex items-center gap-1.5 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm rounded-lg transition-colors">
                <Square className="w-3.5 h-3.5" />
                Stop All
              </button>
              <button onClick={restartAll} className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm rounded-lg transition-colors border border-white/10">
                <RefreshCw className="w-3.5 h-3.5" />
                Restart All
              </button>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  type="text"
                  placeholder="Search bots..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 w-48"
                />
              </div>
              <button onClick={() => setShowCreateDialog(true)} className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
                Create
              </button>
            </div>
          </div>

          {/* Servers List */}
          {filteredServers.length === 0 ? (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">No servers found</p>
              <p className="text-gray-600 text-sm mb-6">Upload a ZIP file or create a server manually</p>
              <button onClick={() => setShowCreateDialog(true)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-lg transition-colors">
                Create Server
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredServers.map(server => (
                <div key={server.id} className="group bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl p-5 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${server.status === 'running' ? 'bg-green-500 shadow-lg shadow-green-500/30' : server.status === 'error' ? 'bg-red-500' : 'bg-gray-600'}`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm">{server.name}</h4>
                          <span className="text-[10px] bg-white/5 text-gray-500 px-2 py-0.5 rounded-full">Python {server.pythonVersion}</span>
                          {server.autoRestart && <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full">Auto-restart</span>}
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> {server.cpu}% CPU</span>
                          <span className="flex items-center gap-1"><HardDrive className="w-3 h-3" /> {server.ram}MB RAM</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {server.uptime}</span>
                          {server.pid && <span>PID: {server.pid}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => toggleServer(server.id)} className={`p-2 rounded-lg transition-colors ${server.status === 'running' ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'bg-green-500/10 text-green-400 hover:bg-green-500/20'}`}>
                        {server.status === 'running' ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button onClick={() => setShowServerDetail(server.id)} className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
                        <Terminal className="w-4 h-4" />
                      </button>
                      <button onClick={() => setShowDeleteDialog(server.id)} className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Server Detail Modal */}
      {detailServer && (
        <Dialog open={!!showServerDetail} onOpenChange={() => setShowServerDetail(null)}>
          <DialogContent className="bg-[#141414] border-white/10 text-white max-w-3xl max-h-[80vh] overflow-hidden">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${detailServer.status === 'running' ? 'bg-green-500' : 'bg-gray-600'}`} />
                <DialogTitle className="text-xl font-bold">{detailServer.name}</DialogTitle>
                <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-full">Python {detailServer.pythonVersion}</span>
              </div>
              <DialogDescription className="text-gray-500">
                PID: {detailServer.pid || 'N/A'} | Created: {new Date(detailServer.createdAt).toLocaleDateString()}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="logs" className="mt-4">
              <TabsList className="bg-white/5 border border-white/10">
                <TabsTrigger value="logs" className="data-[state=active]:bg-blue-600"><ScrollText className="w-3.5 h-3.5 mr-1.5" />Logs</TabsTrigger>
                <TabsTrigger value="env" className="data-[state=active]:bg-blue-600"><Variable className="w-3.5 h-3.5 mr-1.5" />Env Vars</TabsTrigger>
                <TabsTrigger value="settings" className="data-[state=active]:bg-blue-600"><Settings className="w-3.5 h-3.5 mr-1.5" />Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="logs" className="mt-4">
                <div className="bg-black/50 rounded-xl p-4 font-mono text-xs h-64 overflow-y-auto space-y-1 border border-white/5">
                  {detailServer.logs.map((log, i) => (
                    <p key={i} className={`${log.includes('ERROR') ? 'text-red-400' : log.includes('WARN') ? 'text-yellow-400' : 'text-green-400'}`}>{log}</p>
                  ))}
                  <p className="text-gray-600 animate-pulse">_</p>
                </div>
              </TabsContent>

              <TabsContent value="env" className="mt-4">
                <div className="space-y-3">
                  {Object.entries(detailServer.envVars).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                      <span className="text-sm font-mono text-blue-400">{key}</span>
                      <span className="text-sm font-mono text-gray-400">{value}</span>
                    </div>
                  ))}
                  <button className="w-full py-2 border border-dashed border-white/10 rounded-lg text-gray-500 hover:text-blue-400 hover:border-blue-500/30 transition-colors text-sm">
                    + Add Environment Variable
                  </button>
                </div>
              </TabsContent>

              <TabsContent value="settings" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                    <div>
                      <p className="text-sm font-medium">Auto Restart</p>
                      <p className="text-xs text-gray-500">Automatically restart bot on crash</p>
                    </div>
                    <button
                      onClick={() => setServers(prev => prev.map(s => s.id === detailServer.id ? { ...s, autoRestart: !s.autoRestart } : s))}
                      className={`w-12 h-6 rounded-full transition-colors ${detailServer.autoRestart ? 'bg-blue-600' : 'bg-gray-700'} relative`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${detailServer.autoRestart ? 'left-6.5 translate-x-0' : 'left-0.5'}`} style={{ left: detailServer.autoRestart ? '26px' : '2px' }} />
                    </button>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-sm font-medium mb-2">Python Version</p>
                    <select
                      value={detailServer.pythonVersion}
                      onChange={e => setServers(prev => prev.map(s => s.id === detailServer.id ? { ...s, pythonVersion: e.target.value } : s))}
                      className="bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white"
                    >
                      <option value="3.9">Python 3.9</option>
                      <option value="3.10">Python 3.10</option>
                      <option value="3.11">Python 3.11</option>
                      <option value="3.12">Python 3.12</option>
                    </select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}

      {/* Create Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Create Server</h3>
              <button onClick={() => setShowCreateDialog(false)} className="p-1 rounded-lg hover:bg-white/5 transition-colors"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="flex gap-2 mb-6">
              <button onClick={() => setCreateMode('zip')} className={`flex-1 py-2 text-sm rounded-lg transition-colors ${createMode === 'zip' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}>From ZIP</button>
              <button onClick={() => setCreateMode('manual')} className={`flex-1 py-2 text-sm rounded-lg transition-colors ${createMode === 'manual' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}>Manual</button>
            </div>
            {createMode === 'zip' ? (
              <div className="text-center py-6">
                <FolderOpen className="w-14 h-14 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-sm mb-1">Upload your Python bot as a ZIP file</p>
                <p className="text-gray-600 text-xs mb-4">Include requirements.txt for auto dependency install</p>
                <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors mx-auto">
                  <Upload className="w-4 h-4" />
                  Select ZIP File
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateManual} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Server Name</label>
                  <input type="text" placeholder="my-telegram-bot" value={serverName} onChange={e => setServerName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Python Version</label>
                  <select value={pythonVersion} onChange={e => setPythonVersion(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white">
                    <option value="3.9">Python 3.9</option>
                    <option value="3.10">Python 3.10</option>
                    <option value="3.11">Python 3.11</option>
                    <option value="3.12">Python 3.12</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-lg transition-colors">Create Server</button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 w-full max-w-sm">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                <Trash2 className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">Delete Server?</h3>
              <p className="text-gray-400 text-sm mb-6">This action cannot be undone. All data will be permanently removed.</p>
              <div className="flex gap-3 w-full">
                <button onClick={() => setShowDeleteDialog(null)} className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors text-sm">Cancel</button>
                <button onClick={() => deleteServer(showDeleteDialog)} className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors text-sm">Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <input ref={fileInputRef} type="file" accept=".zip" multiple onChange={handleZipUpload} className="hidden" />
    </div>
  )
}
