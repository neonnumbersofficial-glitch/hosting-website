import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Zap, LogOut, Users, Server, Activity, Cpu, HardDrive,
  Globe, ArrowLeft, Search, Trash2, TrendingUp,
  Clock, Bot, AlertTriangle, CheckCircle
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

const SYSTEM_STATS = {
  totalUsers: 1842,
  activeBots: 2403,
  runningInstances: 1876,
  totalServers: 12,
  cpuUsage: 42.3,
  ramUsage: 68.7,
  diskUsage: 54.2,
  networkIn: '2.4 GB/s',
  networkOut: '1.8 GB/s',
  uptime: '45d 12h 33m',
}

const ACTIVITY_LOGS = [
  { time: '10:42:15', user: 'johndoe', action: 'Started bot', target: 'telegram-bot', type: 'success' },
  { time: '10:38:22', user: 'janesmith', action: 'Deployed ZIP', target: 'discord-bot.zip', type: 'success' },
  { time: '10:35:01', user: 'alexj', action: 'Stopped bot', target: 'web-scraper', type: 'warning' },
  { time: '10:30:45', user: 'admin', action: 'System restart', target: 'node-03', type: 'warning' },
  { time: '10:28:12', user: 'mike92', action: 'Created server', target: 'price-tracker', type: 'success' },
  { time: '10:25:33', user: 'sarah_k', action: 'Updated env vars', target: 'moderator-bot', type: 'success' },
  { time: '10:20:18', user: 'johndoe', action: 'Deleted server', target: 'test-bot', type: 'error' },
  { time: '10:15:44', user: 'admin', action: 'User banned', target: 'spammer_99', type: 'error' },
]

const NODE_STATUS = [
  { name: 'Node-01', location: 'US-East', cpu: 38, ram: 62, status: 'online', bots: 245 },
  { name: 'Node-02', location: 'US-West', cpu: 45, ram: 71, status: 'online', bots: 198 },
  { name: 'Node-03', location: 'EU-Central', cpu: 52, ram: 58, status: 'warning', bots: 312 },
  { name: 'Node-04', location: 'Asia-East', cpu: 29, ram: 44, status: 'online', bots: 156 },
  { name: 'Node-05', location: 'EU-West', cpu: 0, ram: 0, status: 'offline', bots: 0 },
]

export default function Admin() {
  const { logout, users: allUsers } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'nodes' | 'logs'>('overview')

  const filteredUsers = allUsers.filter(u =>
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.firstName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-[#0a0a0a] sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight">NE HOST</span>
          <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-bold">ADMIN</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-xs rounded-lg transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Dashboard
          </Link>
          <button onClick={logout} className="p-1.5 text-gray-500 hover:text-red-400 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <div className="flex">
        {/* Admin Sidebar */}
        <aside className="hidden lg:flex w-56 border-r border-white/5 bg-[#0a0a0a] min-h-screen flex-col py-4 sticky top-12">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'nodes', label: 'Nodes', icon: Server },
            { id: 'logs', label: 'Activity Logs', icon: Clock },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${activeTab === tab.id ? 'text-blue-400 bg-blue-500/10 border-r-2 border-blue-500 font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-8 max-w-6xl">
          {/* Mobile Tabs */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto">
            {['overview', 'users', 'nodes', 'logs'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-lg text-sm capitalize whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <h1 className="text-2xl font-bold mb-2">System Overview</h1>
              <p className="text-gray-500 text-sm mb-6">Real-time system performance and metrics</p>

              {/* Main Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Users', value: SYSTEM_STATS.totalUsers.toLocaleString(), icon: Users, change: '+12%', color: 'blue' },
                  { label: 'Active Bots', value: SYSTEM_STATS.activeBots.toLocaleString(), icon: Bot, change: '+5%', color: 'green' },
                  { label: 'System CPU', value: `${SYSTEM_STATS.cpuUsage}%`, icon: Cpu, change: 'Normal', color: 'purple' },
                  { label: 'System RAM', value: `${SYSTEM_STATS.ramUsage}%`, icon: HardDrive, change: 'Normal', color: 'orange' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
                      <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">{stat.change}</span>
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* System Health */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-blue-500" /> Network</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Inbound</span>
                      <span className="text-sm font-mono font-bold">{SYSTEM_STATS.networkIn}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }} /></div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Outbound</span>
                      <span className="text-sm font-mono font-bold">{SYSTEM_STATS.networkOut}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2"><div className="bg-cyan-500 h-2 rounded-full" style={{ width: '45%' }} /></div>
                  </div>
                </div>
                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-green-500" /> Resource Usage</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1"><span className="text-sm text-gray-400">CPU</span><span className="text-sm">{SYSTEM_STATS.cpuUsage}%</span></div>
                      <div className="w-full bg-white/5 rounded-full h-2"><div className="bg-purple-500 h-2 rounded-full" style={{ width: `${SYSTEM_STATS.cpuUsage}%` }} /></div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1"><span className="text-sm text-gray-400">RAM</span><span className="text-sm">{SYSTEM_STATS.ramUsage}%</span></div>
                      <div className="w-full bg-white/5 rounded-full h-2"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${SYSTEM_STATS.ramUsage}%` }} /></div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1"><span className="text-sm text-gray-400">Disk</span><span className="text-sm">{SYSTEM_STATS.diskUsage}%</span></div>
                      <div className="w-full bg-white/5 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${SYSTEM_STATS.diskUsage}%` }} /></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Uptime */}
              <div className="mt-6 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 border border-blue-500/10 rounded-2xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">System Uptime</p>
                    <p className="text-2xl font-bold font-mono">{SYSTEM_STATS.uptime}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-400">All systems operational</p>
                  <p className="text-xs text-gray-500">Last incident: 45 days ago</p>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold">Users</h1>
                  <p className="text-gray-500 text-sm">{allUsers.length} registered users</p>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 w-56"
                  />
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="col-span-4">User</div>
                  <div className="col-span-3">Email</div>
                  <div className="col-span-2">Role</div>
                  <div className="col-span-2">Joined</div>
                  <div className="col-span-1"></div>
                </div>
                {filteredUsers.map(u => (
                  <div key={u.id} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors items-center">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold">
                        {u.firstName[0]}{u.lastName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{u.firstName} {u.lastName}</p>
                        <p className="text-xs text-gray-500">@{u.username}</p>
                      </div>
                    </div>
                    <div className="col-span-3 text-sm text-gray-400">{u.email}</div>
                    <div className="col-span-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${u.role === 'admin' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        {u.role}
                      </span>
                    </div>
                    <div className="col-span-2 text-sm text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</div>
                    <div className="col-span-1 flex justify-end">
                      <button className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors text-gray-600 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nodes Tab */}
          {activeTab === 'nodes' && (
            <div>
              <h1 className="text-2xl font-bold mb-2">Server Nodes</h1>
              <p className="text-gray-500 text-sm mb-6">Infrastructure status across all regions</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {NODE_STATUS.map(node => (
                  <div key={node.name} className={`bg-white/[0.02] border rounded-2xl p-5 transition-all ${node.status === 'offline' ? 'border-red-500/20' : node.status === 'warning' ? 'border-yellow-500/20' : 'border-white/5 hover:border-white/10'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${node.status === 'online' ? 'bg-green-500' : node.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                        <div>
                          <h4 className="font-semibold text-sm">{node.name}</h4>
                          <p className="text-xs text-gray-500">{node.location}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${node.status === 'online' ? 'bg-green-500/10 text-green-400' : node.status === 'warning' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'}`}>
                        {node.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">CPU</p>
                        <p className="text-sm font-bold">{node.cpu}%</p>
                        <div className="w-full bg-white/5 rounded-full h-1 mt-1"><div className="bg-purple-500 h-1 rounded-full" style={{ width: `${node.cpu}%` }} /></div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">RAM</p>
                        <p className="text-sm font-bold">{node.ram}%</p>
                        <div className="w-full bg-white/5 rounded-full h-1 mt-1"><div className="bg-orange-500 h-1 rounded-full" style={{ width: `${node.ram}%` }} /></div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Bots</p>
                        <p className="text-sm font-bold">{node.bots}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Logs Tab */}
          {activeTab === 'logs' && (
            <div>
              <h1 className="text-2xl font-bold mb-2">Activity Logs</h1>
              <p className="text-gray-500 text-sm mb-6">Recent system and user activities</p>

              <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="col-span-2">Time</div>
                  <div className="col-span-2">User</div>
                  <div className="col-span-3">Action</div>
                  <div className="col-span-4">Target</div>
                  <div className="col-span-1">Status</div>
                </div>
                {ACTIVITY_LOGS.map((log, i) => (
                  <div key={i} className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/5 hover:bg-white/[0.02] transition-colors items-center">
                    <div className="col-span-2 text-sm font-mono text-gray-500">{log.time}</div>
                    <div className="col-span-2 text-sm font-medium">{log.user}</div>
                    <div className="col-span-3 text-sm text-gray-400">{log.action}</div>
                    <div className="col-span-4 text-sm text-gray-500">{log.target}</div>
                    <div className="col-span-1">
                      {log.type === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
                      {log.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                      {log.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
