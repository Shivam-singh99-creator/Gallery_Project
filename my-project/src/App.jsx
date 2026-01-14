import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setindex] = useState(1)
 const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=28`)
    setUserData(response.data)
    console.log(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-black text-lg absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2'>Loading......</h3>
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
              return <div key={idx}>
              <a href={elem.url}>
                <div className='h-40 w-44 flex flex-col items-center rounded-xl'>
                <img className='w-full h-40 object-cover rounded-xl py-2' loading='lazy'  src={`https://picsum.photos/id/${elem.id}/300/300`} alt="img" />
                <h2 className='font-bold text-sm text-black'>{elem.author}</h2>
              </div>
              </a>
              </div>
    })
  }
  return (
    <div className='bg-black h-screen'>

      <div className='text-gray-400 text-3xl px-6 py-4 flex flex-wrap gap-4'>
        {printUserData}
      </div>

      <div className='flex justify-center items-center p-10 gap-6'>
        <button onClick={() => {
            if(index > 1){
              setindex(index-1)
              setUserData([])
            }
        }
      } 
        style={{
          opacity: index == 1 ? 0.5 : 1
        }}
        className='text-black rounded h-9 w-17 border bg-blue-400 text-2xl font-semibold active:scale-95 cursor-pointer'>Prev</button>
        <h3>Page {index}</h3>
        <button onClick={() => {
            setUserData([])
              setindex(index+1)
              
        }}
        className='text-black rounded h-9 w-17 border bg-blue-400 text-2xl font-semibold active:scale-95 cursor-pointer'>Next</button>
      </div>
    </div>

    
  )
}

export default App