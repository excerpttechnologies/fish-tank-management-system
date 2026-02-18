import { mockTanks } from '@/lib/mock-data'

interface TankLabelPageProps {
  selectedTankId?: string
}

export function TankLabelPage({ selectedTankId }: TankLabelPageProps) {
  const tank = selectedTankId ? mockTanks.find(t => t.id === selectedTankId) : mockTanks[0]

  if (!tank) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return { bg: 'bg-green-100', text: 'text-green-900', border: 'border-green-300' }
      case 'alert':
        return { bg: 'bg-red-100', text: 'text-red-900', border: 'border-red-300' }
      case 'warning':
        return { bg: 'bg-yellow-100', text: 'text-yellow-900', border: 'border-yellow-300' }
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-900', border: 'border-gray-300' }
    }
  }

  const statusColor = getStatusColor(tank.status)

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Tank Label / Status</h1>
      <p className="text-gray-600 mb-8">Quick reference label for tank information and health status</p>

      {/* Tank Selection */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {mockTanks.map(t => (
          <div
            key={t.id}
            className={`p-3 rounded-lg border-2 cursor-pointer transition ${
              t.id === tank.id
                ? 'bg-blue-50 border-blue-500'
                : 'border-gray-300 hover:border-blue-300'
            }`}
          >
            <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
            <p className="text-xs text-gray-600">{t.id}</p>
          </div>
        ))}
      </div>

      {/* Printable Label */}
      <div className="flex justify-center">
        <div className="bg-white border-2 border-black p-8 max-w-md w-full shadow-lg">
          {/* Header */}
          <div className="text-center mb-6 pb-6 border-b-2 border-black">
            <h2 className="text-3xl font-bold text-black">{tank.name}</h2>
            <p className="text-xl font-bold text-gray-700 mt-2">ID: {tank.id}</p>
          </div>

          {/* Status Badge */}
          <div className={`${statusColor.bg} ${statusColor.text} border-2 ${statusColor.border} rounded-lg p-4 mb-6 text-center`}>
            <p className="text-sm font-bold uppercase mb-1">Status</p>
            <p className="text-2xl font-bold">{tank.status.toUpperCase()}</p>
          </div>

          {/* Key Information */}
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center border-b border-gray-300 pb-3">
              <span className="font-semibold text-gray-700">Species:</span>
              <span className="font-bold text-gray-900">{tank.species}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-300 pb-3">
              <span className="font-semibold text-gray-700">Fish Count:</span>
              <span className="font-bold text-gray-900">{tank.count}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-300 pb-3">
              <span className="font-semibold text-gray-700">Temperature:</span>
              <span className="font-bold text-gray-900">{tank.temperature}°F</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-300 pb-3">
              <span className="font-semibold text-gray-700">pH Level:</span>
              <span className="font-bold text-gray-900">{tank.pH}</span>
            </div>
          </div>

          {/* Last Maintenance */}
          <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-6">
            <p className="text-xs text-gray-600 uppercase mb-1">Last Maintenance</p>
            <p className="font-bold text-gray-900">{tank.lastMaintenance}</p>
          </div>

          {/* Alerts Section */}
          {tank.alerts.length > 0 && (
            <div className="bg-red-50 border-2 border-red-300 rounded p-3">
              <p className="text-xs font-bold text-red-900 uppercase mb-2">Active Alerts</p>
              <ul className="space-y-1">
                {tank.alerts.map((alert, idx) => (
                  <li key={idx} className="text-xs text-red-800 font-semibold">
                    • {alert}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Print Note */}
          <div className="mt-6 pt-6 border-t-2 border-black text-center text-xs text-gray-600">
            <p>Print this label and place it on or near the tank for quick reference</p>
          </div>
        </div>
      </div>

      {/* Print Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={() => window.print()}
          className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
        >
          Print Label
        </button>
      </div>
    </div>
  )
}
