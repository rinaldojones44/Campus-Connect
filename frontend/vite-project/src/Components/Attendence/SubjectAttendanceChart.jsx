import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import api from '../../Services/app'
import { ATTENDANCE_THRESHOLD } from './attendanceConstants'

const getSubjectLines = (subject) => {
  const words = String(subject).split(/\s+/)
  const lines = []
  let currentLine = ''

  words.forEach((word) => {
    if (currentLine && `${currentLine} ${word}`.length > 14) {
      lines.push(currentLine)
      currentLine = word
    } else {
      currentLine = currentLine ? `${currentLine} ${word}` : word
    }
  })

  if (currentLine) lines.push(currentLine)
  if (lines.length <= 3) return lines

  return [lines[0], lines[1], `${lines[2].slice(0, 11)}...`]
}

const SubjectAxisTick = ({ x, y, payload }) => {
  const subjectLines = getSubjectLines(payload.value)

  return (
    <g transform={`translate(${x},${y + 8})`}>
      <title>{payload.value}</title>
      <text textAnchor="middle" fill="#64748B" fontSize={10}>
        {subjectLines.map((line, index) => (
          <tspan key={`${line}-${index}`} x={0} dy={index === 0 ? 0 : 12}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  )
}

const SubjectTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null

  const subject = payload[0].payload

  return (
    <div className="rounded-xl border border-[#E5E0D8] bg-white p-3 text-xs shadow-lg">
      <p className="mb-2 max-w-56 font-bold text-[#701F32]">{subject.subject}</p>
      <p className="text-slate-600">Present hours: {subject.totalPresentHours}</p>
      <p className="text-slate-600">Absent hours: {subject.totalAbsentHours}</p>
      <p className="text-slate-600">Conducted hours: {subject.totalConductedHours}</p>
      <p className="mt-2 font-semibold text-slate-800">
        Attendance: {subject.percentage == null ? 'Not recorded' : `${subject.percentage}%`}
      </p>
    </div>
  )
}

const SubjectAttendanceChart = ({ semesters, semestersLoading, semestersError }) => {
  const [selectedSemester, setSelectedSemester] = useState('')
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (semesters.length === 0) {
      setSelectedSemester('')
      return
    }

    setSelectedSemester((currentSemester) => (
      semesters.some(({ semester }) => String(semester) === currentSemester)
        ? currentSemester
        : String(semesters[0].semester)
    ))
  }, [semesters])

  useEffect(() => {
    let isMounted = true

    if (!selectedSemester) {
      setAttendanceRecords([])
      setLoading(false)
      setError('')
      return () => {
        isMounted = false
      }
    }

    const loadSemesterRecords = async() => {
      setLoading(true)
      setError('')

      try {
        const response = await api.get(
          `/campus/attendance/student/${encodeURIComponent(selectedSemester)}`
        )

        if (!Array.isArray(response.data)) {
          throw new Error('The semester attendance response was not a list.')
        }

        if (isMounted) setAttendanceRecords(response.data)
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
            requestError.message ||
            'Unable to load subject attendance.'
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadSemesterRecords()

    return () => {
      isMounted = false
    }
  }, [selectedSemester])

  const subjects = useMemo(() => {
    const subjectTotals = new Map()

    attendanceRecords.forEach((record) => {
      const subjectName = record.subject?.trim() || 'Unknown subject'
      const hours = Number(record.classHours ?? 0)

      if (!Number.isFinite(hours)) return

      const totals = subjectTotals.get(subjectName) || {
        subject: subjectName,
        totalPresentHours: 0,
        totalAbsentHours: 0,
        totalConductedHours: 0,
      }

      if (record.status === 'Present') {
        totals.totalPresentHours += hours
        totals.totalConductedHours += hours
      } else if (record.status === 'Absent') {
        totals.totalAbsentHours += hours
        totals.totalConductedHours += hours
      }

      subjectTotals.set(subjectName, totals)
    })

    return Array.from(subjectTotals.values()).map((subject) => ({
      ...subject,
      percentage: subject.totalConductedHours > 0
        ? Math.round((subject.totalPresentHours / subject.totalConductedHours) * 10000) / 100
        : null,
    }))
  }, [attendanceRecords])

  const noAvailableSemesters = !semestersLoading && !semestersError && semesters.length === 0

  return (
    <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#701F32] sm:text-2xl">
            Subject-wise Attendance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Compare attendance performance across your subjects
          </p>
        </div>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
          Select semester
          <select
            value={selectedSemester}
            onChange={(event) => setSelectedSemester(event.target.value)}
            disabled={semestersLoading || Boolean(semestersError) || semesters.length === 0}
            className="min-w-44 rounded-lg border border-[#E5E0D8] bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-[#701F32] disabled:bg-slate-50"
          >
            {semesters.length === 0 && <option value="">No semesters available</option>}
            {semesters.map(({ semester }) => (
              <option key={semester} value={String(semester)}>
                Semester {semester}
              </option>
            ))}
          </select>
        </label>
      </div>

      {semestersLoading ? (
        <div className="flex h-72 items-center justify-center text-sm font-medium text-slate-500">
          Loading available semesters...
        </div>
      ) : semestersError ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700">
          {semestersError}
        </div>
      ) : noAvailableSemesters ? (
        <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 text-center text-sm text-slate-500">
          No attendance records are available yet.
        </div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700">
          {error}
        </div>
      ) : loading ? (
        <div className="flex h-72 items-center justify-center text-sm font-medium text-slate-500">
          Loading subject attendance...
        </div>
      ) : attendanceRecords.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 text-center text-sm text-slate-500">
          No subject attendance records were found for Semester {selectedSemester}.
        </div>
      ) : (
        <>
          <div className="h-80 w-full sm:h-[22rem]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjects}
                margin={{ top: 24, right: 12, bottom: 8, left: 4 }}
              >
                <CartesianGrid stroke="#E8E4DF" strokeDasharray="3 5" vertical={false} />
                <XAxis
                  dataKey="subject"
                  tick={<SubjectAxisTick />}
                  interval={0}
                  tickLine={false}
                  axisLine={{ stroke: '#D8D2CA' }}
                  height={64}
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
                <Tooltip content={<SubjectTooltip />} />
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
                <Bar dataKey="percentage" radius={[5, 5, 0, 0]} maxBarSize={48}>
                  {subjects.map((subject) => (
                    <Cell
                      key={subject.subject}
                      fill={
                        subject.percentage != null && subject.percentage >= ATTENDANCE_THRESHOLD
                          ? '#701F32'
                          : '#DC2626'
                      }
                    />
                  ))}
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
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          {subjects.length > 0 && subjects.every((subject) => subject.percentage == null) && (
            <p className="mt-2 text-center text-xs text-slate-500">
              Attendance percentages are unavailable because no conducted hours were recorded.
            </p>
          )}
        </>
      )}
    </section>
  )
}

export default SubjectAttendanceChart
