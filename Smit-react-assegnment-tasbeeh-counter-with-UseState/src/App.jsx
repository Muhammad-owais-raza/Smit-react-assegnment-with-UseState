import { useState } from 'react';



function App() {
  const [count, setCount] = useState(0)

  function add() {
    setCount(count + 1);

  }

  if (count >= 0) {

    <subpract />
  }

  function subpract() {
    if (count == 0) {
      <reset />

    } else {
      setCount(count - 1);
    }



  }

  function reset() {
    setCount(0);

  }

  return (
    <>
      <button onClick={add}>+</button>

      <h1>{count}</h1>

      <button onClick={subpract}>-</button>

      <button onClick={reset}>Reset</button>

    </>
  )
}

export default App
