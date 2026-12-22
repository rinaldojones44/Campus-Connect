import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import {
    ChevronRight,
    CloudUpload,
    Download,
    FileSpreadsheet,
    GraduationCap,
    Info,
    Users,
} from 'lucide-react'
import api from '../../Services/app'
import AdminDashboard from './AdminDashboard'
import toast from 'react-hot-toast'
import { showWarningToast } from '../../utils/toastNotifications'

const AdminImportData = () => {

    const[dataType,setDataType]=useState("")
    const[file,setFile] = useState(null)
    const [validationErrors, setValidationErrors] = useState({
        invalidFields: [],
        duplicate: [],
        invalidPhoneNumber: [],
    })

   

    const handleStudentData = ()=>{

        setDataType("student")
        setValidationErrors({ invalidFields: [], duplicate: [], invalidPhoneNumber: [] })

 }

    const handleProfessorData = ()=>{
        setDataType("professor")
        setValidationErrors({ invalidFields: [], duplicate: [], invalidPhoneNumber: [] })
       
    }

    const fileHandler = async(e)=>{


    try{
      e.preventDefault()
      
        if(!file){
            return showWarningToast("Please upload a file")
            
        }

        if(!file.name.toLowerCase().endsWith(".xlsx")){

            return showWarningToast("Upload a excel file")

        }

        if(file.size> 5 * 1024 * 1024){
            return showWarningToast("File Size must me less than 5MB")
        }

        const formData  = new FormData

        formData.append("file",file)

       let endpoint 

        if(dataType==="student"){

             endpoint = '/campus/studentData/dataUpload'
             
        }
        else  if(dataType==="professor"){

             endpoint = '/campus/professorData/dataUpload'
        }

         

         const response=await api.post(endpoint,formData)

         console.log("Data",response.data)
         console.log(formData)

         setValidationErrors({ invalidFields: [], duplicate: [], invalidPhoneNumber: [] })

         toast.success("File uploaded and Data Saved")


    //    console.log(formData.get("file"))
    }

    catch(error){
        console.log(error.message)
        console.log(error.response?.data)
        console.log("Backend message:",error.response?.data?.message)
        
        const data = error.response?.data
        if(data?.invalidRows || data?.invalidFields || data?.duplicate || data?.invalidPhoneNumber){
            setValidationErrors({
                invalidFields: data.invalidFields || data.invalidRows || [],
                duplicate: data.duplicate || [],
                invalidPhoneNumber: data.invalidPhoneNumber || [],
            })
        }
    }
        

      

    }

    console.log(dataType)

   
    
    return (
        <AdminDashboard>
            <div className="min-h-full bg-[#FAF8F5] text-[#1E293B]">
                <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                <header className="mb-7">
                    <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#64748B]">
                        <span>Admin</span>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span className="text-[#701F32]">Import Data</span>
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#1E293B] sm:text-[28px]">
                        Import Data
                    </h1>
                    <p className="mt-1.5 text-sm text-[#64748B]">
                        Upload and manage academic records in bulk.
                    </p>
                </header>

                <form onSubmit={fileHandler} className="space-y-5">
                    <section className="rounded-xl border border-[#E5E0D8] bg-white p-5 sm:p-6">
                        <h2 className="text-base font-semibold text-[#1E293B]">Select data type</h2>
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={handleStudentData}
                                aria-pressed={dataType === 'student'}
                                className={`flex min-h-[88px] items-center gap-3 rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] ${
                                    dataType === 'student'
                                        ? 'border-[#701F32] bg-[#F7E9EC]'
                                        : 'border-[#E5E0D8] bg-white hover:bg-[#FAF8F5]'
                                }`}
                            >
                                <span
                                    className={`grid size-10 shrink-0 place-items-center rounded-lg ${
                                        dataType === 'student'
                                            ? 'bg-white text-[#701F32]'
                                            : 'bg-white text-[#64748B]'
                                    }`}
                                >
                                    <GraduationCap size={21} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                                <span>
                                    <span className="block text-sm font-medium text-[#1E293B]">Students</span>
                                    <span className="mt-1 block text-xs text-[#64748B]">
                                        Import student records.
                                    </span>
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={handleProfessorData}
                                aria-pressed={dataType === 'professor'}
                                className={`flex min-h-[88px] items-center gap-3 rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] ${
                                    dataType === 'professor'
                                        ? 'border-[#701F32] bg-[#F7E9EC]'
                                        : 'border-[#E5E0D8] bg-white hover:bg-[#FAF8F5]'
                                }`}
                            >
                                <span
                                    className={`grid size-10 shrink-0 place-items-center rounded-lg ${
                                        dataType === 'professor'
                                            ? 'bg-white text-[#701F32]'
                                            : 'bg-white text-[#64748B]'
                                    }`}
                                >
                                    <Users size={20} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                                <span>
                                    <span className="block text-sm font-medium text-[#1E293B]">Professors</span>
                                    <span className="mt-1 block text-xs text-[#64748B]">
                                        Import professor records.
                                    </span>
                                </span>
                            </button>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 border-t border-[#E5E0D8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h3 className="text-sm font-medium text-[#1E293B]">Excel template</h3>
                                <p className="mt-1 text-xs text-[#64748B]">Use the required file format.</p>
                            </div>
                            <button
                                type="button"
                                className="inline-flex min-h-9 items-center justify-center gap-2 self-start rounded-lg border border-[#701F32] px-3.5 text-xs font-medium text-[#701F32] transition-colors hover:bg-[#F7E9EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] sm:self-auto"
                            >
                                <Download size={15} aria-hidden="true" />
                                Template
                            </button>
                        </div>

                        <div className="mt-5">
                            <label
                                htmlFor="import-file"
                                className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#701F32]/40 bg-[#FAF8F5] px-4 py-8 text-center transition-colors hover:bg-[#F7E9EC] sm:min-h-[240px]"
                            >
                                <span className="mb-3 grid size-12 place-items-center rounded-full bg-[#F7E9EC] text-[#701F32]">
                                    <CloudUpload size={24} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                                <span className="text-sm font-medium text-[#1E293B]">
                                    Drag and drop your Excel file
                                </span>
                                <span className="mt-1 text-xs text-[#64748B]">or browse files</span>
                                <span className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#701F32] px-4 text-xs font-medium text-white transition-colors hover:bg-[#581827]">
                                    <FileSpreadsheet size={15} aria-hidden="true" />
                                    Browse files
                                </span>
                                <span className="mt-3 text-[11px] text-[#64748B]">
                                    Supported format: .xlsx · Maximum file size: 5 MB
                                </span>
                                {file && (
                                    <span className="mt-2 max-w-full truncate text-xs font-medium text-[#701F32]">
                                        {file.name}
                                    </span>
                                )}
                            </label>
                            <input
                                id="import-file"
                                className="sr-only"
                                type="file"
                                aria-label="Choose an Excel file"
                                onChange={(e)=>{
                                    setFile(e.target.files[0])
                                    setValidationErrors({ invalidFields: [], duplicate: [], invalidPhoneNumber: [] })
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-5 flex min-h-11 w-full items-center justify-center rounded-lg bg-[#701F32] px-4 text-sm font-medium text-white transition-colors hover:bg-[#581827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={!file || !dataType}
                        >
                            {dataType === 'student' ? "Import Students" : dataType==="professor"? "Import Professors" :"Import Data"}
                        </button>
                    </section>

                    <aside className="rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                            <Info size={18} className="mt-0.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                            
                            <div>
                                
                                <h2 className="text-sm font-medium text-[#1E293B]">Import guidelines</h2>
                                <ul className="mt-2 grid gap-1.5 text-xs leading-5 text-[#64748B] sm:grid-cols-2">
                                    <li>Use the correct Excel template.</li>
                                    <li>Fill in all required fields.</li>
                                    <li>Avoid duplicate register numbers.</li>
                                    <li>Correct validation errors before importing.</li>
                                    {validationErrors.invalidFields.length > 0 && (
                                        <li>Invalid fields (rows): {validationErrors.invalidFields.join(", ")}</li>
                                    )}
                                    {validationErrors.duplicate.length > 0 && (
                                        <li>Duplicate rows: {validationErrors.duplicate.join(", ")}</li>
                                    )}
                                    {validationErrors.invalidPhoneNumber.length > 0 && (
                                        <li>Invalid phone number rows: {validationErrors.invalidPhoneNumber.join(", ")}</li>
                                    )}
                                </ul>
                            
                            </div>
                                
                        </div>
                    </aside>
                </form>
                </div>
            </div>
        </AdminDashboard>
    )
}

export default AdminImportData