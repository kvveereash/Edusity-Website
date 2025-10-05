import React from 'react'
import './Testimonials.css'
import nexticon from '../../assets/nexticon.png'
import backicon from '../../assets/backicon.png'
import  user from '../../assets/user.png'
import  user2 from '../../assets/user2.png'
import  user3 from '../../assets/user3.png'
import  user4 from '../../assets/user4.png'
import { useRef } from 'react'


const Testimonials = () => {
    const slider = useRef();
    let tx=0;
    function moveforward()
    {
        if(tx>-50)
        {
            tx=tx-25;
        }
        slider.current.style.transform=`translateX(${tx}%)`;
    }
    function movebackward()
    {
        if(tx<0)
        {
            tx=tx+25;
        }
        slider.current.style.transform=`translateX(${tx}%)`;

    }


  return (
    <div className='Testimonials'>
        <img className='next-btn' src={nexticon} onClick={moveforward}  alt='moveforword'></img>
        <img className='back-btn' src={backicon}  onClick={movebackward}  alt='movebackword'></img>
        <div className='slider'>
        <ul ref={slider}>
        <li>
            <div className='slide'>
            <div className='user-info'>
            <img src={user} alt='user1'></img>
                <div>
                <h3>Jade</h3>
                <span>Edusity,USA</span>
                </div>
            </div>
            <p>Choosing Edusity was the best decision I made for my education. The courses are well-structured, and the instructors are incredibly supportive. I've gained practical skills that have helped me advance in my career.</p>
            </div>
        </li>
           <li>
            <div className='slide'>
            <div className='user-info'>
                <img src={user2} alt='user2'></img>
                <div>
                    <h3>John Willam</h3>
                    <span>Edusity,USA</span>
                </div>
            </div>
            <p>Choosing Edusity was the best decision I made for my education. The courses are well-structured, and the instructors are incredibly supportive. I've gained practical skills that have helped me advance in my career.</p>
            </div>
        </li>
           <li>
            <div className='slide'>
            <div className='user-info'>
                <img src={user3} alt='user3'></img>
                <div>
                    <h3>Jade</h3>
                    <span>Edusity,USA</span>
                </div>
            </div>
            <p>Choosing Edusity was the best decision I made for my education. The courses are well-structured, and the instructors are incredibly supportive. I've gained practical skills that have helped me advance in my career.</p>
            </div>
        </li>
           <li>
            <div className='slide'>
            <div className='user-info'>
                <img src={user4} alt='user4'></img>
                <div>
                    <h3>Jade</h3>
                    <span>Edusity,USA</span>
                </div>
            </div>
            <p>Choosing Edusity was the best decision I made for my education. The courses are well-structured, and the instructors are incredibly supportive. I've gained practical skills that have helped me advance in my career.</p>
            </div>
        </li>
       </ul>
       
    </div>
    </div>
  )
}

export default Testimonials