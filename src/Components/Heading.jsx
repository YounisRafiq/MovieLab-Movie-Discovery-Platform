import React from 'react'

const Heading = ({category}) => {

      const capitalizeFirstLetter = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div style={{position : 'relative' , top : '120px' , textAlign : 'center'}}>
      <h1 style={{color : '#4A154B' , fontWeight : '700'}}>{capitalizeFirstLetter(category)}  <span className='text-danger'>Movies</span></h1>
    </div>
  )
}

export default Heading
