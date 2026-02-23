import { FilePenLineIcon, PencilIcon, PlusIcon, Trash2Icon, UploadCloudIcon, XIcon } from 'lucide-react'
import { dummyResumeData } from '../assets/assets'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const colors = ['#22c55e', '#a855f7', '#3b82f6', '#ec4899', '#ef4444']

  const [allResume, setallResume] = useState([])
  const [showCreateResume, setshowCreateResume] = useState(false)
  const [showUploadResume, setshowUploadResume] = useState(false)

  const [title, setTitle] = useState('')
  const [resume, setResume] = useState(null)
  const [editResumeId, setEditResumeId] = useState('')

  const navigate = useNavigate()

  const loadAllResumes =async () =>{
    setallResume(dummyResumeData)
  }

const uploadResume = async (event) =>{
  event.preventDefault()
  setshowUploadResume(false)
  navigate('/app/builder/res123')
}

  const createResume = async(event)=>{
    event.preventDefault()
    setshowCreateResume(false)
    navigate('/app/builder/res123')
  }

  const editTitle = async (event) =>{
    event.preventDefault()
  }

  const deleteResume = async (resumeId) =>{
   const confirm = window.confirm('Are you sure you want to delete this resume?')
   if(confirm){
    setallResumes(prev => prev.filter(resume => resume._id !== resumeId))
   }
  }

  useEffect(()=>{
    loadAllResumes()
  },[])

  return (
    <div>
        <div className='max-w-7xl mx-auto px-4 py-8'>
          <p className='text-2x1 font-medium mb-6 bg-gradient-to-r from-slate-600 to-slate-700 bg-clip-text text-transparent sm:hidden'> Welcome, Sachin sabari</p>

              <div className='flex gap-4'>
                  <button onClick={()=> setshowCreateResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600
                  border border-dashed border-slate-300 group hover:border-green-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>

<PlusIcon className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-green-300 to-green-500 text-white rounded-full' />
<p className='text-sm group-hover:text-green-600 transition-all duration-300'>Create Resume</p>

                  </button>


                  <button  onClick={()=> setshowUploadResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600
                  border border-dashed border-slate-300 group hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>

<UploadCloudIcon className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-blue-300 to-blue-500 text-white rounded-full' />
<p className='text-sm group-hover:text-blue-600 transition-all duration-300'>Upload Existing</p>

                  </button>
             </div>

<hr className='border-slate-300 my-6 sm:w-[305px]' />

<div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>

  {allResume.map((resume,index)=>{
        const baseColor = colors[index % colors.length]

        return(
<button
  key={index}
  onClick={()=> navigate(`/app/builder/${resume._id}`)} className='group relative px-8 py-14 text-white font-medium rounded-md hover:shadow-lg active:scale-95 transition-all'
  style={{
    background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,
    borderColor: baseColor + '40'
  }}
>
  <FilePenLineIcon
    className='size-7 group-hover:scale-105 transition-all'
    style={{ color: baseColor }}
  />

  <p
    className='text-sm group-hover:scale-105 transition-all px-2 text-center'
    style={{ color: baseColor }}
  >
    {resume.title}
  </p>

  <p
    className='absolute bottom-1 text-[11px] transition-all duration-300 px-2 text-center'
    style={{ color: baseColor + '90' }}
  >
    Updated on {new Date(resume.updatedAt).toLocaleDateString()}
  </p>

  <div onClick={e =>e.stopPropagation()}className='absolute top-1 right-1 hidden group-hover:flex items-center'>
    <Trash2Icon onClick= {()=>{deleteResume(resume._id)}}className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors' />
    <PencilIcon onClick={()=>{setEditResumeId(resume._id); setTitle(resume.title)}} className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors' />
  </div>
</button>

        )
  })}

</div>


  {showCreateResume && (
        <form onSubmit={createResume} onClick={()=>setshowCreateResume(false)} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'>

            <div  onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                <h2 className='text-xl font-bold mb-4'>Create a Resume</h2>
                <input onChange={(e)=>setTitle(e.target.value)} type='text'placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-green-600 ring-green-600' required/>

                <button className='w-full py-2 bg-green-600 text-white rounded hover:bg-slate-700 transition-colors'>Create Resume</button>

                <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setshowCreateResume(false); setTitle('')}}/>
                  
            </div> 


        </form>
      )
  }
       {showUploadResume && (

        <form onSubmit={uploadResume} onClick={()=>setshowUploadResume(false)} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacuty-50 z-10 flex items-center justify-center'>

            <div  onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                <h2 className='text-xl font-bold mb-4'>Upload Resume</h2>
                <input onChange={(e)=>setTitle(e.target.value)} type='text'placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-green-600 ring-green-600' required/>
                  <div>
                    <label htmlFor='resume-input' className='block text-sm text-slate-700'>
                      Select resume file
                      <div className='flex flex-col items-center justify-center gap-2 border group text-slate-400 border-slate-400  border-dashed rounded-md p-4 py-10 my-4 hover:border-green-500 hover:text-green-700 cursor-pointer transition-colors'>
                        {resume ? (
                          <p className='text-green-700'>{resume.name}</p>
                        ) : (
                          <>
                          <UploadCloudIcon className="size-14 stroke-1" />
                          </>
                        )}
                      </div>

                    </label>
                    <input type='file' id='resume-input'accept='.pdf' hidden onChange={(e)=>setResume(e.target.files[0])}/>
                  </div>
                <button className='w-full py-2 bg-green-600 text-white rounded hover:bg-slate-700 transition-colors'>Upload Resume</button>

                <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setshowUploadResume(false); setTitle('')}}/>
                  
            </div> 


        </form>

           )

       }
              {editResumeId && (
        <form onSubmit={editTitle} onClick={()=>setEditResumeId('')} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'>

            <div  onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
                <h2 className='text-xl font-bold mb-4'>Edit Resume title</h2>
                <input onChange={(e)=>setTitle(e.target.value)} type='text'placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 focus:border-green-600 ring-green-600' required/>

                <button className='w-full py-2 bg-green-600 text-white rounded hover:bg-slate-700 transition-colors'>Update</button>

                <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setEditResumeId(''); setTitle('')}}/>
                  
            </div> 


        </form>
      )
    }



        </div>
    </div>
  )
}

export default Dashboard