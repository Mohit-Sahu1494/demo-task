import React from 'react'
import { useDispatch } from 'react-redux';
import {X} from 'lucide-react'
import { removeProduct } from '../store/productSlice';

function Card({item}) {
    const time=Date.now();
    const date=new Date(time);
    const today=date.getDate();
    const month=date.toLocaleString('en-Us',{
        month:"long"
    });
    const year=date.getFullYear();
    const dispatch=useDispatch();

   
  return (
  
      <div className=' m-2 p-5 bg-white relative shadow-[0px_0px_15px_rgba(0,0,0,0.4)]  rounded-xl h-auto w-auto'>
        <span onClick={()=>dispatch(removeProduct({id:item.id}))} className='absolute right-2 top-2 text-red-500 cursor-pointer'><X size={25}/></span>
          <h1 className='text-2xl mt-5 font-bold'>   {item.title.split(" ").splice(0,5).join(" ")}...</h1>
           <p className='text-md mt-2'>
            {item.body.split(" ").splice(0,10).join(" ")}...
          </p>
          <p className='mt-2 text-gray-400'>{today} {month} {year}</p>
          <div className=' w-full rounded-2xl mt-3'>
            <img className='rounded-2xl h]-full w-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJcb_5OH1mWWtvcvDhymf5vM-6kAU3aC_Weg&s" alt="product image" />

          </div>
        </div>
  
  )
}

export default Card
