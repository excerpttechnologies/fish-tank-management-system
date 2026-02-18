'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { HomePage } from '@/components/pages/home'
import { AdminDashboardPage } from '@/components/pages/admin-dashboard'
import { QRManagementPage } from '@/components/pages/qr-management'
import { FishDetailsAdminPage } from '@/components/pages/fish-details-admin'
import { MaintenanceCategoriesPage } from '@/components/pages/maintenance-categories'
import { EmployeeManagementPage } from '@/components/pages/employee-management'
import { EmployeeLoginPage } from '@/components/pages/employee-login'
import { QRScannerPage } from '@/components/pages/qr-scanner'
import { FishDetailsEmployeePage } from '@/components/pages/fish-details-employee'
import { MaintenanceUpdatePage } from '@/components/pages/maintenance-update'
import { TankLabelPage } from '@/components/pages/tank-label'
import { TankStatusPage } from '@/components/pages/tank-status'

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

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [selectedTankId, setSelectedTankId] = useState<string>('')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'admin-dashboard':
        return <AdminDashboardPage />
      case 'qr-management':
        return <QRManagementPage />
      case 'fish-details-admin':
        return <FishDetailsAdminPage />
      case 'maintenance-categories':
        return <MaintenanceCategoriesPage />
      case 'employee-management':
        return <EmployeeManagementPage />
      case 'employee-login':
        return <EmployeeLoginPage onLogin={() => setCurrentPage('qr-scanner')} />
      case 'qr-scanner':
        return <QRScannerPage onSelectTank={setSelectedTankId} />
      case 'fish-details-employee':
        return <FishDetailsEmployeePage selectedTankId={selectedTankId} />
      case 'maintenance-update':
        return <MaintenanceUpdatePage selectedTankId={selectedTankId} />
      case 'tank-label':
        return <TankLabelPage selectedTankId={selectedTankId} />
      case 'tank-status':
        return <TankStatusPage selectedTankId={selectedTankId} />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full md:w-64 fixed md:relative h-screen overflow-y-auto z-40">
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>
      <main className="flex-1 w-full md:ml-0">
        {renderPage()}
      </main>
    </div>
  )
}
