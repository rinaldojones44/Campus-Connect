import { useEffect, useMemo, useState } from 'react'
import { Clock3, CheckCircle2, TrendingUp, XCircle } from 'lucide-react'
import api from '../../Services/app'
import SemesterAttendanceChart from './SemesterAttendanceChart'
import SemesterAttendanceBreakdown from './SemesterAttendanceBreakdown'
import SubjectAttendanceChart from './SubjectAttendanceChart'
import { ATTENDANCE_THRESHOLD } from './attendanceConstants'

const AttendanceDashboard = () => {
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const loadSemesterAttendance = async() => {
      try {
        const response = await api.get('/campus/attendance/student/semester-wise')

        if (!Array.isArray(response.data)) {
          throw new Error('The semester attendance response was not a list.')
        }

        if (isMounted) setAttendance(response.data)
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
            requestError.message ||
            'Unable to load semester attendance.'
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadSemesterAttendance()

    return () => {
      isMounted = false
    }
  }, [])

  const sortedAttendance = useMemo(
    () => [...attendance].sort((first, second) => Number(first.semester) - Number(second.semester)),
    [attendance]
  )

  const attendanceTotals = useMemo(() => {
    const totals = sortedAttendance.reduce((currentTotals, semester) => ({
      totalConductedHours:
        currentTotals.totalConductedHours + Number(semester.totalConductedHours ?? 0),
      totalPresentHours:
        currentTotals.totalPresentHours + Number(semester.totalPresentHours ?? 0),
      totalAbsentHours:
        currentTotals.totalAbsentHours + Number(semester.totalAbsentHours ?? 0),
    }), {
      totalConductedHours: 0,
      totalPresentHours: 0,
      totalAbsentHours: 0,
    })

    return {
      ...totals,
      percentage: totals.totalConductedHours > 0
        ? Math.round((totals.totalPresentHours / totals.totalConductedHours) * 10000) / 100
        : null,
    }
  }, [sortedAttendance])

  const attendanceStatus = attendanceTotals.percentage == null
    ? 'Not recorded'
    : attendanceTotals.percentage >= ATTENDANCE_THRESHOLD
      ? 'Safe'
      : 'Shortage'

  const attendanceStatusStyle = attendanceStatus === 'Safe'
    ? 'bg-green-50 text-green-700'
    : attendanceStatus === 'Shortage'
      ? 'bg-red-50 text-red-700'
      : 'bg-slate-100 text-slate-600'

  const summaryCards = [
    {
      label: 'Total Conducted Hours',
      value: attendanceTotals.totalConductedHours.toLocaleString(),
      icon: Clock3,
      iconStyle: 'bg-brand-50 text-[#701F32]',
      valueStyle: 'text-[#701F32]',
    },
    {
      label: 'Total Present Hours',
      value: attendanceTotals.totalPresentHours.toLocaleString(),
      icon: CheckCircle2,
      iconStyle: 'bg-green-50 text-green-700',
      valueStyle: 'text-green-700',
    },
    {
      label: 'Total Absent Hours',
      value: attendanceTotals.totalAbsentHours.toLocaleString(),
      icon: XCircle,
      iconStyle: 'bg-red-50 text-red-700',
      valueStyle: 'text-red-700',
    },
    {
      label: 'Overall Attendance Percentage',
      value: attendanceTotals.percentage == null
        ? 'Not recorded'
        : `${attendanceTotals.percentage.toFixed(2)}%`,
      icon: TrendingUp,
      iconStyle: 'bg-amber-50 text-[#9A7540]',
      valueStyle: 'text-[#701F32]',
    },
  ]

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#701F32] sm:text-3xl">
            Attendance Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your academic attendance performance
          </p>
        </header>

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Summary cards are unavailable: {error}
          </p>
        )}

        <section
          aria-label="Overall attendance summary"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {summaryCards.map((card, index) => {
            const CardIcon = card.icon

            return (
              <article
                key={card.label}
                className="flex min-h-40 flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="max-w-48 text-xs font-semibold leading-5 text-slate-500">
                    {card.label}
                  </p>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${card.iconStyle}`}>
                    <CardIcon size={19} aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <p className={`text-2xl font-extrabold tracking-tight ${card.valueStyle}`}>
                    {loading ? 'Loading...' : error ? 'Unavailable' : card.value}
                  </p>

                  {index === 3 && !loading && !error && (
                    <>
                      <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${attendanceStatusStyle}`}>
                        {attendanceStatus}
                      </span>
                      <div
                        className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-label="Overall attendance percentage"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        {...(attendanceTotals.percentage == null
                          ? {}
                          : { 'aria-valuenow': attendanceTotals.percentage })}
                      >
                        {attendanceTotals.percentage != null && (
                          <div
                            className="h-full rounded-full bg-[#701F32] transition-[width]"
                            style={{
                              width: `${Math.min(Math.max(attendanceTotals.percentage, 0), 100)}%`,
                            }}
                          />
                        )}
                      </div>
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </section>

        <SemesterAttendanceChart
          attendance={sortedAttendance}
          loading={loading}
          error={error}
        />
        <SubjectAttendanceChart
          semesters={sortedAttendance}
          semestersLoading={loading}
          semestersError={error}
        />
        <SemesterAttendanceBreakdown
          attendance={sortedAttendance}
          loading={loading}
          error={error}
        />
      </div>
    </main>
  )
}

export default AttendanceDashboard