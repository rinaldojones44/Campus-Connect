import MaterialContext from './MaterialContext'
import { useContext, useState } from 'react'
import { BookOpen, ExternalLink, FileText, Search, UserRound } from 'lucide-react'
import AuthContext from '../AuthContext'


const Material = () => {
  const {material , myMaterial} = useContext(MaterialContext)
  const[search,setSearch] = useState("")

 

  const filterMaterial = material.filter((item)=>

     item.title.toLowerCase().includes(search.toLowerCase()) || 
        item.department.toLowerCase().includes(search.toLowerCase())
  )

  

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
            <BookOpen size={23} strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">Study Materials</h1>
            <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Explore academic resources shared by your professors.</p>
          </div>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-4 shadow-sm sm:p-5">
          <label htmlFor="material-search" className="sr-only">Search by material title or department</label>
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#701F32]" aria-hidden="true" />
            <input
              id="material-search"
              type="text"
              placeholder="Search by material title or department..."
              onChange={(e)=>setSearch(e.target.value)}
              className="h-12 w-full rounded-lg border border-[#E5E0D8] bg-white pl-11 pr-4 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
            />
          </div>
        </section>

        <section className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filterMaterial.map((item)=>(
              <article
                key={item._id}
                className="flex h-full min-w-0 flex-col rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
                    <FileText size={21} aria-hidden="true" />
                  </span>
                  <span className="max-w-[65%] break-words rounded-md bg-[#F8F7F4] px-2.5 py-1 text-right text-xs font-medium text-[#6B7280]">
                    {item.department}
                  </span>
                </div>

                <div className="mt-4 min-w-0 flex-1">
                  <h2 className="break-words text-base font-semibold leading-6 text-[#252525]">{item.title}</h2>
                  <p className="mt-1 break-words text-sm text-[#6B7280]">{item.subject}</p>
                </div>

                <div className="mt-4 border-t border-[#E5E0D8] pt-4">
                  <div className="flex items-start gap-2.5">
                    <UserRound size={17} className="mt-0.5 shrink-0 text-[#701F32]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Uploaded by</p>
                      <p className="mt-0.5 break-words text-sm font-medium text-[#252525]">
                        Prof.{item.uploadedBy?.name || 'Unknown'}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={item.file}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                >
                  <BookOpen size={17} aria-hidden="true" />
                  View Material
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Material