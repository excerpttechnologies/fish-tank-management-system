'use client'

import { useState } from 'react'
import { mockTanks } from '@/lib/mock-data'

interface FishDetailsEmployeePageProps {
  selectedTankId?: string
}

export function FishDetailsEmployeePage({ selectedTankId }: FishDetailsEmployeePageProps) {
  const [tankId, setTankId] = useState<string>(selectedTankId || '')
  const selectedTank = tankId ? mockTanks.find(t => t.id === tankId) : null

  const fishData: Record<string, any> = {
    TANK001: {
      species: 'Guppy',
      count: 12,
      age: '3 months',
      color: 'Mixed (Red, Blue, Yellow)',
      diet: 'Flakes and small pellets',
      socialBehavior: 'Peaceful community fish, schools well',
      healthStatus: 'Excellent',
      notes: 'Vibrant coloration, all fish appear healthy. No signs of disease or stress.',
      identification: 'Males display colorful tails, females are larger and plain colored',
    },
    TANK002: {
      species: 'Neon Tetra',
      count: 15,
      age: '2 months',
      color: 'Blue and red stripes',
      diet: 'Micro pellets and small flakes',
      socialBehavior: 'Schools in tight groups, peaceful',
      healthStatus: 'Good - Monitor for ich',
      notes: 'Watch for white spots. Recently treated with preventative. Keep water parameters stable.',
      identification: 'Distinctive blue stripe on back, red stripe on belly',
    },
    TANK003: {
      species: 'Pleco',
      count: 3,
      age: '1 year',
      color: 'Dark brown with spots',
      diet: 'Algae wafers, vegetables, driftwood',
      socialBehavior: 'Nocturnal, solitary',
      healthStatus: 'Excellent',
      notes: 'Active at night, hides during day. Excellent algae eaters. Do not disturb.',
      identification: 'Large sucker mouth, armored body, long whiskers',
    },
    TANK004: {
      species: 'Cichlid',
      count: 8,
      age: '6 months',
      color: 'Various (Orange, Yellow, Black)',
      diet: 'Pellets, vegetables, live food',
      socialBehavior: 'Aggressive, territorial',
      healthStatus: 'Good - Monitor temperature',
      notes: 'Prefer higher temperatures. Can be aggressive with other species. Maintain 28-30°C.',
      identification: 'Elongated body, large dorsal fin, strong coloration',
    },
  }

  const tankData = selectedTank && fishData[selectedTank.id] ? fishData[selectedTank.id] : null

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Fish Details</h1>
      <p className="text-gray-600 mb-8">View detailed information about fish in your assigned tanks</p>

      {/* Tank Selection */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Tank</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mockTanks.map(tank => (
            <button
              key={tank.id}
              onClick={() => setTankId(tank.id)}
              className={`p-4 rounded-lg border text-left transition ${
                tankId === tank.id
                  ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <p className="font-semibold text-gray-900">{tank.name}</p>
              <p className="text-xs text-gray-600 mt-1">{tank.species}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Fish Details */}
      {tankData ? (
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
            <h2 className="text-3xl font-bold mb-2">{tankData.species}</h2>
            <p className="text-blue-100">Tank: {selectedTank?.name}</p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-600 uppercase mb-1">Count</p>
              <p className="text-3xl font-bold text-blue-600">{tankData.count}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-600 uppercase mb-1">Age</p>
              <p className="text-xl font-bold text-gray-900">{tankData.age}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-600 uppercase mb-1">Color</p>
              <p className="text-lg font-bold text-gray-900">{tankData.color}</p>
            </div>
            <div className={`rounded-lg p-4 ${tankData.healthStatus.includes('Good') ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
              <p className="text-xs text-gray-600 uppercase mb-1">Health Status</p>
              <p className={`font-bold ${tankData.healthStatus.includes('Good') ? 'text-green-700' : 'text-yellow-700'}`}>
                {tankData.healthStatus}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Care Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 uppercase mb-1">Diet</p>
                  <p className="text-gray-900">{tankData.diet}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 uppercase mb-1">Social Behavior</p>
                  <p className="text-gray-900">{tankData.socialBehavior}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 uppercase mb-1">Identification</p>
                  <p className="text-gray-900">{tankData.identification}</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Important Notes</h3>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-gray-900">{tankData.notes}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
          <div className="text-5xl mb-4">🐠</div>
          <p className="text-gray-600 text-lg font-medium">Select a tank to view fish details</p>
        </div>
      )}
    </div>
  )
}
