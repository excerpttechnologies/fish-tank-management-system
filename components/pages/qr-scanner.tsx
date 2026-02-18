'use client'

import { useState } from 'react'
import { mockTanks } from '@/lib/mock-data'

interface QRScannerPageProps {
  onSelectTank?: (tankId: string) => void
}

export function QRScannerPage({ onSelectTank }: QRScannerPageProps) {
  const [scannedTankId, setScannedTankId] = useState<string | null>(null)
  const [manualInput, setManualInput] = useState('')

  const selectedTank = scannedTankId ? mockTanks.find(t => t.id === scannedTankId) : null

  const handleScan = (tankId: string) => {
    setScannedTankId(tankId)
    setManualInput('')
    onSelectTank?.(tankId)
  }

  const handleManualInput = (e: React.FormEvent) => {
    e.preventDefault()
    const tank = mockTanks.find(t => t.id === manualInput.toUpperCase())
    if (tank) {
      handleScan(tank.id)
    }
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">QR Scanner</h1>
      <p className="text-gray-600 mb-8">Scan a QR code or manually enter tank ID to access tank details</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scanner */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Scan QR Code</h2>
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 mb-6 flex items-center justify-center min-h-64">
            <div className="text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-gray-600">Camera scanner would appear here</p>
              <p className="text-xs text-gray-500 mt-2">Or use manual entry below</p>
            </div>
          </div>

          <form onSubmit={handleManualInput} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Or Enter Tank ID Manually</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualInput}
                  onChange={e => setManualInput(e.target.value.toUpperCase())}
                  placeholder="e.g., TANK001"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
                >
                  Enter
                </button>
              </div>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm font-semibold text-gray-700 mb-3">Quick Access</p>
            <div className="grid grid-cols-2 gap-2">
              {mockTanks.map(tank => (
                <button
                  key={tank.id}
                  onClick={() => handleScan(tank.id)}
                  className="p-2 text-left text-sm border border-gray-300 rounded hover:bg-blue-50 hover:border-blue-500 transition"
                >
                  <p className="font-medium text-gray-900">{tank.id}</p>
                  <p className="text-xs text-gray-600">{tank.species}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tank Information</h2>
          {selectedTank ? (
            <div>
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 mb-2">✓ Tank Found</p>
                <h3 className="text-2xl font-bold text-green-900">{selectedTank.name}</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 uppercase mb-1">Tank ID</p>
                  <p className="text-lg font-semibold text-gray-900">{selectedTank.id}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-600 uppercase mb-1">Species</p>
                    <p className="font-semibold text-gray-900">{selectedTank.species}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-600 uppercase mb-1">Fish Count</p>
                    <p className="font-semibold text-gray-900">{selectedTank.count}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-600 uppercase mb-1">Temperature</p>
                    <p className="font-semibold text-gray-900">{selectedTank.temperature}°F</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-600 uppercase mb-1">pH Level</p>
                    <p className="font-semibold text-gray-900">{selectedTank.pH}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setScannedTankId(null)
                    setManualInput('')
                  }}
                  className="w-full mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
                >
                  Scan Another Tank
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-600 font-medium">Scan or enter a tank ID to view information</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
