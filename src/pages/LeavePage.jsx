import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Plus, RefreshCw, CalendarDays } from 'lucide-react'
import { LeaveItem, PrimaryButton, StatCard, PageSkeleton, EmptyState } from '../components'

export function LeavePage({ 
  leaves = [], 
  isLoading = false, 
  error = null,
  onRefresh,
  onSubmitLeave,
  onApprove,
  approvingId,
  isSubmitting,
  successMessage 
}) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    user: '',
    email: '',
    team: '',
    from: '',
    to: '',
    type: 'casual'
  })
  const [formError, setFormError] = useState('')

  const pendingCount = leaves.filter(l => l.status === 'pending').length
  const approvedCount = leaves.filter(l => l.status === 'approved').length

  const stats = [
    { title: 'Total Requests', value: leaves.length, color: 'indigo', icon: CalendarDays },
    { title: 'Pending', value: pendingCount, color: 'amber', icon: Calendar },
    { title: 'Approved', value: approvedCount, color: 'emerald', icon: Calendar }
  ]

  // Sort leaves: pending first, then by date
  const sortedLeaves = [...leaves].sort((a, b) => {
    if (a.status === 'pending' && b.status !== 'pending') return -1
    if (a.status !== 'pending' && b.status === 'pending') return 1
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.user || !formData.from || !formData.to) {
      setFormError('Please fill in all required fields')
      return
    }

    if (new Date(formData.from) > new Date(formData.to)) {
      setFormError('From date must be before or equal to To date')
      return
    }

    onSubmitLeave(formData)
    setFormData({
      user: '',
      email: '',
      team: '',
      from: '',
      to: '',
      type: 'casual'
    })
    setShowForm(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
          <p className="text-gray-500 mt-1">Review and manage employee leave requests</p>
        </div>
        <div className="flex gap-3">
          <PrimaryButton variant="secondary" onClick={onRefresh}>
            <RefreshCw className="w-4 h-4" />
            Refresh
          </PrimaryButton>
          <PrimaryButton onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" />
            New Request
          </PrimaryButton>
        </div>
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl flex items-center justify-between"
          >
            <span>{error}</span>
            <button onClick={() => onRefresh()} className="text-rose-500 hover:text-rose-700">
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {/* Leave Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Submit Leave Request</h2>
              
              {formError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl mb-4">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.user}
                      onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@company.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Team
                    </label>
                    <input
                      type="text"
                      value={formData.team}
                      onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                      placeholder="e.g., Engineering"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Leave Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="casual">Casual Leave</option>
                      <option value="sick">Sick Leave</option>
                      <option value="vacation">Vacation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      From Date *
                    </label>
                    <input
                      type="date"
                      value={formData.from}
                      onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      To Date *
                    </label>
                    <input
                      type="date"
                      value={formData.to}
                      onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="bg-indigo-50 text-indigo-700 text-sm px-4 py-3 rounded-xl flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Leaves 2 days or shorter will be automatically approved
                </div>

                <div className="flex gap-3">
                  <PrimaryButton 
                    type="submit" 
                    loading={isSubmitting}
                    className="w-full md:w-auto"
                  >
                    Submit Request
                  </PrimaryButton>
                  <PrimaryButton 
                    type="button" 
                    variant="secondary"
                    onClick={() => setShowForm(false)}
                    className="w-full md:w-auto"
                  >
                    Cancel
                  </PrimaryButton>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leave List */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Leave Requests</h2>
        
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <PageSkeleton key={i} />
            ))}
          </div>
        ) : sortedLeaves.length === 0 ? (
          <EmptyState type="leaves" />
        ) : (
          <div className="space-y-4">
            {sortedLeaves.map((leave, index) => (
              <LeaveItem
                key={leave.id}
                leave={leave}
                index={index}
                onApprove={onApprove}
                isApproving={approvingId === leave.id}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
