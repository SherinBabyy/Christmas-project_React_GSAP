import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import nativity from '../assets/nativity.png'
import nativityPaths from '../data/nativityPaths.json'
import characters from '../data/nativityCharacters.json'
import './Nativity.css'

gsap.registerPlugin(ScrollTrigger)



function Nativity() {

  const nativityRef = useRef(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: nativityRef.current,
          start: "top 15%",
          toggleActions: "play none none reverse"
        }
      })

      tl.from(".nativity-heading", {
        y: -40,
        opacity: 0,
        duration: 2,
        ease: "power2.out"
      }, 0)

      tl.from(".nativity-info", {
        x: 80,
        opacity: 0,
        duration: 2.5,
        ease: "power2.out"
      }, 0.8)

    }, nativityRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="nativity" ref={nativityRef}>

      <svg
        className="nativity-scene"
        viewBox="0 0 1835 857"
        preserveAspectRatio="xMidYMid slice"
        onClick={() => setSelected(null)}
      >

        <defs>
          {Object.entries(nativityPaths).map(([id, path]) => (
            <clipPath key={id} id={`clip-${id}`}>
              <path d={path} />
            </clipPath>
          ))}
        </defs>

        <image
          href={nativity}
          width="1835"
          height="857"
        />

        <rect
          width="1835"
          height="857"
          fill="black"
          className="scene-dim"
          opacity={selected ? 0.75 : 0}
        />

        {selected && (
          <image
            href={nativity}
            width="1835"
            height="857"
            clipPath={`url(#clip-${selected})`}
          />
        )}

        {Object.entries(nativityPaths).map(([id, path]) => (
          <path
            key={id}
            d={path}
            className={`character ${
              selected === id ? "active" : ""
            }`}
            onClick={(e) => {
              e.stopPropagation()
              setSelected(selected === id ? null : id)
            }}
            tabIndex={0}
            role="button"
            aria-label={characters[id].name}
            aria-pressed={selected === id}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setSelected(selected === id ? null : id)
              }
            }}
          />
        ))}

      </svg>

      <div className="nativity-heading">
        <h2>The Night That Changed the World</h2>
        <p>Beneath the quiet skies of Bethlehem, a miracle happened. </p>
      </div>

      <div className="nativity-info">

         <div key={selected} className="character-details">

    <h3>
      {selected
        ? characters[selected].name
        : "Discover the story"}
    </h3>

    <p>
      {selected
        ? characters[selected].story
        : "Every character has a story to tell. Select one to discover their place in the Christmas story."}
    </p>


      </div>
      </div>
 
    </section>
  )
}

export default Nativity