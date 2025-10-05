import React from 'react'
import './Campus.css'
import gallery1 from '../../assets/gallery1.png'
import gallery2 from '../../assets/gallery2.png'
import gallery3 from '../../assets/gallery3.png'
import gallery4 from '../../assets/gallery4.png'
import whitearrow from '../../assets/whitearrow.png'

const Campus = () => {
  return (
    <div className='campus'>
        <div className='gallery'>
            <img src={gallery1} alt='gallery-1'/>
            <img src={gallery2} alt='gallery-2'/>
            <img src={gallery3} alt='gallery-3' />
            <img src={gallery4} alt='gallery-4' />
        </div>
            <button className='btn dark-btn'>See more <img src={whitearrow} alt='whitearrow'></img></button>

    </div>
  )
}

export default Campus