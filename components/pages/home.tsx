export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      <div className="p-8 md:p-12 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent mb-4 leading-tight">
            AquaSys
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl font-light leading-relaxed">
            Professional aquatic ecosystem management. Monitor, maintain, and manage your fish tanks with precision and ease.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Admin Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-100">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="p-8 relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-4xl">⚙️</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Admin Dashboard</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Complete system control at your fingertips. Monitor all tanks in real-time, manage staff assignments, and oversee maintenance schedules across your entire operation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Real-time tank health monitoring & instant alerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Advanced employee and schedule management</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">QR code generation and distribution system</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Detailed fish inventory with photo tracking</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Employee Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border border-cyan-100">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="p-8 relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-4xl">👨‍💼</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Employee Portal</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Intuitive mobile-first interface designed for staff efficiency. Quickly scan tank codes and log activities with precision and speed.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Fast QR code scanning for instant tank access</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Comprehensive fish information and care guidelines</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Streamlined maintenance activity logging</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">Secure authentication and role-based access</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { number: '150+', label: 'Active Tanks', icon: '🏊' },
            { number: '2,300+', label: 'Fish Species', icon: '🐠' },
            { number: '45', label: 'Staff Members', icon: '👥' },
            { number: '99.9%', label: 'System Uptime', icon: '⚡' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all border border-blue-100 hover:border-cyan-300 hover:scale-105"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Start Section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-10 text-white shadow-xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Quick Start Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold mb-2">Access Dashboard</h3>
                <p className="text-blue-100">Navigate to Admin Dashboard to view all tank statuses and alerts</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold mb-2">Generate QR Codes</h3>
                <p className="text-blue-100">Create and manage QR codes for easy tank identification</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold mb-2">Share with Staff</h3>
                <p className="text-blue-100">Distribute credentials and QR codes to your team members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Spotlight */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Premium Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Advanced Monitoring',
                desc: 'Real-time alerts, health metrics, and historical data tracking',
                icon: '📊',
              },
              {
                title: 'Fish Database',
                desc: 'Comprehensive fish information with photos and care guidelines',
                icon: '📚',
              },
              {
                title: 'Maintenance Tracking',
                desc: 'Automated schedules and activity logging for compliance',
                icon: '✅',
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition border border-blue-50">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
