import { useMemo } from 'react'
import { motion } from 'framer-motion'
import MOCK_DATA from '../MOCK_DATA.json'
import { 
  CalendarCheck, 
  Clock, 
  CheckCircle2, 
  XCircle,
  TrendingUp,
  AlertTriangle,
  Users,
  Target
} from 'lucide-react'
import { StatCard, StatusChip, RiskBadge, AnimatedCounter, WorkloadRow, WorkloadLegend } from '../components'

export function DashboardPage({ leaves = [] }) {
  // Use mock data if no leaves prop provided
  const data = leaves.length > 0 ? leaves : MOCK_DATA

  // Calculate metrics from data
  const total = data.length
  const pending = data.filter(l => l.status === 'pending').length
  const approved = data.filter(l => l.status === 'approved').length
  const rejected = data.filter(l => l.status === 'rejected').length

  const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0

  // Calculate workload by team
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

  // Calculate overall risk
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

  // Recent activity (last 5)
  const recentLeaves = [...data]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const stats = [
    { title: 'Total Requests', value: total, color: 'indigo', icon: CalendarCheck },
    { title: 'Pending', value: pending, color: 'amber', icon: Clock },
    { title: 'Approved', value: approved, color: 'emerald', icon: CheckCircle2 },
    { title: 'Rejected', value: rejected, color: 'rose', icon: XCircle }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Visual Dashboard</h1>
        <p className="text-gray-500 mt-1">Comprehensive analytics and insights on leave patterns</p>
      </div>

      {/* Risk Alert Banner */}
      {overallRisk === 'high' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 rounded-2xl p-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">Risk Alert: High Workload</h3>
                <RiskBadge level="high" />
              </div>
              <p className="text-gray-600 mb-3">
                Approvals this week may impact delivery timelines. {highRiskTeams.length} team{highRiskTeams.length > 1 ? 's are' : ' is'} above 60% capacity.
              </p>
              <div className="flex flex-wrap gap-2">
                {highRiskTeams.map(t => (
                  <span key={t.team} className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium">
                    {t.team}: {Math.round(((t.pending + t.approved) / t.capacity) * 100)}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Approval Rate Card */}
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Approval Rate</h2>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="relative pt-8 pb-4">
            <div className="flex items-end justify-center gap-2">
              <AnimatedCounter value={approvalRate} />
              <span className="text-5xl font-bold text-gray-900">%</span>
              <span className="text-gray-500 mb-2">approved</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Approved</span>
              <span className="font-medium text-emerald-600">{approved} requests</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Rejected</span>
              <span className="font-medium text-rose-600">{rejected} requests</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${approvalRate}%` }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Overall Risk Card */}
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Workload Risk</h2>
            <RiskBadge level={overallRisk} showLabel={false} />
          </div>
          
          <div className="relative pt-4 pb-4">
            <div className="flex items-end justify-center gap-2">
              <AnimatedCounter value={overallRiskPercent} />
              <span className="text-5xl font-bold text-gray-900">%</span>
              <span className="text-gray-500 mb-2">utilization</span>
            </div>
          </div>

          <div className="space-y-3 mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Total Team Capacity</span>
              <span className="font-medium text-gray-900">{totalCapacity} members</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Leave Impact</span>
              <span className="font-medium text-gray-900">{overallUtilization} leaves</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallRiskPercent}%` }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className={`h-full rounded-full ${
                  overallRisk === 'high' ? 'bg-gradient-to-r from-rose-500 to-orange-500' :
                  overallRisk === 'medium' ? 'bg-gradient-to-r from-amber-500 to-yellow-500' :
                  'bg-gradient-to-r from-emerald-500 to-teal-500'
                }`}
              />
            </div>
          </div>

          <div className="mt-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500">
              Risk threshold: High ≥60%, Medium 40-59%, Low &lt;40%
            </p>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Insights</h2>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 bg-indigo-50 rounded-xl">
              <p className="text-xs text-indigo-600 font-medium mb-1">Most Active Team</p>
              <p className="text-lg font-bold text-indigo-900">
                {workloadByTeam.sort((a, b) => (b.pending + b.approved) - (a.pending + a.approved))[0]?.team || 'N/A'}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl">
              <p className="text-xs text-emerald-600 font-medium mb-1">Most Common Type</p>
              <p className="text-lg font-bold text-emerald-900 capitalize">
                {Object.entries(
                  data.reduce((acc, l) => {
                    acc[l.type] = (acc[l.type] || 0) + 1
                    return acc
                  }, {})
                ).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl">
              <p className="text-xs text-amber-600 font-medium mb-1">Awaiting Action</p>
              <p className="text-lg font-bold text-amber-900">{pending} requests</p>
            </div>
          </div>
        </div>
      </div>

      {/* Workload by Team */}
      <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Team Workload Analysis</h2>
            <p className="text-sm text-gray-500">Pending vs approved leaves by team</p>
          </div>
          <WorkloadLegend />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workloadByTeam.map((team, index) => (
            <WorkloadRow key={team.team} {...team} index={index} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>

        <div className="space-y-4">
          {recentLeaves.map((leave, index) => (
            <motion.div
              key={leave.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-indigo-600">
                    {leave.user.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{leave.user}</p>
                  <p className="text-sm text-gray-500">{leave.from} → {leave.to}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusChip status={leave.type} size="sm" />
                <StatusChip status={leave.status} size="sm" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

