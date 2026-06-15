import React from 'react'

export const Chip = ({text, className,selectedChip,setChipClicked,toggle}) => {
  return (
    <div 
      onClick={()=>{setChipClicked(text); toggle(text);}} 
      className={`
        w-fit h-10 px-6 py-2 text-center rounded-full cursor-pointer shadow-sm transition-all duration-300 font-semibold border 
        ${selectedChip === text ? 'bg-black text-white border-black scale-105 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
        ${className}
      `}
    >
       {text}
    </div>
  )
}
