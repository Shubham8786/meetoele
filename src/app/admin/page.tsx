import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import { LayoutDashboard, Package, MessageSquare, Users, TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react'

const dashboardStats = [
  { label: 'Total Enquiries', value: '128', change: '+12 this week', icon: MessageSquare, color: '#0077CC', bg: 'rgba(0,119,204,0.08)' },
  { label: 'Products Listed', value: '7', change: 'BLDC + Solar', icon: Package, color: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  { label: 'Clients Served', value: '300+', change: 'Across 3 states', icon: Users, color: '#7C3AED', bg: 'rgba(124,58,237,0.08)' },
  { label: 'Installations', value: '500+', change: 'Since 2026', icon: TrendingUp, color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
]

const recentEnquiries = [
  { name: 'Ramesh Kulkarni', product: 'BLDC Ceiling Fan', phone: '98765XXXXX', date: '11 Apr 2026', status: 'New' },
  { name: 'Priya Deshmukh', product: 'Solar AC — Indoor Unit', phone: '87654XXXXX', date: '10 Apr 2026', status: 'Contacted' },
  { name: 'Sachin Patil', product: 'BLDC Air Cooler', phone: '76543XXXXX', date: '10 Apr 2026', status: 'Converted' },
  { name: 'Anjali More', product: 'Solar Inverter', phone: '65432XXXXX', date: '09 Apr 2026', status: 'New' },
  { name: 'Vikas Jadhav', product: 'Solar Fan', phone: '54321XXXXX', date: '09 Apr 2026', status: 'Contacted' },
]

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle; bg: string }> = {
  New:       { color: '#0077CC', bg: 'rgba(0,119,204,0.1)',   icon: AlertCircle },
  Contacted: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', icon: Clock        },
  Converted: { color: '#22C55E', bg: 'rgba(34,197,94,0.1)',  icon: CheckCircle  },
}

const quickActions = [
  { label: 'Manage Products', icon: Package, href: '/products', color: '#0077CC' },
  { label: 'View Enquiries', icon: MessageSquare, href: '/contact', color: '#22C55E' },
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin', color: '#7C3AED' },
  { label: 'Client List', icon: Users, href: '#', color: '#F59E0B' },
]

export default function AdminPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <section className="pt-40 pb-16 flex-1" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="section-label">Admin Panel</p>
              <h1 className="text-3xl font-bold font-poppins" style={{ color: '#0F172A' }}>
                Dashboard
              </h1>
              <p className="text-sm mt-1" style={{ color: '#64748B' }}>
                Meeto Electric Solution Pvt. Ltd. — CIN: U27501PN2026PTC251189
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white border text-xs font-semibold" style={{ borderColor: '#E2E8F0', color: '#22C55E' }}>
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              System Online
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {dashboardStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="card bg-white p-6 group">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ background: stat.bg, color: stat.color }}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: '#22C55E' }}>{stat.change}</span>
                  </div>
                  <div className="text-3xl font-bold font-poppins mb-1" style={{ color: '#0F172A' }}>{stat.value}</div>
                  <div className="text-sm" style={{ color: '#64748B' }}>{stat.label}</div>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Enquiries Table */}
            <div className="card bg-white lg:col-span-2 overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: '#F1F5F9' }}>
                <h2 className="font-bold font-poppins" style={{ color: '#0F172A' }}>Recent Enquiries</h2>
                <span className="badge badge-blue">{recentEnquiries.length} entries</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                      {['Customer', 'Product', 'Phone', 'Date', 'Status'].map((h) => (
                        <th
                          key={h}
                          className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider"
                          style={{ color: '#94A3B8' }}
                        >{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentEnquiries.map((row, i) => {
                      const s = statusConfig[row.status]
                      const StatusIcon = s.icon
                      return (
                        <tr
                          key={i}
                          className="hover:bg-[#F8FAFC] transition-colors"
                          style={{ borderBottom: '1px solid #F1F5F9' }}
                        >
                          <td className="px-6 py-4 text-sm font-semibold" style={{ color: '#0F172A' }}>{row.name}</td>
                          <td className="px-6 py-4 text-sm" style={{ color: '#64748B' }}>{row.product}</td>
                          <td className="px-6 py-4 text-sm font-mono" style={{ color: '#94A3B8' }}>{row.phone}</td>
                          <td className="px-6 py-4 text-xs" style={{ color: '#94A3B8' }}>{row.date}</td>
                          <td className="px-6 py-4">
                            <span
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                              style={{ background: s.bg, color: s.color }}
                            >
                              <StatusIcon size={11} />
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card bg-white p-6">
              <h2 className="font-bold font-poppins mb-6" style={{ color: '#0F172A' }}>Quick Actions</h2>
              <div className="space-y-3">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      className="flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md group"
                      style={{ borderColor: '#E2E8F0' }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${action.color}12`, color: action.color }}
                      >
                        <Icon size={18} />
                      </div>
                      <span className="font-semibold text-sm" style={{ color: '#374151' }}>{action.label}</span>
                    </a>
                  )
                })}
              </div>

              {/* Note */}
              <div className="mt-6 p-4 rounded-xl text-xs" style={{ background: 'rgba(0,119,204,0.06)', color: '#0077CC' }}>
                <strong>Note:</strong> This is a read-only demo dashboard. Full authentication and live data integration available on request.
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
