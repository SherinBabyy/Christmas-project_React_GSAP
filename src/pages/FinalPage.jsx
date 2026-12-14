import { useState } from 'react'
import christmasTree from '../assets/christmasTree.png'
import snowflake from '../assets/snowflake.png'
import './FinalPage.css'

function FinalPage() {
 const [lit, setLit] = useState(false)

  return (
    <section className={`ending ${lit ? 'lit' : ''}`}>

      <div className="final-tree">

        <img
          src={christmasTree}
          className="christmas-tree"
          alt="Christmas tree"
        />

        <button
          className="tree-star"
          onClick={() => setLit(true)}
          aria-label="Light the Christmas tree"
        >
          <img src={snowflake} alt="" />
        </button>

      </div>

     <div className="ending-message" key={lit}>
  {lit ? (
    <>
      <h2>And the Magic Lives On...</h2>

      <p>
        Once upon a Christmas, a little snowflake told a story... <br />
        May its magic live on in your heart, today and always.
      </p>

      <h2>Merry Christmas!</h2>

      <p>And may your own Christmas story be just as magical...</p>
    </>
  ) : (
    <>
      <h2>A Little Magic Remains...</h2>

      <p>
       Our little snowflake has finally found its home.
      </p>

      <p>
       But the tale is not quite complete. One last spark of wonder awaits...
      </p>

      <p style={{marginTop:"50px"}}>
        Touch the snowflake and let the magic come alive.
      </p>
    </>
  )}
</div>

    </section>
  )
}

export default FinalPage