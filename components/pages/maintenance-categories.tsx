import { mockMaintenanceCategories } from '@/lib/mock-data'

export function MaintenanceCategoriesPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Maintenance Categories</h1>
      <p className="text-gray-600 mb-8">Set up and manage maintenance categories and tasks</p>

      <div className="space-y-6">
        {mockMaintenanceCategories.map(category => (
          <div key={category.id} className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">{category.icon}</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
                <p className="text-sm text-gray-600 mt-1">{category.tasks.length} tasks</p>
              </div>
            </div>

            <div className="space-y-3">
              {category.tasks.map(task => (
                <div key={task.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">{task.label}</p>
                    <p className="text-xs text-gray-600 mt-1">Frequency: {task.frequency}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-medium">
              Add Task to {category.name}
            </button>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {mockMaintenanceCategories.map(cat => (
          <div key={cat.id} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">{cat.icon}</div>
            <p className="font-semibold text-gray-900">{cat.name}</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">{cat.tasks.length}</p>
            <p className="text-xs text-gray-600 mt-1">Tasks</p>
          </div>
        ))}
      </div>
    </div>
  )
}
