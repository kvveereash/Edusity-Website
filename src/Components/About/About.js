import React from 'react'
import './About.css'
import about from'../../assets/about.png'
import playicon from '../../assets/playicon.png'


const About = () => {
  return (
    <div className='about'>
        <div className='about-left'>
            <img src={about} alt='about' className='about-img'></img>
            <img src={playicon} alt='playicon'className='play-icon'></img>
        </div>
        <div className='about-right'>
            <h3>About University</h3>
            <h2>We are a leading educational institution</h2>
            <p>
                Welcome to Example University. We are dedicated to providing world-class education and fostering innovation in every field of study.
                Our experienced faculty and diverse programs are designed to equip students with the skills needed to excel in their careers and make a positive impact on society.
            </p>
            <p>
                Our campus offers modern facilities, vibrant student life, and opportunities to grow academically and personally.
                Join us to embark on a journey of knowledge, discovery, and success.
            </p>
            <p>
                Discover more about our programs, campus life, and how we can help you achieve your educational goals.
            </p>
        </div>
    </div>
  )
}

export default About