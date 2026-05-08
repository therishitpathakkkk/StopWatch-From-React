import React, { useRef, useState } from 'react'

const UseRef = () => {
    const [Count , setCount] = useState(0);

    let UpdateCount = () => {
        setCount(Count + 1);
    }

    const btnRef = useRef()

    let changeColor = () => {
        btnRef.current.style.backgroundColor = "red";
    }
  return (
    <div>
        <h1>Count is : {Count}</h1>
      <button ref={btnRef} onClick={UpdateCount}>Increase</button>

      <button onClick={changeColor}>Change Color</button>
    </div>
  )
}

export default UseRef
