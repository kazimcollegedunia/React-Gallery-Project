

import {useEffect} from 'react';
import {useState} from 'react';
import axios from 'axios';
// import { useState } from 'react';

const index = () => {

    const [userData,setUserData] = useState([]);
    const [count,setCount] = useState(1);
    
    let imageArr = "Images  not found.";
    useEffect(function() {
        imageData(count)
    },[])

    // Call api for gallery images 
    const imageData = async (page = 1) => {
        const imageDataObj = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=24`);
        setUserData(imageDataObj.data)
    }

    // Show Image in gallery
    if(userData.length > 0){
       imageArr =  userData.map(function(el,index){
             return <div key={index}>
                <div className='h-40 w-50 overflow-hidden bg-white border-2 rounded'>
                    <img src={el.download_url} alt="" className='h-full w-full object-cover'/>
                </div>
                <h2 className='font-bold-lg'>{el.author}</h2>
             </div>
        })
    }

    const prevButton = () => {
        if(count > 1){
            setCount(count-1);
            imageData(count);
        }
        
    }

    const nextButton = () => { 
        setCount(count + 1);
        imageData(count);   
    }

    // Return code Strat Form here
    return (
            <div className='bg-black h-screen text-white overflow-auto p-4 w-full'>
                <div className='flex flex-wrap gap-2.5'>
                    {imageArr}
                </div>
                <div className='flex justify-center items-center gap-6 mt-6'>
                    <button className='bg-amber-400 text-black py-2 px-4 rounded  text-sm cursor-pointer' onClick={() => {
                        prevButton()
                    }}>Prev</button>
                    <h4>Page {count}</h4>
                    <button className='bg-amber-400 text-black py-2 px-4 rounded  text-sm cursor-pointer' onClick={() => {
                        nextButton()
                    }}>Next</button>
                </div>
            </div>
    )
} 


export default index;