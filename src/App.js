import './App.css';
import About from './Components/About/About';
import Campus from './Components/Campus/Campus';
import Hero from './Components/Hero/Hero';
import Navbar from './Components/Navbar/Navbar';
import Program from './Components/Programs/Program';
import Testimonials from './Components/Testimonials/Testimonials';
import Title from './Components/Title/Title';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className='navbar'>
       <Routes>
        {/* <Route path="/" element={ </>} /> */}
        <Route path="/program" element={ <><Title  subtitle='Our Programs' title=' What we Offer' /><Program/></>} />
        <Route path="about us" element={<About />} />
        <Route path="campus" element={<><Title  subtitle='Gallery' title='Campus Photos' /><Campus /></>} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="contact" element={<><Title  subtitle='Contact Us' title='Get  In  Touch With us ' /><Contact/></>} />
       </Routes>
        <Footer />

      </div>
      
    </div>
  );
}

export default App;
