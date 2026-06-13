import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './Api/Api'
function App() {
   const dispatch=useDispatch();
  const allProduct=useSelector((state)=>state.product.products)
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
    console.log("fetch failed")
   dispatch(fetchProducts());
   const timmer=setTimeout(()=>{
    setLoading(false)
   },3000)
   return ()=>clearTimeout(timmer);
  },[dispatch])



    const [currentPage,setCurrentPage]=useState(1);
  const [countPage,setCount]=useState(1);

   const limit=6;

  const totalPages=Math.ceil(allProduct.length/limit);

    const start=(currentPage-1)*limit;
   const end=start+limit

    const product= allProduct.slice(start,end);


   const ShowIndex=3;


   const PageStart=Math.floor((countPage-1)/ShowIndex)*ShowIndex+1;

   const dispalyPages=Array.from({length:Math.min(ShowIndex,totalPages-PageStart+1)},(__,i)=>PageStart+i)


  console.log(dispalyPages);

  function handleCount(){
    setCount(PageStart+ShowIndex)
    const NextPage=start+limit;
    setCurrentPage(prev=>prev+1);

  }
  if(loading){
    return (
      <div className='h-screen w-full flex items-center justify-center '>

   <p className='text-4xl text-blue-950'>loading...</p>
      </div>
   
    )
  }
  return (
    <>
     <section className=' bg-cyan-400/10 h-screen w-screen flex items-center justify-center '>
     <div
     className='max-w-7xl h-full max-auto flex items-center justify-center flex-col '
     >
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto gap-2 sm:gap-3 w-full'>
           {product.map((items)=>(
 <Card item={items} key={items.id}/>
           )  
           )}
          </div>
    
            <div className='h-10 mt-10  gap-4 flex items-center justify-center w-full'>
               {PageStart>1 &&
              <button
                  onClick={()=>{setCount(PageStart-ShowIndex);setCurrentPage(prev=>prev-1)}}
                 className='w-10 h-10 rounded-full '>
                    {"<<"}
              </button>
              }
            
              {dispalyPages.map((pages)=>(
                <button 
                   onClick={()=>{setCurrentPage(pages);setCount(pages)}}
                   key={pages}
                className={`w-10 h-10 rounded-full backdrop-blur-md border border-white/20 shadow-lg text-2xl font-semibold transition-all duration-300  ${countPage===pages?"bg-white text-gray-800":"bg-gray-400/50 text-white"} `}>
                  {pages}
                </button>
              ))}
              {PageStart+ShowIndex<=totalPages &&
                <button
                  onClick={handleCount}
                 className='w-10 h-10 rounded-full '>
                    {">>"}
              </button>
             
              }

             

            </div>
     </div>

     </section>
    </>
  )
}

export default App
