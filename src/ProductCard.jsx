import React, { useState } from 'react'
import Images from './Images'
import { FaPlus, FaMinus } from "react-icons/fa"

const ProductCard = ({cardImage,cardTitle,cardDescription}) => {

  const [count,setCount] = useState(0);
     
    let handleIncrement=()=>{

        setCount((i)=> i+1)

    }

    let handleDecrement = () => {
    setCount((i) => i - 1)

   }

  return (
    <>
      <div className="w-64 shadow-2xl p-5 border border-gray-700/35 my-10 font-eduVICWANTHand rounded-2xl">

        <div>
          <Images
            imgSrc={cardImage} imgAlt="Product Image" className={"w-full"}  />
        </div>

        <div className="text-2xl py-3">
          <h2>{cardTitle}</h2>
        </div>

        <div>
          <p className="text-gray-500 my-5">{cardDescription}</p>

          <div className="flex justify-between items-center">
            <FaPlus  className="cursor-pointer"  onClick={handleIncrement}  />
            <h3>{count}</h3>
           <FaMinus  className="cursor-pointer"  onClick={handleDecrement} />
          </div>

        </div>

      </div>
    </>
  )
}

export default ProductCard