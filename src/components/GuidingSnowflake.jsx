import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import snowflake from '../assets/snowflake.png'
import './GuidingSnowflake.css'

gsap.registerPlugin(ScrollTrigger)

function GuidingSnowflake() {
  const snowflakeRef = useRef(null)

  useEffect(() => {
    const flake = snowflakeRef.current
    const journey = document.querySelector(".journey")
    const star = document.querySelector(".tree-star")

    let points = []
    let originX, originY

    function calculateRoute() {
      const parent = journey.getBoundingClientRect()
      const w = journey.clientWidth
      const h = window.innerHeight

      originX = flake.offsetLeft + flake.offsetWidth / 2
      originY = flake.offsetTop + flake.offsetHeight / 2

      const sectionTop = (selector) =>
        document.querySelector(selector)
          .getBoundingClientRect().top + window.scrollY

      const end = Math.min(
        sectionTop(".ending"),
        ScrollTrigger.maxScroll(window)
      )

      const starRect = star.getBoundingClientRect()

      points = [
        {
          scroll: sectionTop(".home"),
          x: w * 0.5,
          y: h * 0.15
        },
        {
          scroll: sectionTop(".about"),
          x: w * 0.15,
          y: h * 0.3
        },
        {
          scroll: sectionTop(".nativity"),
          x: w * 0.85,
          y: h * 0.2
        },
       {
  scroll: sectionTop(".storybook"),
  x: w * 0.12,
  y: h * 0.25
},
{
  scroll: sectionTop(".storybook") +
    (end - sectionTop(".storybook")) * 0.7,
  x: w * 0.12,
  y: h * 0.3
},
  {
    scroll: end,
    x: starRect.left - parent.left + starRect.width / 2,
    y: starRect.top + window.scrollY
      + starRect.height / 2 - end
  }
      ]
    }

    function moveSnowflake() {
      const scroll = window.scrollY
      const last = points[points.length - 1]

      const arrived = scroll >= last.scroll

      let a = points[0]
      let b = points[1]

      for (let i = 0; i < points.length - 1; i++) {
        a = points[i]
        b = points[i + 1]

        if (scroll <= b.scroll) break
      }

      const progress = gsap.utils.clamp(
        0, 1,
        (scroll - a.scroll) / Math.max(b.scroll - a.scroll, 1)
      )

      const smooth = (1 - Math.cos(progress * Math.PI)) / 2

      const x = gsap.utils.interpolate(a.x, b.x, smooth)
      const y = gsap.utils.interpolate(a.y, b.y, smooth)

      gsap.set(flake, {
        x: x - originX,
        y: scroll + y
          - (journey.getBoundingClientRect().top + scroll)
          - originY,
        autoAlpha: arrived ? 0 : 1
      })

      gsap.set(star, {
        autoAlpha: arrived ? 1 : 0,
        pointerEvents: arrived ? "auto" : "none"
      })
    }

    calculateRoute()

    const trigger = ScrollTrigger.create({
      trigger: journey,
      start: "top top",
      end: "bottom bottom",

      onUpdate: moveSnowflake,

      onRefresh: () => {
        calculateRoute()
        moveSnowflake()
      }
    })

    moveSnowflake()

    return () => {
      trigger.kill()
      gsap.set(flake, { clearProps: "transform,opacity,visibility" })
      gsap.set(star, { clearProps: "opacity,visibility,pointerEvents" })
    }
  }, [])

  return (
    <div className="guiding-snowflake" ref={snowflakeRef}>
      <img src={snowflake} alt="" />
    </div>
  )
}

export default GuidingSnowflake