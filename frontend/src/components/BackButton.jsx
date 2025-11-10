import React from 'react'
import { BsArrowLeft } from 'react-icons/bs'

const BackButton = ({destination= '/'}) => {
  return (
    <div className='flex'>
      <Link to={destination} className="bg-sky-800 text-white rounded-lg py-1 px-4 w-fit">
      <BsArroyLeft className="text-2xl"/>
      </Link>
    </div>
  )
}

export default BackButton
