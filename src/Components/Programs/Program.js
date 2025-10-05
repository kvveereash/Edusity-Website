import React from 'react'
import './Program.css'
import program1 from '../../assets/program1.png'
import program2 from '../../assets/program2.png'
import program3 from '../../assets/program3.png'
import programicon1 from '../../assets/programicon1.png'
import programicon2 from '../../assets/programicon2.png'
import programicon3 from '../../assets/programicon3.png'


const Program = () => {
  return (
    <div className='programs'>
        <div className='program'>
            <img src={program1} alt='program1'></img>
            <div className='caption'>
                <img src={programicon1} alt='programicon1'></img>
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className='program'>
            <img src={program2} alt='program1' ></img>
            <div className='caption'>
                <img src={programicon2} alt='programicon2'></img>
                <p>Master Degree</p>
            </div>
        </div>
        <div className='program'>
            <img src={program3} alt='program1'></img>
            <div className='caption'>
                <img src={programicon3} alt='programicon3'></img>
                <p>Post Degree</p>
            </div>
        </div>
    </div>
  )
}

export default Program