import  { useState } from 'react';


const Counter = () => {
    const [counter, setCounter] = useState(0);
    const increment = () => {
        setCounter((prevValue) => {
            return prevValue + 1;
        });
    }
    const decrement = () => {
        setCounter((prevValue) => {
            if (prevValue == 0) {
                return prevValue;
            }
            return prevValue - 1;
        })
    }
    return (
        <>
        <h2>Counter: {counter} </h2>
        <button
        onClick={increment}
        className='plus'> &#10133;  </button>
        <button
        className='minus'
        onClick={decrement}> &#10134; </button>
        </>
     );
}

export default Counter;
