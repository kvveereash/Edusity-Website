import React from 'react'
import './Contact.css'
import msgicon from '../../assets/msgicon.png'
import locationicon from '../../assets/locationicon.png'
import mailicon from '../../assets/mailicon.png'
import phoneicon from '../../assets/phoneicon.png'
import whitearrow from '../../assets/whitearrow.png'



const Contact = () => {
 const [result, setResult] = React.useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "65e53dc5-f3d9-4329-860f-90d2127cddad");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us a message <img src={msgicon} alt=''></img></h3>
            <p> Feel free to reach out throughr contact form or find our contact information below . your feedback,question
                and suggestion  are important to us we strive to provide exceptional service to our university community
            </p>
            <ul>
                <li><img alt='' src={mailicon}></img>Contact veereashkv@gmail.com </li>
                <li><img alt='' src={phoneicon}></img>+91 9823477180</li>
                <li><img alt='' src={locationicon}></img> 77 Massachusetts Ave,India</li>
            </ul>

        </div>
            <form className='contact-col' onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type='text' required placeholder='Enter Your Name' name='name'></input>
                <label>Phone Number</label>
                <input type='number' required placeholder='Enter Your Mobile Number' name='phone'></input>
                <label>Enter message</label>
                <textarea name='message' rows="6" placeholder='Enter your Message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now<img src={whitearrow} alt='whitearrow'></img></button>
                <span className='span'>{result}</span>


            </form>

    </div>
  )
}

export default Contact