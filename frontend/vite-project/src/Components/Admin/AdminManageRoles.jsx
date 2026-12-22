import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, Pencil, Search, Users } from 'lucide-react'
import AdminContext from './AdminContext'
import AdminDashboard from './AdminDashboard'
import toast from 'react-hot-toast'

const AdminManageRoles = () => {

    const {getUsers , users , updateRole}  =  useContext(AdminContext)

    const[isEditOpen , setEditOpen] = useState(false)
    const[editId,setEditId]  = useState(null)
    const[newRole,setNewRole] = useState("")
    const[search,setSearch] = useState("")
    const[currentPage , setCurrentPage] = useState(1)

    console.log(currentPage)
   
    const usersPerPage = 10

    const startIndex = (currentPage-1)*10

    const endIndex = startIndex+usersPerPage

    

    // const[selectRole,setSelectRole] = useState("")
   

    useEffect(()=>{
        getUsers()
    },[])

    const handleEditRole = (user)=>{

        setEditId(user._id)
        setNewRole(user.role)
        setEditOpen(true)
           
    }

   

    

    const handleClose = ()=>{

        setEditId(null)
        setEditOpen(false)
    }

    const handleRole = async()=>{
     
        try{
        

        await updateRole(editId,newRole)

        toast.success("Role Changed Successfully")

        handleClose()

        
        }
    catch(error){
        console.log(error.message)
        toast.error("Failed to update Role")
    }

    }

    const filteredUsers = users.filter((user)=>{
        return user.name.toLowerCase().includes(search.toLowerCase()) || user.registerNumber.includes(search.toLowerCase()) 
    })

    const paginatedPages = filteredUsers.slice(startIndex,endIndex)


  return (
    <AdminDashboard>
    <div className="min-h-full w-full bg-[#F8F7F4] px-4 py-8 sm:px-6 lg:bg-slate-100 lg:px-8">
      <div className="w-full">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Manage Roles</h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Manage user accounts and access permissions.
          </p>
        </header>

        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="flex min-h-32 items-center gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Users size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Users</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{users.length}</p>
            </div>
          </article>
          <article className="flex min-h-32 items-center gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <GraduationCap size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Students</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {users.filter((user)=>user.role==="student").length}
              </p>
            </div>
          </article>
          <article className="flex min-h-32 items-center gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70 sm:col-span-2 lg:col-span-1">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <BookOpen size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Professors</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {users.filter((user)=>user.role==="professor").length}
              </p>
            </div>
          </article>
        </section>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70">
          <div className="p-5 sm:p-7">
            <h2 className="text-xl font-bold text-slate-900">Registered Users</h2>
            <div className="relative mt-5">
              <Search
                size={19}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                placeholder="Search users..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr className="border-y border-slate-200">
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-7">Name</th>
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-7">Register No.</th>
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-7">Role</th>
                  <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-7">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedPages.length===0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-500">
                      No users found
                    </td>
                  </tr>
                ) : paginatedPages.map((user)=>(
                  <tr key={user._id} className="transition-colors hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900 sm:px-7">{user.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600 sm:px-7">{user.registerNumber}</td>
                    <td className="px-6 py-4 sm:px-7">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${user.role === "student" ? "bg-green-100 text-green-800" : "bg-brand-50 text-brand-700"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right sm:px-7">
                      <button
                        onClick={()=>handleEditRole(user)}
                        className="inline-flex items-center gap-2 rounded-xl border border-brand-600 bg-white px-3.5 py-2 text-sm font-medium text-brand-600 transition hover:bg-brand-50 focus:outline-none focus:ring-4 focus:ring-brand-100"
                      >
                        <Pencil size={15} aria-hidden="true" />
                        Edit Role
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:hidden">
            {paginatedPages.length === 0 ? (
              <p className="rounded-xl border border-[#E5E0D8] bg-white p-4 text-center text-sm text-slate-500 md:col-span-2">
                No users found
              </p>
            ) : paginatedPages.map((user)=>(
              <article key={user._id} className="min-w-0 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white p-4 shadow-sm">
                <header className="flex min-w-0 items-start gap-3 border-b border-[#E5E0D8] pb-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6E8EC] text-lg font-semibold text-[#701F32]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-sm font-bold text-slate-900">{user.name}</h2>
                    <p className="mt-1 break-all text-xs text-slate-500">{user.registerNumber}</p>
                  </div>
                </header>
                <div className="grid grid-cols-2 gap-3 border-b border-[#E5E0D8] py-4">
                  {user.email && (
                    <div className="col-span-2 min-w-0">
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="mt-1 break-all text-sm text-slate-900">{user.email}</p>
                    </div>
                  )}
                  {user.department && (
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">Department</p>
                      <p className="mt-1 break-words text-sm text-slate-900">{user.department}</p>
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Current Role</p>
                    <span className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${user.role === "student" ? "bg-green-100 text-green-800" : "bg-[#F6E8EC] text-[#701F32]"}`}>
                      {user.role}
                    </span>
                  </div>
                </div>
                <footer className="pt-4">
                  <button
                    onClick={()=>handleEditRole(user)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#701F32] bg-white px-3.5 py-2 text-sm font-medium text-[#701F32] hover:bg-[#F6E8EC] focus:outline-none focus:ring-4 focus:ring-[#F6E8EC]"
                  >
                    <Pencil size={15} aria-hidden="true" />
                    Edit Role
                  </button>
                </footer>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="text-sm text-slate-500">
              Showing {paginatedPages.length === 0 ? 0 : startIndex + 1}–{startIndex + paginatedPages.length} of {filteredUsers.length} users
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={()=>setCurrentPage(currentPage-1)}
                className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                Previous
              </button>
              <button
                onClick={()=>setCurrentPage(currentPage+1)}
                className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Next
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {isEditOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
            <div className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">Edit User Role</h2>
              <label htmlFor="edit-user-role" className="mt-6 block text-sm font-medium text-slate-700">
                Select Role
              </label>
              <select
                id="edit-user-role"
                value={newRole}
                onChange={(e)=>setNewRole(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
              >
                <option value="student">Student</option>
                <option value="professor">Professor</option>
              </select>
              <div className="mt-7 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <button
                  onClick={handleClose}
                  className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRole}
                  className="min-h-11 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-200"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </AdminDashboard>
  )
}

export default AdminManageRoles