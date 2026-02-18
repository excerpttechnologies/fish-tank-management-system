'use client'

import { useState } from 'react'
import { mockTanks, mockFishDetails } from '@/lib/mock-data'

export function FishDetailsAdminPage() {
  const [formData, setFormData] = useState({
    tankId: '',
    species: '',
    count: '',
    age: '',
    color: '',
    diet: '',
    socialBehavior: '',
    notes: '',
  })

  const fishImages: Record<string, string> = {
    'Goldfish': '/fish/goldfish.jpg',
    'Betta': '/fish/betta.jpg',
    'Tetra': '/fish/tetra.jpg',
    'Angelfish': '/fish/angelfish.jpg',
    'Pleco': '/fish/pleco.jpg',
    'Discus': '/fish/discus.jpg',
  }

  const [submittedData, setSubmittedData] = useState<any[]>([
    { tankId: 'TANK001', species: 'Goldfish', count: 12, age: '3 months', color: 'Orange & White', diet: 'Flakes', socialBehavior: 'Peaceful' },
    { tankId: 'TANK002', species: 'Tetra', count: 15, age: '2 months', color: 'Neon Blue/Red', diet: 'Pellets', socialBehavior: 'Schools' },
    { tankId: 'TANK003', species: 'Angelfish', count: 6, age: '5 months', color: 'Black & White Striped', diet: 'Mixed', socialBehavior: 'Peaceful' },
  ])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.tankId && formData.species) {
      setSubmittedData([...submittedData, formData])
      setFormData({
        tankId: '',
        species: '',
        count: '',
        age: '',
        color: '',
        diet: '',
        socialBehavior: '',
        notes: '',
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-3">Fish Details Entry</h1>
          <p className="text-gray-700 text-lg">Add and manage fish information with beautiful reference imagery for each tank</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1 bg-white border border-blue-100 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Fish Entry</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tank</label>
              <select
                name="tankId"
                value={formData.tankId}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="">Select a tank</option>
                {mockTanks.map(tank => (
                  <option key={tank.id} value={tank.id}>
                    {tank.name} ({tank.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Species</label>
              <input
                type="text"
                name="species"
                value={formData.species}
                onChange={handleChange}
                placeholder="e.g., Goldfish, Betta, Tetra"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Count</label>
              <input
                type="number"
                name="count"
                value={formData.count}
                onChange={handleChange}
                placeholder="Number of fish"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g., 3 months"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Color</label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g., Orange & White"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Diet</label>
              <input
                type="text"
                name="diet"
                value={formData.diet}
                onChange={handleChange}
                placeholder="e.g., Flakes and pellets"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Social Behavior</label>
              <input
                type="text"
                name="socialBehavior"
                value={formData.socialBehavior}
                onChange={handleChange}
                placeholder="e.g., Schools, Peaceful, Aggressive"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all duration-200 mt-6"
            >
              Add Fish Entry
            </button>
            </form>
          </div>

          {/* Fish Gallery */}
          <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fish Entries & Reference Gallery</h2>
          <div className="space-y-6 max-h-[600px] overflow-y-auto">
            {submittedData.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-blue-100">
                <p className="text-gray-600 text-lg">No fish entries yet</p>
              </div>
            ) : (
              submittedData.map((entry, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                    {/* Image */}
                    <div className="bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center overflow-hidden min-h-64">
                      {fishImages[entry.species] ? (
                        <img 
                          src={fishImages[entry.species]} 
                          alt={entry.species}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-6xl">🐠</div>
                      )}
                    </div>
                    {/* Details */}
                    <div className="md:col-span-2 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">{entry.species}</h3>
                          <p className="text-sm text-gray-600 mt-1">Tank ID: {entry.tankId}</p>
                        </div>
                        <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-lg font-bold shadow-md">
                          ×{entry.count}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 font-semibold">Age</p>
                          <p className="text-gray-900">{entry.age || '—'}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-semibold">Color</p>
                          <p className="text-gray-900">{entry.color || '—'}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-semibold">Diet</p>
                          <p className="text-gray-900">{entry.diet || '—'}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-semibold">Behavior</p>
                          <p className="text-gray-900">{entry.socialBehavior || '—'}</p>
                        </div>
                      </div>
                      {entry.notes && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <p className="text-gray-600 font-semibold text-sm">Notes</p>
                          <p className="text-gray-900 text-sm mt-1">{entry.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}
