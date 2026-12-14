import { forwardRef } from 'react'
import HTMLFlipBook from 'react-pageflip'
import christmasHistory from '../data/christmasHistory.json'
import bookCover from '../assets/book-cover.png'
import backCover from '../assets/backCover.png'
import './Storybook.css'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Page = forwardRef(function Page({ children, cover }, ref) {

  return (
    <div
      ref={ref}
      className={cover ? "book-cover" : "book-page"}
      data-density={cover ? "hard" : "soft"}
    >
      {cover ? children : (
        <div className="page-content">

       

          {children}

        </div>
      )}
    </div>
  )
})

function Storybook() {
    useEffect(() => {
  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".storybook",
        start: "top 65%",
        toggleActions: "play none none reverse"
      }
    })

    tl.from(".storybook-heading h2", {
      clipPath: "inset(0 100% 0 0)",
      duration: 3,
      ease: "power1.inOut"
    })

    tl.from(".storybook-heading p", {
     clipPath: "inset(0 100% 0 0)",
      opacity: 0,
      duration: 3,
      ease: "power2.out"
    }, "-=1")

  })

  return () => ctx.revert()
}, [])
  return (
    <section className="storybook">

      <div className="storybook-heading">
        <h2>Through the Pages of Time</h2>
        <p>Every tradition has a story waiting to be discovered.</p>
      </div>

      <HTMLFlipBook
        width={400}
        height={540}
        size="fixed"
        showCover={true}
        flippingTime={1000}
        maxShadowOpacity={0.5}
        useMouseEvents={true}
        drawShadow={true}
      >

        {/* Front cover */}

       <Page cover>
  <img
    src={bookCover}
    alt="The Story of Christmas"
    className="cover-image"
  />
</Page>
        {/* Title page */}

        <Page>
           
          <span className="page-ornament"></span>

          <h2>The Story of Christmas</h2>
          <p>A journey through centuries of Christmas wonder.</p>
        </Page>

        {/* Contents */}
     
        <Page>
          <h2>Contents</h2>

          <div className="book-contents">
            {christmasHistory.map(item => (
              <p key={item.chapter}>
                {item.chapter}. {item.title}
              </p>
            ))}
          </div>
        </Page>


        {/* Chapters */}

{christmasHistory.flatMap((item, index) => [
  <Page key={`${item.chapter}-illustration`}>
    <span>Chapter {item.chapter}</span>

    <h2>{item.title}</h2>

    <div className="chapter-illustration">
      <img src={item.image} alt={item.subtitle} />
    </div>

    <p>{item.subtitle}</p>

    <span className="page-number">
      {index * 2 + 3}
    </span>
  </Page>,

  <Page key={`${item.chapter}-story`}>
   

    <p className="chapter-story">
      {item.story}
    </p>

    <p className="chapter-quote">
      {item.quote}
    </p>

    <span className="page-number">
      {index * 2 + 4}
    </span>
  
  </Page>
])}
        {/* Epilogue */}

        <Page>
          <span className="page-ornament">✦</span>
          <h2>The Magic Lives On</h2>
        </Page>

        <Page>
          <p className="chapter-story">
            Through centuries of changing traditions,
            the heart of Christmas remains a celebration
            of faith, hope, generosity and love.
          </p>

          <p className="chapter-quote">
            May its wonder live on in every heart.
          </p>
        </Page>

        {/* Back cover */}

      <Page cover className="back-cover">
  <img
    src={backCover}
    alt="Back cover of The Story of Christmas"
    className="cover-image"
  />
</Page>

      </HTMLFlipBook>

      <p className="book-instruction">
        Click or drag the page corners to turn the pages.
      </p>

    </section>
  )
}

export default Storybook