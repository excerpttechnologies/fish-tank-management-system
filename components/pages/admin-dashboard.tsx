import { mockTanks } from '@/lib/mock-data'

export function AdminDashboardPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'alert':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return '✓'
      case 'alert':
        return '!'
      case 'warning':
        return '⚠'
      default:
        return '•'
    }
  }

  const totalAlerts = mockTanks.filter(t => t.alerts.length > 0).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-3">Admin Dashboard</h1>
          <p className="text-gray-700 text-lg">Real-time monitoring of all tanks and comprehensive system overview</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-sm mb-2">Total Tanks</p>
                <p className="text-4xl font-bold text-blue-600">{mockTanks.length}</p>
              </div>
              <div className="text-5xl">🏊</div>
            </div>
          </div>
          <div className="bg-white border border-cyan-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-sm mb-2">Total Fish</p>
                <p className="text-4xl font-bold text-cyan-600">{mockTanks.reduce((sum, t) => sum + t.count, 0)}</p>
              </div>
              <div className="text-5xl">🐠</div>
            </div>
          </div>
          <div className="bg-white border border-red-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-sm mb-2">Active Alerts</p>
                <p className="text-4xl font-bold text-red-600">{totalAlerts}</p>
              </div>
              <div className="text-5xl">⚠️</div>
            </div>
          </div>
          <div className="bg-white border border-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-sm mb-2">Healthy Tanks</p>
                <p className="text-4xl font-bold text-green-600">{mockTanks.filter(t => t.status === 'healthy').length}</p>
              </div>
              <div className="text-5xl">✅</div>
            </div>
          </div>
        </div>

        {/* Tank Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockTanks.map(tank => (
          <div key={tank.id} className="bg-white border border-blue-100 rounded-2xl p-7 hover:shadow-2xl transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{tank.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">Tank ID: {tank.id}</p>
                </div>
                <span className={`px-4 py-2 rounded-full font-bold text-sm border-2 ${getStatusColor(tank.status)} shadow-md`}>
                  {getStatusIcon(tank.status)} {tank.status.charAt(0).toUpperCase() + tank.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-bold uppercase tracking-wide mb-1">Species</p>
                  <p className="font-bold text-gray-900 text-lg">{tank.species}</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-50 to-teal-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-bold uppercase tracking-wide mb-1">Fish Count</p>
                  <p className="font-bold text-gray-900 text-lg">×{tank.count}</p>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-bold uppercase tracking-wide mb-1">Temperature</p>
                  <p className="font-bold text-gray-900 text-lg">{tank.temperature}°F</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-bold uppercase tracking-wide mb-1">pH Level</p>
                  <p className="font-bold text-gray-900 text-lg">{tank.pH}</p>
                </div>
              </div>

              {tank.alerts.length > 0 && (
                <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-sm font-bold text-red-900 mb-3 flex items-center gap-2">
                    <span className="text-lg">⚠️</span> Active Alerts
                  </p>
                  <ul className="space-y-2">
                    {tank.alerts.map((alert, idx) => (
                      <li key={idx} className="text-sm text-red-800 font-medium">• {alert}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 font-semibold">Last Maintenance: <span className="text-gray-900">{tank.lastMaintenance}</span></span>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-200">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  )
}
