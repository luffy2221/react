import React, { useState } from 'react'


// import Section1 from './components/Section1/Section1.jsx'
// import Section2 from './components/Section2/Section2.jsx'

const App = () => {
  // console.log("7:33");
  // const users = [
  //   {
  //     img: 'https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     intro: 'lorem bbsf skjfbf kjsdfdhf hanish jdsb sdabsdu uawehssdh',
  //     color:'red',
  //     tag:'hello'
  //   },
  //   {
  //     img: 'https://images.unsplash.com/photo-1752170080622-18196de87763?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
  //     intro: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, minus.',
  //     color:'blue',
  //     tag:'Underserved'
  //   },
  //   {
  //     img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
  //     intro: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, minus. jabfjkfb sjdfgdhsg ',
  //     color:'Green',
  //     tag:'UnderBanked'
  //   },
  //   {
  //     img: 'https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //     intro: 'lorem bbsf skjfbf kjsdfdhf hanish jdsb sdabsdu uawehssdh',
  //     color:'yellow',
  //     tag:'hello'
  //   },
  //   {
  //     img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
  //     intro: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, minus. jabfjkfb sjdfgdhsg ',
  //     color:'orange',
  //     tag:'UnderBanked'
  //   },
  //   {
  //     img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
  //     intro: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, minus. jabfjkfb sjdfgdhsg ',
  //     color:'pink',
  //     tag:'UnderBanked'
  //   },
  // ]
  
  // const [title , setTitle]  = useState('')
  // const [input , setInput]  = useState('')

  // const [task, setTask] = useState([])

  // const handleSubmit = (e) =>{
  //   e.preventDefault()

  //   const copyTask = [...task];

  //   copyTask.push({title,input})

  //   setTask(copyTask)

  //   console.log(task);
    
  //   setTitle('')
  //   setInput('')
  // }

  // const deleteNote = (idx) =>{
  //   const copyTask = [...task]
  //   copyTask.splice(idx,1)
  //   setTask(copyTask)
  // }


  // return (
  //   <div className='min-h-screen bg-black text-white'>
  //     <div className='mx-auto flex max-w-[1500px] flex-col gap-8 p-4 md:p-8 lg:flex-row lg:items-start lg:gap-10 lg:p-10'>
  //       <div className='w-full lg:w-[42%]'>
  //         <h2 className='mb-5 text-3xl font-bold text-white'>Add Notes</h2>
  //         <form
  //           className='flex w-full flex-col gap-4 rounded-2xl border border-white/80 bg-black p-4 sm:p-5 lg:p-5'
  //           onSubmit={(e) => {
  //             handleSubmit(e)
  //           }}
  //         >
  //           <input
  //             type="text"
  //             onChange={(e) => {
  //               setTitle(e.target.value)
  //             }}
  //             placeholder='Enter Notes Heading'
  //             value={title}
  //             className='h-12 w-full rounded-xl border border-white/80 bg-black px-4 text-base text-white placeholder:text-white/80 outline-none'
  //           />
  //           <textarea
  //             type="text"
  //             onChange={(e) => {
  //               setInput(e.target.value)
  //             }}
  //             placeholder='Write Details'
  //             value={input}
  //             className='h-28 w-full rounded-xl border border-white/80 bg-black px-4 py-3 text-base text-white placeholder:text-white/80 outline-none resize-none'
  //           ></textarea>

  //           <button
  //             type='submit'
  //             className='h-12 w-full active:scale-75 rounded-xl bg-white text-base font-medium text-black transition hover:opacity-90'
  //           >
  //             Add Note
  //           </button>
  //         </form>
  //       </div>

  //       <div className='w-full lg:w-[58%]'>
  //         <div className='rounded-[26px] bg-[#0f1d2d] p-4 sm:p-6 lg:p-6'>
  //           <h2 className='mb-5 text-3xl font-bold text-white'>Your Notes</h2>
  //           <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
  //             {task.map((elem, idx) => (
  //               <div
  //                 key={idx}
  //                 className=" relative flex aspect-[3/4] flex-col bg-cover rounded-2xl px-4 py-8"
  //                 style={{
  //                   backgroundImage:
  //                     "url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')",
  //                 }}
  //               >
                  
  //                 <div>
  //                   <h3 className="text-xl font-bold text-black">{elem.title}</h3>
  //                   <h3 className="mt-2 text-black">{elem.input}</h3>
  //                 </div>
  //                 <button onClick={() =>{
  //                   deleteNote(idx)
  //                 }} className=' w-full py-1 cursor-pointer active:scale-95 text-sm mt-auto rounded bg-red-400 text-black'>Delete</button>
  //               </div>
  //             ))}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // )







  
}

export default App
