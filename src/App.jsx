import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, LeavePage, AnalyzerPage, DashboardPage } from './pages'
import { LayoutDashboard, CalendarCheck, BarChart3, PieChart, Menu, X } from 'lucide-react'

/**
 * Leave Management System - Frontend
 * 
 * API Integration:
 * - GET /api/leaves → List all leaves
 * - POST /api/leaves → Submit new leave
 * - POST /api/leaves/:id/approve → Approve leave
 */

// API Base URL - uses Vite proxy in development
const API_BASE = '/api'

// Navigation items
const navItems = [
  { id: 'home', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leaves', label: 'Leave Management', icon: CalendarCheck },
  { id: 'analyzer', label: 'Workload Analyzer', icon: BarChart3 },
  { id: 'dashboard', label: 'Visual Dashboard', icon: PieChart }
]

function App() {
  const [leaves, setLeaves] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [approvingId, setApprovingId] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Fetch leaves on mount
  useEffect(() => {
    fetchLeaves()
  }, [])

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [successMessage])

  const fetchLeaves = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await fetch(`${API_BASE}/leaves`)
      const data = await response.json()
      
      if (data.success) {
        setLeaves(data.data)
      } else {
        setError(data.error || 'Failed to fetch leaves')
      }
    } catch (err) {
      setError('Failed to connect to server. Make sure backend is running.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmitLeave = async (formData) => {
    try {
      setIsSubmitting(true)
      const response = await fetch(`${API_BASE}/leaves`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      const data = await response.json()

      if (data.success) {
        setLeaves(prev => [data.leave, ...prev])
        setSuccessMessage(
          data.leave.status === 'approved' 
            ? `Leave request approved! (Auto-approved: ≤2 days)`
            : 'Leave request submitted successfully!'
        )
      } else {
        setError(data.error || 'Failed to submit leave')
      }
    } catch (err) {
      setError('Failed to submit leave request')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleApprove = async (id) => {
    try {
      setApprovingId(id)
      const response = await fetch(`${API_BASE}/leaves/${id}/approve`, {
        method: 'POST'
      })
      const data = await response.json()

      if (data.success) {
        setLeaves(prev => 
          prev.map(leave => 
            leave.id === id ? { ...leave, status: 'approved' } : leave
          )
        )
        setSuccessMessage('Leave request approved!')
      } else {
        setError(data.error || 'Failed to approve leave')
      }
    } catch (err) {
      setError('Failed to approve leave request')
    } finally {
      setApprovingId(null)
    }
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            leaves={leaves} 
            onNavigate={handleNavigate} 
          />
        )
      case 'leaves':
        return (
          <LeavePage
            leaves={leaves}
            isLoading={isLoading}
            error={error}
            onRefresh={fetchLeaves}
            onSubmitLeave={handleSubmitLeave}
            onApprove={handleApprove}
            approvingId={approvingId}
            isSubmitting={isSubmitting}
            successMessage={successMessage}
          />
        )
      case 'analyzer':
        return <AnalyzerPage leaves={leaves} />
      case 'dashboard':
        return <DashboardPage leaves={leaves} />
      default:
        return (
          <Home 
            leaves={leaves} 
            onNavigate={handleNavigate} 
          />
        )
    }
  }

  const CurrentIcon = navItems.find(n => n.id === currentPage)?.icon || LayoutDashboard

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <CalendarCheck className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900">Leave Management</h1>
                <p className="text-xs text-gray-500">HR Dashboard</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentPage === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                      ${isActive 
                        ? 'bg-indigo-50 text-indigo-600' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                )
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-100 bg-white"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = currentPage === item.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                        ${isActive 
                          ? 'bg-indigo-50 text-indigo-600' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <p>Leave Management System v1.0</p>
            <p className="hidden sm:block">Powered by React + Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
