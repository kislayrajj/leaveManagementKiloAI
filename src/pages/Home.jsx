import { useMemo } from 'react'
import { motion } from 'framer-motion'
import MOCK_DATA from '../MOCK_DATA.json'
import { CalendarCheck, BarChart3, Sparkles, AlertTriangle, TrendingUp, Users } from 'lucide-react'
import { NavCard, StatCard, RiskBadge } from '../components'

export function Home({ leaves = [], onNavigate }) {
  // Use mock data if no leaves prop provided
  const data = leaves.length > 0 ? leaves : MOCK_DATA

  const pendingCount = data.filter(l => l.status === 'pending').length
  const approvedCount = data.filter(l => l.status === 'approved').length

  // Calculate workload risk
  const teams = [...new Set(data.map(l => l.team).filter(Boolean))]
  const teamCapacities = {
    'Engineering': 20,
    'QA': 10,
    'Design': 8,
    'Product': 6
  }

  const workloadByTeam = teams.map(team => {
    const teamLeaves = data.filter(l => l.team === team)
    const teamPending = teamLeaves.filter(l => l.status === 'pending').length
    const teamApproved = teamLeaves.filter(l => l.status === 'approved').length
    const capacity = teamCapacities[team] || 10
    
    return {
      team,
      pending: teamPending,
      approved: teamApproved,
      capacity
    }
  })

  const overallUtilization = workloadByTeam.reduce((acc, t) => acc + t.pending + t.approved, 0)
  const totalCapacity = workloadByTeam.reduce((acc, t) => acc + t.capacity, 0)
  const overallRiskPercent = Math.round((overallUtilization / totalCapacity) * 100)

  const getOverallRisk = (percent) => {
    if (percent >= 60) return 'high'
    if (percent >= 40) return 'medium'
    return 'low'
  }

  const overallRisk = getOverallRisk(overallRiskPercent)

  // Get high risk teams
  const highRiskTeams = workloadByTeam.filter(t => {
    const util = ((t.pending + t.approved) / t.capacity) * 100
    return util >= 60
  })

  const stats = [
    { title: 'Pending Requests', value: pendingCount, color: 'amber', icon: CalendarCheck },
    { title: 'Approved This Month', value: approvedCount, color: 'emerald', icon: TrendingUp },
    { title: 'Total Employees', value: 44, color: 'indigo', icon: Users },
    { title: 'Active Teams', value: teams.length, color: 'rose', icon: BarChart3 }
  ]

  const navCards = [
    {
      title: 'Leave Management',
      description: 'Review and manage employee leave requests, approve or reject applications.',
      icon: CalendarCheck,
      gradient: 'from-indigo-500 to-purple-600',
      onClick: () => onNavigate('leaves')
    },
    {
      title: 'Workload Analyzer',
      description: 'Analyze team availability and workload distribution across departments.',
      icon: BarChart3,
      gradient: 'from-emerald-500 to-teal-600',
      onClick: () => onNavigate('analyzer')
    },
    {
      title: 'Visual Dashboard',
      description: 'Comprehensive analytics and insights on leave patterns and trends.',
      icon: Sparkles,
      gradient: 'from-amber-500 to-orange-600',
      onClick: () => onNavigate('dashboard')
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl p-8 lg:p-12">
        <div className="absolute inset-0 bg-grid-indigo-100/50" />
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Manager</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl"
          >
            Manage your team's leave requests, analyze workload patterns, 
            and make data-driven decisions all in one place.
          </motion.p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            {...stat}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Navigation Cards */}
      <div>
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-gray-900 mb-6"
        >
          Quick Actions
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {navCards.map((card, index) => (
            <NavCard
              key={card.title}
              {...card}
              delay={0.4 + index * 0.1}
            />
          ))}
        </div>
      </div>

      {/* Risk Alert */}
      {overallRisk !== 'low' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className={`rounded-2xl p-6 ${
            overallRisk === 'high' 
              ? 'bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200'
              : 'bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
              overallRisk === 'high'
                ? 'bg-gradient-to-br from-rose-500 to-orange-500'
                : 'bg-gradient-to-br from-amber-500 to-yellow-500'
            }`}>
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {overallRisk === 'high' ? 'High Workload Risk Detected' : 'Elevated Workload Alert'}
                </h3>
                <RiskBadge level={overallRisk} />
              </div>
              <p className="text-gray-600 mb-3">
                {overallRisk === 'high' 
                  ? `⚠️ Approvals this week may impact delivery timelines. ${highRiskTeams.length} team${highRiskTeams.length > 1 ? 's are' : ' is'} above capacity threshold.`
                  : 'Some teams are approaching capacity. Review pending requests carefully.'
                }
              </p>
              {overallRisk === 'high' && (
                <div className="flex flex-wrap gap-2">
                  {highRiskTeams.map(t => (
                    <span 
                      key={t.team} 
                      className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium"
                    >
                      {t.team}: {Math.round(((t.pending + t.approved) / t.capacity) * 100)}%
                    </span>
                  ))}
                </div>
              )}
              <button
                onClick={() => onNavigate('analyzer')}
                className={`mt-4 px-4 py-2 rounded-lg font-medium text-sm ${
                  overallRisk === 'high'
                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                    : 'bg-amber-500 text-white hover:bg-amber-600'
                } transition-colors`}
              >
                View Workload Analysis →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Pending Requests Alert */}
      {pendingCount > 0 && overallRisk === 'low' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <CalendarCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Pending Approvals</h3>
              <p className="text-sm text-gray-600">You have {pendingCount} leave request{pendingCount > 1 ? 's' : ''} waiting for review</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('leaves')}
            className="px-4 py-2 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors"
          >
            Review Now
          </button>
        </motion.div>
      )}
    </motion.div>
  )
}
