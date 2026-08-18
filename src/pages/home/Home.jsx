import React from 'react'
import "./Home.css"
import { useNavigate } from 'react-router-dom'
import Testimonials from '../../components/testimonials/Testimonials.jsx'


const Home = () => {
    const navigate = useNavigate()
  return (
    <>
      <div className="home">
        <div className="home-content">
            <h1>Welcome to our Learning Platform</h1>
            <p>Learn, Grow, Excel</p>
            <button onClick={()=> navigate("/courses")} className='common-btn'>Get Started</button>
        </div>
      </div>
      <Testimonials/>
      
    </>
  )
}

export default Home
