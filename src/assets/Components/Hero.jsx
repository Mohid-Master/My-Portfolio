import React from 'react'

const Hero = () => {
  return (
    <section id="home" className="hero-section">
  <div className="hero-content">
      <div className="cloud-static"></div>
    <div className="hero-text">
      <h1>Hey, I'm Mohid</h1>
      <p className="tagline">
        A <span className="highlight">Developer,Seller,Marketer</span> &amp;{" "}
        <span className="highlight">Creative Problem-Solver</span>
      </p>
      <p>
        I craft engaging and user-friendly web experiences, transforming ideas
        into digital realities. Welcome to my creative space!
      </p>
      <a href="#projects" className="cta-button">
        View My Work
      </a>
    </div>
    <div className="hero-image-container">
  {/* <img
    src="https://res.cloudinary.com/dsiktr6hj/image/upload/v1796393392/DP_jw1t0m.jpg"
    alt="Mohid - Professional Developer"
    className="hero-image"
    loading="eager"
  /> */}
  <img src='hero.png' className='hero-image'/>
</div>
  </div>
</section>

  )
}

export default Hero