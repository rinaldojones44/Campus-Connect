import { useMemo } from 'react'
import { ATTENDANCE_THRESHOLD } from './attendanceConstants'

const getAttendanceStatus = (percentage) => {
  if (percentage == null) return 'Not recorded'
  return percentage >= ATTENDANCE_THRESHOLD ? 'Safe' : 'Shortage'
}

const SemesterAttendanceBreakdown = ({ attendance, loading, error }) => {
  const sortedAttendance = useMemo(
    () => [...attendance].sort((first, second) => Number(first.semester) - Number(second.semester)),
    [attendance]
  )

  return (
    <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5">
        <h2 className="text-xl font-extrabold tracking-tight text-[#701F32] sm:text-2xl">
          Semester-wise Attendance Breakdown
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Review your attendance hours and requirement status by semester
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm font-medium text-slate-500">
          Loading semester breakdown...
        </div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700">
          {error}
        </div>
      ) : sortedAttendance.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 px-4 py-12 text-center text-sm text-slate-500">
          No semester attendance records are available yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E0D8] text-xs font-bold uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-4 py-3">Semester</th>
                <th scope="col" className="px-4 py-3">Total conducted hours</th>
                <th scope="col" className="px-4 py-3">Present hours</th>
                <th scope="col" className="px-4 py-3">Absent hours</th>
                <th scope="col" className="px-4 py-3">Attendance</th>
                <th scope="col" className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedAttendance.map((semester) => {
                const status = getAttendanceStatus(semester.percentage)
                const statusStyle = status === 'Safe'
                  ? 'bg-green-50 text-green-700 ring-green-200'
                  : status === 'Shortage'
                    ? 'bg-red-50 text-red-700 ring-red-200'
                    : 'bg-slate-100 text-slate-600 ring-slate-200'

                return (
                  <tr
                    key={semester.semester}
                    className="border-b border-slate-100 text-sm text-slate-700 last:border-0"
                  >
                    <th scope="row" className="whitespace-nowrap px-4 py-4 font-semibold text-slate-800">
                      Semester {semester.semester}
                    </th>
                    <td className="px-4 py-4">{semester.totalConductedHours}</td>
                    <td className="px-4 py-4">{semester.totalPresentHours}</td>
                    <td className="px-4 py-4">{semester.totalAbsentHours}</td>
                    <td className="px-4 py-4 font-medium">
                      {semester.percentage == null ? 'Not recorded' : `${semester.percentage}%`}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default SemesterAttendanceBreakdown
