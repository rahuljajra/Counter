import { useState } from "react";

function Counter({initialValue = 5, MIN = 0, MAX = 20}) {
  
    let [counter, setCounter] = useState(initialValue)
  
    const increaseValue = () => {
        setCounter(prev => (prev < MAX ? prev + 1 : prev));
    }
  
    const decreaseValue = () => {
        setCounter(prev => (prev > MIN ? prev - 1 : prev))
    }
  
    const resetValue = () => setCounter(5);
  
    return (
      <>
        <div className='container'>
            <p>Counter Value :<span>{counter}</span></p>
            <button className='mr-2' onClick={increaseValue} disabled={counter >= MAX}>Increase Value</button>
            <button className='mr-2' onClick={decreaseValue} disabled={counter <= MIN}>Decrese value</button>
            <button onClick={resetValue}>Reset</button>
        </div>
      </>
    )
  }

  export default Counter;