import { useEffect, useRef } from 'react'
import './About.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import snowyTree from '../assets/snowyTree.png'

gsap.registerPlugin(ScrollTrigger)

function About() {
  const aboutRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 30%",
          toggleActions: "play none none reverse"
        }
      })

      tl.from(".tree-left", {
        x: -450,
        opacity: 0,
        duration: 3,
        ease: "power2.out"
      }, 0)

      tl.from(".tree-right", {
        x: 450,
        opacity: 0,
        duration: 3,
        ease: "power2.out"
      }, 0)

      tl.from(".about-content", {
        y: 60,
        opacity: 0,
        duration: 2.5,
        ease: "power2.out"
      }, 0.8)

    }, aboutRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" ref={aboutRef}>

      <img src={snowyTree} className="tree tree-left" alt="" />
      <img src={snowyTree} className="tree tree-right" alt="" />

      <div className="about-content"  style={{color:"#D6F1FF",fontFamily:"Love Ya Like A Sister"}}>

        <h2>A snowflake fell gently from the sky...</h2>

        <p>
           And so began a little journey through the wonders of Christmas.
        </p>

        <p>
          Welcome to Once Upon a Christmas — an interactive storytelling experience that takes you on a magical journey through the eyes of a little snowflake.
        </p>
         <p>Follow the snowflake...</p>
        <p>
          Explore the origins of Christmas, turn the pages of history, uncover cherished traditions, and embrace the timeless spirit of faith, hope, and love.
        </p>

        <p>Every scene holds a story, every interaction reveals a little wonder...</p>

        <p>Let the magic of Christmas unfold.</p>

      </div>
  
    </section>
  )
}

export default About