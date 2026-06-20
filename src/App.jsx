import React, { useState } from 'react'

function App() {

  const [dark,setDark]=useState(false);

  const handleDarkTheme = ()=>{
    setDark(!dark);
    if(dark){
     document.documentElement.classList.remove("dark")
    }else{
      document.documentElement.classList.add("dark")
    }
    

    document.documentElement.classList.add("theme-transition");

    window.setTimeout(()=>{
      document.documentElement.classList.remove("theme-transition");
    },300)
  }
  return (
    // root div 
    <div className='min-w-screen flex items-center justify-center  h-screen bg-gradient-to-br from-indigo-50 via-pink-50 to-yellow-50 dark:from-gray-900 dark:via-purple-900 dark:to-black'>
       {/* main div  */}
       <div className='min-w-xl bg-white/70 shadow-2xl rounded-3xl p-10 transition transform hover:scale-[1.01] dark:bg-[#071124]/70 dark:backdrop-blur-3xl'>
          {/* div1 */}
          <div className='flex items-center justify-between'>
             <div>
              <h1 className='text-3xl font-extrabold text-slate-900 dark:text-white'>Dark Mode Toggle</h1>
              <p className='mt-1 text-sm text-slate-600 dark:text-slate-300'>Beutiful , animated and begginer friendly</p>
             </div>

             <div className='text-5xl transition-all transform duration-500' aria-hidden> {dark?'🌙':'☀️'}</div>
          </div>

           {/* div2  */}
          <div className='mt-8 flex justify-between'>
             {/* 1 */}
             <div>
               <div className='text-sm text-slate-500 dark:text-slate-300'>Current Theme</div>
               <div className='mt-2 text-slate-900 font-semibold text-2xl dark:text-white'>
                
                {dark?'Dark Mode Enabled':'Light Mode Enabled'}
               </div>
               <div className='text-sm text-slate-500 mt-2 dark:text-slate-400'>
                Click the big toggle to switch the themes with smooth animations.
               </div>
             </div>

             {/* 2  */}
             <div>
               <button className='w-28 h-14 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full shadow-lg py-1 px-2'
                onClick={handleDarkTheme}>
                <div>
                  <div className={`bg-white dark:bg-slate-900 w-10 h-10 rounded-full text-xl flex justify-center items-center transform transition-all duration-300 ${dark?'ml-auto rotate-12':'ml-0 -rorate-6'}`}>
                    {dark?'🌙':'☀️'}
                  </div>
                </div>
               </button>
             </div>
          </div>

          {/* div3  */}
          <div className='text-sm text-slate-500 mt-8 dark:text-slate-400'>
            Tip:Use this component to learn React's <code>useState</code> , conditional rendering and tailwind theming .
          </div>
       </div>
    </div>
  )
}

export default App