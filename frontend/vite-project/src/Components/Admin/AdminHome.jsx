import AdminContext from './AdminContext'
import { useContext } from 'react'
import AdminDashboard from './AdminDashboard'
import {
    BarChart,
    PieChart,
    Pie,
    Bar,
    XAxis,
    YAxis,
    Cell,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts'


const AdminHome = () => {

    const {departmentStats , students , professors , studentStatusStats, batchStudents } = useContext(AdminContext)

   const colors = {
    Active: "#701F32",
    Graduated: "#C5A059",
    Discontinue: "#A7A7A7"
};

  return (

    <AdminDashboard>

        <div className="min-h-full bg-[#FAF8F5] p-4 sm:p-6 lg:p-8">

          <header className="mb-6">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#64748B]">
              <span>Admin</span>
              <span aria-hidden="true">&gt;</span>
              <span className="text-[#701F32]">Dashboard</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-[#64748B]">A quick overview of campus records.</p>
          </header>

        <section aria-label="Campus statistics" className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">Total Number of Students <span className="mt-2 block text-3xl font-bold text-[#701F32]">{students.length}</span></p>
        
        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">No of Students Graduated <span className="mt-2 block text-3xl font-bold text-[#701F32]">{students.filter(student => student.status==="Graduated").length}</span></p>
    
        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">No of Students Discontinue <span className="mt-2 block text-3xl font-bold text-[#701F32]">{students.filter(student => student.status==="Discontinue").length}</span></p>
    
        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">No of Students Active <span className="mt-2 block text-3xl font-bold text-[#701F32]">{students.filter(student => student.status==="Active").length}</span></p>

        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">Total Number of Professors <span className="mt-2 block text-3xl font-bold text-[#701F32]">{professors.length}</span></p>

        <p className="rounded-lg border border-[#E5E0D8] bg-white p-5 text-sm font-medium text-[#64748B] shadow-sm">No of Professors Active <span className="mt-2 block text-3xl font-bold text-[#701F32]">{professors.filter(professors => professors.status==="Active").length}</span></p>
        </section>

    
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
    <section className="w-full min-w-0 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:p-5">

        <h2 className="text-base font-semibold text-[#1E293B]">Students by Department</h2>
    
      <div className="mt-4 h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">

        <BarChart data={departmentStats} margin={{ top: 8, right: 8, bottom: 40, left: 4 }}>

            <CartesianGrid stroke="#E5E0D8" strokeDasharray="3 3" vertical={false}/>

            <XAxis dataKey="department" height={55} angle={-30} textAnchor="end" interval={0} tick={{fill:'#64748B',fontSize:10}} axisLine={false} tickLine={false}/>

            <YAxis allowDecimals={false} width={32} tick={{fill:'#64748B',fontSize:11}} axisLine={false} tickLine={false}/>

            <Tooltip contentStyle={{borderColor:'#E5E0D8',borderRadius:'8px',color:'#1E293B'}}/>

            <Legend verticalAlign="top" height={30}/>

            <Bar dataKey="count" name="Students" fill="#701F32" radius={[5,5,0,0]}/>


        </BarChart>

      </ResponsiveContainer>
     </div>
      </section>

      <section className="w-full min-w-0 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:p-5">
        <h2 className="text-base font-semibold text-[#1E293B]">Student Status</h2>

        <div className="mt-4 h-[320px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 8, right: 12, bottom: 36, left: 12 }}>
              <Pie
                data={studentStatusStats}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="45%"
                outerRadius="55%"
                label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
              >
                {studentStatusStats.map((student, index)=>(
                  <Cell
                    key={student.status}
                    fill={colors[student.status]}
                  />
                ))}
              </Pie>
              <Tooltip/>
              <Legend
                align="center"
                verticalAlign="bottom"
                wrapperStyle={{ width: '100%' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
      
    </div>

    <section className="min-w-0 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:p-5 mt-10" >

       <h2 className="text-base font-semibold text-[#1E293B]">Year Wise Students Total</h2>

      <div className="mt-4 h-[300px] w-full">

        <ResponsiveContainer width="100%" height="100%" >

        <BarChart data={batchStudents}>

            <CartesianGrid stroke="#E5E0D8" strokeDasharray="3 3" vertical={false}/>

            <XAxis dataKey="batch" tick={{fill:'#64748B',fontSize:12}} axisLine={false} tickLine={false}/>

            <YAxis allowDecimals={false} tick={{fill:'#64748B',fontSize:12}} axisLine={false} tickLine={false}/>

            <Tooltip contentStyle={{borderColor:'#E5E0D8',borderRadius:'8px',color:'#1E293B'}}/>

            <Legend/>

            <Bar dataKey="count" name="Total" fill="#701F32" radius={[5,5,0,0]}/>


        </BarChart>

      

      </ResponsiveContainer>




      </div>

     
    </section>
 
 </div>
    </AdminDashboard>
 
    )
}

export default AdminHome