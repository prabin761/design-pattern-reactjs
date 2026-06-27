import React, { useState } from 'react'

function Counter() {
    const [count,setCount] = useState(0);
    
    const increment = () => setCount(count+1);

  return (
    <div>
      <h2 className='text-3xl'>Count : { count}</h2>
      <button className="bg-blue-600 text-white p-1 rounded" onClick={increment}>
        increment 
      </button>
    </div>
  )
}

export default Counter
