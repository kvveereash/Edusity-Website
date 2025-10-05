import './Hero.css'
import darkarrow from '../../assets/darkarrow.png'
const Hero = () => {
  return (
    <div className='hero navbar'>
        <div className='hero-content'>
            <h1>Welcome to Edusity</h1>
            <p>Your gateway to quality education </p>
            <button className='btn'>Explore More <img src={darkarrow}></img></button>

        </div>

    </div>
  )
}

export default Hero