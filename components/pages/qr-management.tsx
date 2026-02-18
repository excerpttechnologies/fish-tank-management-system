'use client'

import { useState } from 'react'
import { mockTanks } from '@/lib/mock-data'

export function QRManagementPage() {
  const [selectedTank, setSelectedTank] = useState<string | null>(null)
  const [qrCodes, setQrCodes] = useState([
    { id: 'QR001', tankId: 'TANK001', generated: '2024-02-10' },
    { id: 'QR002', tankId: 'TANK002', generated: '2024-02-10' },
    { id: 'QR003', tankId: 'TANK003', generated: '2024-02-11' },
    { id: 'QR004', tankId: 'TANK004', generated: '2024-02-12' },
  ])

  const generateQR = (tankId: string) => {
    if (!qrCodes.find(q => q.tankId === tankId)) {
      const newQR = {
        id: `QR${qrCodes.length + 1}`,
        tankId,
        generated: new Date().toISOString().split('T')[0],
      }
      setQrCodes([...qrCodes, newQR])
    }
  }

  const deleteQR = (qrId: string) => {
    setQrCodes(qrCodes.filter(q => q.id !== qrId))
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">QR Code Management</h1>
      <p className="text-gray-600 mb-8">Generate and manage QR codes for quick tank access</p>

      {/* Generate New QR */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Generate New QR Code</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockTanks.map(tank => {
            const exists = qrCodes.find(q => q.tankId === tank.id)
            return (
              <button
                key={tank.id}
                onClick={() => !exists && generateQR(tank.id)}
                disabled={!!exists}
                className={`p-4 rounded-lg border text-left transition ${
                  exists
                    ? 'bg-gray-50 border-gray-300 cursor-not-allowed opacity-60'
                    : 'border-blue-300 hover:bg-blue-50 cursor-pointer'
                }`}
              >
                <p className="font-semibold text-gray-900">{tank.name}</p>
                <p className="text-sm text-gray-600">{tank.id}</p>
                {exists && <p className="text-xs text-green-600 mt-2">✓ QR Code Generated</p>}
              </button>
            )
          })}
        </div>
      </div>

      {/* QR Codes List */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Generated QR Codes</h2>
        {qrCodes.length === 0 ? (
          <p className="text-gray-600 py-8 text-center">No QR codes generated yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qrCodes.map(qr => {
              const tank = mockTanks.find(t => t.id === qr.tankId)
              return (
                <div key={qr.id} className="border border-gray-300 rounded-lg p-4 text-center">
                  <div className="bg-gray-100 p-4 rounded mb-4 flex items-center justify-center h-40">
                    <div className="text-6xl">■</div>
                  </div>
                  <p className="font-semibold text-gray-900">{tank?.name}</p>
                  <p className="text-xs text-gray-600 mb-3">{qr.id}</p>
                  <p className="text-xs text-gray-500 mb-4">Generated: {qr.generated}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition">
                      Download
                    </button>
                    <button
                      onClick={() => deleteQR(qr.id)}
                      className="flex-1 px-3 py-2 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
