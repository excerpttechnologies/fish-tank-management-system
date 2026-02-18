'use client'

import { useState } from 'react'
import { mockTanks, mockMaintenanceCategories } from '@/lib/mock-data'

interface MaintenanceUpdatePageProps {
  employeeId?: string
  selectedTankId?: string
}

export function MaintenanceUpdatePage({ employeeId = 'EMP001', selectedTankId }: MaintenanceUpdatePageProps) {
  const [tankId, setTankId] = useState<string>(selectedTankId || '')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [logs, setLogs] = useState([
    { id: 1, tankId: 'TANK001', task: 'Feed (Morning)', date: '2024-02-14', time: '08:30', notes: 'All fish fed' },
    { id: 2, tankId: 'TANK001', task: 'Check temperature', date: '2024-02-14', time: '12:00', notes: '76°F - Normal' },
  ])

  const toggleTask = (taskId: string) => {
    setSelectedTasks(prev =>
      prev.includes(taskId) ? prev.filter(t => t !== taskId) : [...prev, taskId]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (tankId && selectedTasks.length > 0) {
      const category = mockMaintenanceCategories.find(c => c.id === selectedCategory)
      const taskLabels = category?.tasks.filter(t => selectedTasks.includes(t.id)).map(t => t.label) || []
      
      const newLog = {
        id: logs.length + 1,
        tankId,
        task: taskLabels.join(', '),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        notes,
      }
      
      setLogs([newLog, ...logs])
      setSelectedTasks([])
      setSelectedCategory(null)
      setNotes('')
    }
  }

  const selectedTank = tankId ? mockTanks.find(t => t.id === tankId) : null

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Maintenance Update</h1>
      <p className="text-gray-600 mb-8">Log maintenance tasks completed for your assigned tanks</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Log Maintenance Task</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tank Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Tank</label>
              <div className="space-y-2">
                {mockTanks.map(tank => (
                  <label key={tank.id} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={tankId === tank.id}
                      onChange={() => {
                        setTankId(tank.id)
                        setSelectedCategory(null)
                        setSelectedTasks([])
                      }}
                      name="tank"
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700 font-medium">{tank.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {tankId && (
              <>
                {/* Category Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Maintenance Category</label>
                  <select
                    value={selectedCategory || ''}
                    onChange={e => {
                      setSelectedCategory(e.target.value)
                      setSelectedTasks([])
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select a category</option>
                    {mockMaintenanceCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tasks */}
                {selectedCategory && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Select Tasks</p>
                    <div className="space-y-2">
                      {mockMaintenanceCategories
                        .find(c => c.id === selectedCategory)
                        ?.tasks.map(task => (
                          <label key={task.id} className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedTasks.includes(task.id)}
                              onChange={() => toggleTask(task.id)}
                              className="w-4 h-4"
                            />
                            <span className="text-gray-700">{task.label}</span>
                            <span className="text-xs text-gray-500 ml-auto">({task.frequency})</span>
                          </label>
                        ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Add any observations or issues..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={selectedTasks.length === 0}
                  className={`w-full font-semibold py-2 rounded-lg transition ${
                    selectedTasks.length === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  Log Maintenance
                </button>
              </>
            )}
          </form>
        </div>

        {/* Logs */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Maintenance Logs</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-gray-600 py-8 text-center">No maintenance logs yet</p>
            ) : (
              logs.map(log => (
                <div key={log.id} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">{log.task}</p>
                      <p className="text-xs text-gray-600 mt-1">{log.tankId}</p>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{log.time}</span>
                  </div>
                  {log.notes && (
                    <p className="text-sm text-gray-700 mb-2 p-2 bg-white rounded border border-gray-200">
                      {log.notes}
                    </p>
                  )}
                  <p className="text-xs text-gray-500">{log.date}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
