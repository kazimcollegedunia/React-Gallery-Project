
import {useEffect} from 'react';
import {useState} from 'react';

import './useEffect.css';
const index = () => {
    const [count,setCount] = useState(0);
    const [count2,setCount2] = useState(0);
    useEffect(function(){
        console.log(`use efffect is working ${count2}`);
    },[count2])
    
    return <>
        <div className='main-div'>
            <h1>This is my use Effect Heading </h1>
            <h3> {count}</h3>
            <button
            onClick={
                () => {
                    setCount(count+1);
                }
            }
            >
                Click Here </button>

                <button
            onClick={
                () => {
                    setCount2(count2+1);
                }
            }
            >
                Click Here 2 </button>
        </div>
    </>
} 


export default index;