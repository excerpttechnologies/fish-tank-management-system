'use client'

import { useState } from 'react'
import Link from 'next/link'

type Page = 
  | 'home'
  | 'admin-dashboard'
  | 'qr-management'
  | 'fish-details-admin'
  | 'maintenance-categories'
  | 'employee-management'
  | 'employee-login'
  | 'qr-scanner'
  | 'fish-details-employee'
  | 'maintenance-update'
  | 'tank-label'
  | 'tank-status'

interface NavigationProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const pages = [
    { id: 'home', label: 'Home', category: 'Main' },
    { id: 'admin-dashboard', label: 'Admin Dashboard', category: 'Admin' },
    { id: 'qr-management', label: 'QR Management', category: 'Admin' },
    { id: 'fish-details-admin', label: 'Fish Details (Admin)', category: 'Admin' },
    { id: 'maintenance-categories', label: 'Maintenance Categories', category: 'Admin' },
    { id: 'employee-management', label: 'Employee Management', category: 'Admin' },
    { id: 'employee-login', label: 'Employee Login', category: 'Employee' },
    { id: 'qr-scanner', label: 'QR Scanner', category: 'Employee' },
    { id: 'fish-details-employee', label: 'Fish Details (Employee)', category: 'Employee' },
    { id: 'maintenance-update', label: 'Maintenance Update', category: 'Employee' },
    { id: 'tank-label', label: 'Tank Label', category: 'Employee' },
    { id: 'tank-status', label: 'Tank Status', category: 'Employee' },
  ] as const

  const handleNavigate = (page: Page) => {
    onNavigate(page)
    setIsOpen(false)
  }

  const adminPages = pages.filter(p => p.category === 'Admin')
  const employeePages = pages.filter(p => p.category === 'Employee')

  return (
    <nav className="flex flex-col h-full bg-gradient-to-b from-blue-600 to-blue-800 border-r border-blue-900/30 shadow-xl">
      {/* Header */}
      <div className="p-6 border-b border-blue-500/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-lg font-bold">🐠</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">AquaSys</h1>
              <p className="text-xs text-blue-200">Tank Management</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white font-bold text-xl hover:bg-blue-700/50 p-2 rounded-lg transition"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Navigation Items */}
      <div className={`flex-1 overflow-y-auto px-3 py-4 space-y-1 ${isOpen ? 'block' : 'hidden md:block'}`}>
        {/* Main */}
        <button
          onClick={() => handleNavigate('home')}
          className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 mb-4 ${
            currentPage === 'home'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-400 text-white shadow-lg scale-105'
              : 'text-blue-100 hover:bg-blue-700/50'
          }`}
        >
          🏠 Home
        </button>

        {/* Admin Section */}
        <div className="mb-6">
          <p className="text-xs font-bold text-blue-200 uppercase px-4 py-2 tracking-widest">Admin Panel</p>
          <div className="space-y-1">
            {adminPages.map(page => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.id as Page)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-150 ${
                  currentPage === page.id
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-400 text-white shadow-md font-semibold'
                    : 'text-blue-100 hover:bg-blue-700/40'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>

        {/* Employee Section */}
        <div>
          <p className="text-xs font-bold text-blue-200 uppercase px-4 py-2 tracking-widest">Employee Portal</p>
          <div className="space-y-1">
            {employeePages.map(page => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.id as Page)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-150 ${
                  currentPage === page.id
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-400 text-white shadow-md font-semibold'
                    : 'text-blue-100 hover:bg-blue-700/40'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-blue-500/20 p-4 mt-auto">
        <p className="text-xs text-blue-300 text-center">Professional Tank Management</p>
      </div>
    </nav>
  )
}
