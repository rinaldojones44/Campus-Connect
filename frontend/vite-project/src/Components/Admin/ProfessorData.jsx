import React, { useContext, useEffect, useMemo, useState } from 'react'
import AdminContext, { DEPARTMENT_OPTIONS } from './AdminContext'
import AdminDashboard from './AdminDashboard'
import toast from 'react-hot-toast'
import { Loader2, Pencil, Plus, X } from 'lucide-react'

const ProfessorData = () => {
  const { getProfessorsData, professors, createProfessor, updateProfessorData, updateProfessorStatus } = useContext(AdminContext)
  const [status, setStatus] = useState('Active')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isStatusEditOpen, setStatusEditOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [professorName, setProfessorName] = useState('')
  const [registerNumber, setRegisterNumber] = useState('')
  const [department, setDepartment] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [address, setAddress] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const[editStatus , setEditStatus] = useState(null)

  const initialAddForm = {
    professorName: '',
    registerNumber: '',
    department: '',
    degree: '',
    phoneNumber: '',
    address: '',
  }

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [addForm, setAddForm] = useState(initialAddForm)
  const [addTouched, setAddTouched] = useState({})
  const [isAdding, setIsAdding] = useState(false)

  const getAddProfessorErrors = (form) => {
    const errors = {}
    const trimmedName = form.professorName.trim()
    const trimmedRegister = form.registerNumber.trim()
    const trimmedDepartment = form.department.trim()
    const trimmedDegree = form.degree.trim()
    const trimmedPhone = form.phoneNumber.trim()
    const trimmedAddress = form.address.trim()

    if (!trimmedName) {
      errors.professorName = 'Professor name is required'
    }

    if (!trimmedRegister) {
      errors.registerNumber = 'Register number is required'
    } else if (
      professors.some(
        (professor) =>
          String(professor.registerNumber || '').trim().toLowerCase() ===
          trimmedRegister.toLowerCase()
      )
    ) {
      errors.registerNumber = 'Register number already exists'
    }

    if (!trimmedDepartment) {
      errors.department = 'Department is required'
    }

    if (!trimmedDegree) {
      errors.degree = 'Degree is required'
    }

    if (!trimmedPhone) {
      errors.phoneNumber = 'Phone number is required'
    } else if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number'
    }

    if (!trimmedAddress) {
      errors.address = 'Address is required'
    }

    return errors
  }

  const addErrors = getAddProfessorErrors(addForm)
  const isAddFormValid = Object.keys(addErrors).length === 0

  const openAddModal = () => {
    setAddForm(initialAddForm)
    setAddTouched({})
    setIsAddOpen(true)
  }

  const closeAddModal = () => {
    if (isAdding) return
    setIsAddOpen(false)
    setAddForm(initialAddForm)
    setAddTouched({})
  }

  const handleAddFieldChange = (field, value) => {
    const nextValue =
      field === 'phoneNumber' ? value.replace(/\D/g, '').slice(0, 10) : value
    setAddForm((prev) => ({ ...prev, [field]: nextValue }))
    setAddTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleAddBlur = (field) => {
    setAddTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleCreateProfessor = async (event) => {
    event.preventDefault()
    if (isAdding) return

    setAddTouched({
      professorName: true,
      registerNumber: true,
      department: true,
      degree: true,
      phoneNumber: true,
      address: true,
    })

    if (!isAddFormValid) return

    try {
      setIsAdding(true)
      await createProfessor({
        professorName: addForm.professorName.trim(),
        registerNumber: addForm.registerNumber.trim(),
        department: addForm.department.trim(),
        degree: addForm.degree.trim(),
        phoneNumber: addForm.phoneNumber.trim(),
        address: addForm.address.trim(),
      })
      toast.success('Professor added successfully')
      setIsAddOpen(false)
      setAddForm(initialAddForm)
      setAddTouched({})
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to add professor')
    } finally {
      setIsAdding(false)
    }
  }

  const usersPerPage = 10

  

  const filteredProfessors = useMemo(() => professors.filter((professor) => {
    const matchesSearch = [
      professor.professorName,
      professor.department,
      professor.registerNumber,
      professor.phoneNumber,
      professor.address,
    ].some((value) => String(value || '').toLowerCase().includes(search.toLowerCase()))

    return matchesSearch && (statusFilter === 'All' || professor.status === statusFilter)
  }), [professors, search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredProfessors.length / usersPerPage))
  const paginatedProfessors = filteredProfessors.slice((currentPage - 1) * usersPerPage, currentPage * usersPerPage)

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  const handleEdit = (professor) => {
    setEditId(professor._id)
    setProfessorName(professor.professorName)
    setRegisterNumber(professor.registerNumber)
    setDepartment(professor.department)
    setPhoneNumber(professor.phoneNumber)
    setAddress(professor.address)
    setIsEditOpen(true)
  }

  const handleClose = () => {
    setEditId(null)
    setIsEditOpen(false)
    setStatusEditOpen(false)
  }

  const handleUpdate = async (event) => {
    event.preventDefault()

    try {
      await updateProfessorData(editId, {
        professorName,
        department,
        registerNumber,
        phoneNumber,
        address,
      })
      toast.success('Data Updated Successfully')
      handleClose()
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to update data')
    }
  }

  const openStatusEdit = (professor) => {
    setEditStatus(professor.registerNumber)
    setStatus(professor.status)
    setStatusEditOpen(true)
  }

  const handleStatusEdit = async (event) => {
    event.preventDefault()

    try {
      await updateProfessorStatus(editStatus, status)
      toast.success('Status Updated Successfully')
      handleClose()
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to update status')
    }
  }

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
    setCurrentPage(1)
  }

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value)
    setCurrentPage(1)
  }

  return (
    <AdminDashboard>
    <div className="min-h-full bg-[#F8F7F4] p-4 sm:p-6 lg:bg-[#FAF8F5] lg:p-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#64748B]">
            <span>Admin</span>
            <span aria-hidden="true">&gt;</span>
            <span className="text-[#701F32]">Professor Data</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">Professor Data</h1>
          <p className="mt-1 text-sm text-[#64748B]">View and manage academic professor records.</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-md bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#581827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] sm:self-auto"
        >
          <Plus size={18} aria-hidden="true" />
          Add Professor
        </button>
      </header>

      <section className="mb-5 flex flex-col items-stretch gap-3 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="w-full max-w-xl">
          <input
            value={search}
            onChange={handleSearchChange}
            className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] outline-none placeholder:text-[#64748B] focus:border-[#701F32] focus:ring-2 focus:ring-[#701F32]/15"
            placeholder="Search by Name, Register Number, Department, Phone or Address"
          />
        </div>
        <label className="flex flex-col items-start gap-2 text-sm font-medium text-[#64748B] sm:flex-row sm:items-center">
          Status
          <select
            value={statusFilter}
            onChange={handleStatusFilterChange}
            className="min-h-11 w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] outline-none focus:border-[#701F32] focus:ring-2 focus:ring-[#701F32]/15 sm:w-auto"
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Resigned">Resigned</option>
          </select>
        </label>
      </section>

      <section className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm">
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead className="bg-[#F7E9EC] text-[#701F32]">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">S.No</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Professor Name</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Department</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Register Number</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Phone Number</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Address</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {paginatedProfessors.map((professor, index) => (
                <tr key={professor._id} className="transition-colors hover:bg-[#FAF8F5]">
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-[#1E293B]">
                    {(currentPage - 1) * usersPerPage + index + 1}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-[#1E293B]">{professor.professorName}</td>
                  <td className="px-4 py-3.5 text-sm text-[#64748B]">{professor.department}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#64748B]">{professor.registerNumber}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#64748B]">{professor.phoneNumber}</td>
                  <td className="max-w-56 px-4 py-3.5 text-sm text-[#64748B]">{professor.address}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      professor.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {professor.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleEdit(professor)}
                      className="mr-2 rounded-md border border-[#701F32] bg-white px-3 py-2 text-xs font-semibold text-[#701F32] transition-colors hover:bg-[#F7E9EC]"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openStatusEdit(professor)}
                      className="rounded-md bg-[#701F32] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#581827]"
                    >
                      Edit Status
                    </button>
                  </td>
                </tr>
              ))}
              {paginatedProfessors.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-4 py-8 text-center text-sm text-[#64748B]">No professor records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:hidden">
          {paginatedProfessors.length === 0 && (
            <p className="rounded-xl border border-[#E5E0D8] bg-white p-4 text-center text-sm text-[#64748B] md:col-span-2">
              No professor records found.
            </p>
          )}
          {paginatedProfessors.map((professor) => (
            <article key={professor._id} className="min-w-0 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white p-4 shadow-sm">
              <header className="flex min-w-0 items-start gap-3 border-b border-[#E5E0D8] pb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6E8EC] text-lg font-semibold text-[#701F32]">
                  {professor.professorName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="break-words text-sm font-bold text-[#1E293B]">{professor.professorName}</h2>
                  <p className="mt-1 break-all text-xs text-[#64748B]">{professor.registerNumber}</p>
                  <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    professor.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {professor.status}
                  </span>
                </div>
              </header>
              <div className="grid grid-cols-2 gap-3 border-b border-[#E5E0D8] py-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Department</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{professor.department}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Degree</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{professor.degree}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Phone Number</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{professor.phoneNumber}</p>
                </div>
                <div className="col-span-2 min-w-0">
                  <p className="text-xs text-[#64748B]">Address</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{professor.address}</p>
                </div>
              </div>
              <footer className="grid grid-cols-2 gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => handleEdit(professor)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#701F32] bg-white px-3 py-2 text-xs font-semibold text-[#701F32] hover:bg-[#F7E9EC]"
                >
                  <Pencil size={15} aria-hidden="true" />
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => openStatusEdit(professor)}
                  className="min-h-11 rounded-md bg-[#701F32] px-3 py-2 text-xs font-semibold text-white hover:bg-[#581827]"
                >
                  Edit Status
                </button>
              </footer>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8] px-4 py-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="min-h-11 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="self-center text-sm text-[#64748B]">Page {currentPage} of {totalPages}</span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={currentPage === totalPages}
              className="min-h-11 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {isAddOpen && (
        <section>
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-professor-modal-title"
              className="max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#C5A059] pb-3">
                <div>
                  <h2 id="add-professor-modal-title" className="text-xl font-bold text-[#1E293B]">
                    Add Professor
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Enter professor details to create a new record.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeAddModal}
                  disabled={isAdding}
                  aria-label="Close modal"
                  className="rounded-md p-1.5 text-[#64748B] transition-colors hover:bg-[#FAF8F5] hover:text-[#1E293B] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleCreateProfessor} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="add-professor-name" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Professor Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-professor-name"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.professorName}
                      onChange={(event) => handleAddFieldChange('professorName', event.target.value)}
                      onBlur={() => handleAddBlur('professorName')}
                      placeholder="Enter professor name"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.professorName && addErrors.professorName && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.professorName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-professor-register" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Register Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-professor-register"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.registerNumber}
                      onChange={(event) => handleAddFieldChange('registerNumber', event.target.value)}
                      onBlur={() => handleAddBlur('registerNumber')}
                      placeholder="Enter register number"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.registerNumber && addErrors.registerNumber && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.registerNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-professor-department" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Department <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="add-professor-department"
                      required
                      disabled={isAdding}
                      value={addForm.department}
                      onChange={(event) => handleAddFieldChange('department', event.target.value)}
                      onBlur={() => handleAddBlur('department')}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    >
                      <option value="" disabled>Select the department</option>
                      {DEPARTMENT_OPTIONS.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    {addTouched.department && addErrors.department && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.department}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-professor-degree" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Degree <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-professor-degree"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.degree}
                      onChange={(event) => handleAddFieldChange('degree', event.target.value)}
                      onBlur={() => handleAddBlur('degree')}
                      placeholder="e.g., Ph.D., M.Sc."
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.degree && addErrors.degree && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.degree}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="add-professor-phone" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-professor-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      disabled={isAdding}
                      value={addForm.phoneNumber}
                      onChange={(event) => handleAddFieldChange('phoneNumber', event.target.value)}
                      onBlur={() => handleAddBlur('phoneNumber')}
                      placeholder="10-digit Indian mobile number"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.phoneNumber && addErrors.phoneNumber && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.phoneNumber}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="add-professor-address" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Address <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="add-professor-address"
                      rows={3}
                      required
                      disabled={isAdding}
                      value={addForm.address}
                      onChange={(event) => handleAddFieldChange('address', event.target.value)}
                      onBlur={() => handleAddBlur('address')}
                      placeholder="Enter full address"
                      className="w-full resize-y rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.address && addErrors.address && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.address}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col-reverse justify-end gap-2 border-t border-[#E5E0D8] pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeAddModal}
                    disabled={isAdding}
                    className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] transition-colors hover:bg-[#F7E9EC] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!isAddFormValid || isAdding}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#581827] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isAdding ? (
                      <>
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus size={16} aria-hidden="true" />
                        Add Professor
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {isEditOpen && (
        <section>
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6">
              <h2 className="mb-5 border-b border-[#C5A059] pb-3 text-xl font-bold text-[#1E293B]">Edit professor</h2>
              <form onSubmit={handleUpdate} className="space-y-3">
                <input
                  type="text"
                  required
                  value={professorName}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  placeholder="Professor Name"
                  onChange={(event) => setProfessorName(event.target.value)}
                />
                <input
                  type="text"
                  required
                  value={department}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  placeholder="Professor Department"
                  onChange={(event) => setDepartment(event.target.value)}
                />
                <input
                  type="text"
                  required
                  value={registerNumber}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  placeholder="Professor Register Number"
                  onChange={(event) => setRegisterNumber(event.target.value)}
                />
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={phoneNumber}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  placeholder="Professor Phone Number"
                  onChange={(event) => setPhoneNumber(event.target.value)}
                />
                <input
                  type="text"
                  required
                  value={address}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  placeholder="Professor Address"
                  onChange={(event) => setAddress(event.target.value)}
                />
                <div className="flex flex-col-reverse justify-end gap-2 pt-2 sm:flex-row">
                  <button type="button" onClick={handleClose} className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Cancel</button>
                  <button type="submit" className="min-h-11 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#581827]">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {isStatusEditOpen && (
        <section>
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6">
              <h2 className="mb-5 border-b border-[#C5A059] pb-3 text-xl font-bold text-[#1E293B]">Edit Status</h2>
              <form onSubmit={handleStatusEdit} className="space-y-4">
                <select
                  value={status}
                  className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  onChange={(event) => setStatus(event.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Resigned">Resigned</option>
                </select>
                <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
                  <button type="button" onClick={handleClose} className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Cancel</button>
                  <button type="submit" className="min-h-11 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#581827]">Update Status</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}
    </div>
    </AdminDashboard>
  )
}

export default ProfessorData