'use client'

import { useState } from 'react'
import { mockEmployees, mockTanks } from '@/lib/mock-data'

export function EmployeeManagementPage() {
  const [employees, setEmployees] = useState(mockEmployees)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    assignedTanks: [] as string[],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleTankSelect = (tankId: string) => {
    const newTanks = formData.assignedTanks.includes(tankId)
      ? formData.assignedTanks.filter(t => t !== tankId)
      : [...formData.assignedTanks, tankId]
    setFormData({ ...formData, assignedTanks: newTanks })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      const newEmployee = {
        id: `EMP${employees.length + 1}`,
        name: formData.name,
        email: formData.email,
        assignedTanks: formData.assignedTanks,
      }
      setEmployees([...employees, newEmployee])
      setFormData({ name: '', email: '', assignedTanks: [] })
    }
  }

  const deleteEmployee = (id: string) => {
    setEmployees(employees.filter(e => e.id !== id))
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Employee Management</h1>
      <p className="text-gray-600 mb-8">Create and manage employee accounts and tank assignments</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Create New Employee</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., John Smith"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g., john@aquatic.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Assign Tanks</label>
              <div className="space-y-2">
                {mockTanks.map(tank => (
                  <label key={tank.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.assignedTanks.includes(tank.id)}
                      onChange={() => handleTankSelect(tank.id)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700">{tank.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Create Employee
            </button>
          </form>
        </div>

        {/* List */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Employees ({employees.length})</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {employees.length === 0 ? (
              <p className="text-gray-600 py-8 text-center">No employees created yet</p>
            ) : (
              employees.map(employee => (
                <div key={employee.id} className="border border-gray-300 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{employee.name}</p>
                      <p className="text-xs text-gray-600">{employee.email}</p>
                    </div>
                    <button
                      onClick={() => deleteEmployee(employee.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="text-xs text-gray-600">
                    <p className="font-medium mb-1">Assigned Tanks: {employee.assignedTanks.length}</p>
                    {employee.assignedTanks.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {employee.assignedTanks.map(tankId => {
                          const tank = mockTanks.find(t => t.id === tankId)
                          return (
                            <span key={tankId} className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              {tank?.id}
                            </span>
                          )
                        })}
                      </div>
                    ) : (
                      <p className="text-gray-500">No tanks assigned</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
