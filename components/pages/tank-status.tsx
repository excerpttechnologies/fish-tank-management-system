'use client'

import { useState } from 'react'
import { mockTanks } from '@/lib/mock-data'

interface TankStatusPageProps {
  selectedTankId?: string
}

export function TankStatusPage({ selectedTankId }: TankStatusPageProps) {
  const [tankStates, setTankStates] = useState<Record<string, string>>({
    TANK001: 'active',
    TANK002: 'active',
    TANK003: 'active',
    TANK004: 'active',
  })

  const [updateHistory, setUpdateHistory] = useState([
    { tankId: 'TANK001', status: 'active', date: '2024-02-14', time: '14:30', employee: 'John Smith' },
    { tankId: 'TANK002', status: 'ready', date: '2024-02-13', time: '10:00', employee: 'Sarah Johnson' },
  ])

  const handleStatusChange = (tankId: string, newStatus: string) => {
    setTankStates(prev => ({ ...prev, [tankId]: newStatus }))
    
    const tank = mockTanks.find(t => t.id === tankId)
    const statusLabel = newStatus === 'active' ? 'Active' : newStatus === 'empty' ? 'Empty' : 'Ready for Sale'
    
    const newRecord = {
      tankId,
      status: newStatus,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      employee: 'Current Employee',
    }
    
    setUpdateHistory([newRecord, ...updateHistory])
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-900 border-green-300'
      case 'empty':
        return 'bg-gray-100 text-gray-900 border-gray-300'
      case 'ready':
        return 'bg-blue-100 text-blue-900 border-blue-300'
      default:
        return 'bg-gray-100 text-gray-900 border-gray-300'
    }
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Tank Status Update</h1>
      <p className="text-gray-600 mb-8">Update and track tank availability status</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Status Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Tank Status</h2>
          {mockTanks.map(tank => (
            <div key={tank.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{tank.name}</h3>
                  <p className="text-sm text-gray-600">{tank.id}</p>
                </div>
                <span className={`px-4 py-2 rounded-lg font-semibold border ${getStatusColor(tankStates[tank.id])}`}>
                  {tankStates[tank.id] === 'active' && 'Active'}
                  {tankStates[tank.id] === 'empty' && 'Empty'}
                  {tankStates[tank.id] === 'ready' && 'Ready for Sale'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleStatusChange(tank.id, 'active')}
                  className={`py-2 px-4 rounded font-semibold transition ${
                    tankStates[tank.id] === 'active'
                      ? 'bg-green-500 text-white'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => handleStatusChange(tank.id, 'empty')}
                  className={`py-2 px-4 rounded font-semibold transition ${
                    tankStates[tank.id] === 'empty'
                      ? 'bg-gray-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Empty
                </button>
                <button
                  onClick={() => handleStatusChange(tank.id, 'ready')}
                  className={`py-2 px-4 rounded font-semibold transition ${
                    tankStates[tank.id] === 'ready'
                      ? 'bg-blue-500 text-white'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  Ready
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Status Legend & Statistics */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Status Legend</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-4 h-4 rounded-full bg-green-500 mt-1"></div>
                <div>
                  <p className="font-semibold text-gray-900">Active</p>
                  <p className="text-xs text-gray-600">Tank contains fish and is maintained</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-4 h-4 rounded-full bg-gray-500 mt-1"></div>
                <div>
                  <p className="font-semibold text-gray-900">Empty</p>
                  <p className="text-xs text-gray-600">Tank is empty and not in use</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-4 h-4 rounded-full bg-blue-500 mt-1"></div>
                <div>
                  <p className="font-semibold text-gray-900">Ready for Sale</p>
                  <p className="text-xs text-gray-600">Tank with fish available for purchase</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <p className="text-gray-700">Active Tanks</p>
                <p className="font-bold text-green-600">
                  {Object.values(tankStates).filter(s => s === 'active').length}
                </p>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <p className="text-gray-700">Empty Tanks</p>
                <p className="font-bold text-gray-600">
                  {Object.values(tankStates).filter(s => s === 'empty').length}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-700">Ready for Sale</p>
                <p className="font-bold text-blue-600">
                  {Object.values(tankStates).filter(s => s === 'ready').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Update History */}
      <div className="mt-10 bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Status Update History</h2>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {updateHistory.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No status updates yet</p>
          ) : (
            updateHistory.map((record, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{record.tankId}</p>
                  <p className="text-xs text-gray-600">
                    {record.date} at {record.time} by {record.employee}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded font-semibold text-sm ${getStatusColor(record.status)}`}>
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
