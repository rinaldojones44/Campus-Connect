import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ATTENDANCE_THRESHOLD } from './attendanceConstants'

const renderAttendanceDot = ({ cx, cy, payload }) => {
  if (payload?.percentage == null || !Number.isFinite(cx) || !Number.isFinite(cy)) {
    return null
  }

  return (
    <circle
      key={payload.semester}
      cx={cx}
      cy={cy}
      r={5}
      fill={payload.percentage >= ATTENDANCE_THRESHOLD ? '#701F32' : '#DC2626'}
      stroke="#FFFFFF"
      strokeWidth={2}
    />
  )
}

const SemesterTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null

  const attendance = payload[0].payload

  return (
    <div className="rounded-xl border border-[#E5E0D8] bg-white p-3 text-xs shadow-lg">
      <p className="mb-2 font-bold text-[#701F32]">Semester {attendance.semester}</p>
      <p className="text-slate-600">Present hours: {attendance.totalPresentHours}</p>
      <p className="text-slate-600">Absent hours: {attendance.totalAbsentHours}</p>
      <p className="text-slate-600">Conducted hours: {attendance.totalConductedHours}</p>
      <p className="mt-2 font-semibold text-slate-800">
        Attendance: {attendance.percentage == null ? 'Not recorded' : `${attendance.percentage}%`}
      </p>
    </div>
  )
}

const SemesterAttendanceChart = ({ attendance, loading, error }) => {
  return (
    <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6">
        <h1 className="text-xl font-extrabold tracking-tight text-[#701F32] sm:text-2xl">
          Semester-wise Attendance Trend
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your academic attendance performance
        </p>
      </div>

      {loading ? (
        <div className="flex h-72 items-center justify-center text-sm font-medium text-slate-500">
          Loading semester attendance...
        </div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700">
          {error}
        </div>
      ) : attendance.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 text-center text-sm text-slate-500">
          No attendance records are available yet.
        </div>
      ) : (
        <>
          <div className="h-72 w-full sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={attendance}
                margin={{ top: 20, right: 16, bottom: 8, left: 4 }}
              >
                <CartesianGrid stroke="#E8E4DF" strokeDasharray="3 5" vertical={false} />
                <XAxis
                  dataKey="semester"
                  tickFormatter={(semester) => `Semester ${semester}`}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#D8D2CA' }}
                  minTickGap={12}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  tickFormatter={(percentage) => `${percentage}%`}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={48}
                />
                <Tooltip content={<SemesterTooltip />} />
                <ReferenceLine
                  y={ATTENDANCE_THRESHOLD}
                  stroke="#9A7540"
                  strokeDasharray="6 5"
                  label={{
                    value: `${ATTENDANCE_THRESHOLD}% requirement`,
                    position: 'insideTopRight',
                    fill: '#9A7540',
                    fontSize: 11,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="percentage"
                  stroke="#701F32"
                  strokeWidth={3}
                  connectNulls={false}
                  dot={renderAttendanceDot}
                  activeDot={{ r: 7, stroke: '#FFFFFF', strokeWidth: 2 }}
                >
                  <LabelList
                    dataKey="percentage"
                    position="top"
                    formatter={(percentage) => (
                      percentage == null ? '' : `${percentage}%`
                    )}
                    fill="#334155"
                    fontSize={11}
                    fontWeight={600}
                  />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </div>
          {attendance.every((semester) => semester.percentage == null) && (
            <p className="mt-2 text-center text-xs text-slate-500">
              Attendance percentages are unavailable because no conducted hours were recorded.
            </p>
          )}
        </>
      )}
    </section>
  )
}

export default SemesterAttendanceChart
