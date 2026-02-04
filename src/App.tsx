import { useState } from 'react'
import './App.css'

function App() {
const [count, setCount] = useState<number>(0);
const handleAdd = () => {
return setCount((prev) => prev + 1)
}
const handleSub = () => {
return setCount((prev) => prev - 1)
}
  return (
    <>
      <div className='w-screen h-screen flex items-center justify-center bg-gray-800 backdrop-blur-lg overflow-x-hidden'>
        <div className='w-240 h-160  flex flex-col items-center justify-center  bg-gray-400 backdrop-blur-lg rounded-3xl border-0.5 shadow-xs overflow-x-hidden'>
          <h1 className="font-bold font-['Poppins','sans-serif'] text-5xl p-5 text-white">Counter App</h1>
          <div className='w-150 h-60 felx-col items-center justify-center rounded-3xl'>

            <h2 className='w-110 mx-16 px-46 py-2  text-white text-5xl'>{count}</h2>
            <div className=' w-150 h-50 flex items-center justify-between  rounded-3xl'>
              <button className='bg-blue-500 text-white px-15 py-5 rounded-lg mx-5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' onClick={handleAdd}>ADD</button>
              <button className='bg-red-500 text-white px-13 py-5 rounded-lg mx-5 text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition duration-200' onClick={handleSub}>Subtract</button>
            </div>

          </div>
        </div>


      </div>
    </>
  )
}

export default App
