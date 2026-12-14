import React from 'react'
import './Home.css'
import GuidingSnowflake from '../components/GuidingSnowflake'

function Home() {
  return (
    <section className="home">

      <GuidingSnowflake />

      <div className="hero-content">

        <p style={{
          color: "#D6F1FF",
          fontFamily: "Love Ya Like A Sister",
          fontSize: "40px"
        }}>
          A Christmas Tale
        </p>

        <h1 style={{
          color: "#D6F1FF",
          fontFamily: "Mountains of Christmas",
          fontSize: "100px"
        }}>
          Once Upon a Christmas
        </h1>

       
      </div>

     

    </section>
  )
}

export default Home