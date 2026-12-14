
import './App.css'
import Home from './pages/Home'
import Snowfall from './components/Snowfall'
import About from './pages/About'
import GuidingSnowflake from './components/GuidingSnowflake'
import Nativity from './pages/Nativity'
import Storybook from './pages/Storybook'
import FinalPage from './pages/FinalPage'
 import BackgroundMusic from './components/BackgroundMusic'

function App() {
  

  return (
     <main className="journey">
       <BackgroundMusic />
    <Snowfall/>
     <GuidingSnowflake />
    <Home/>
     <div className="fog-divider" />
    
    <About />
     <div className="fog-divider" />
     <Nativity/>
      <div className="fog-divider" />
     <Storybook />
      <div className="fog-divider" />
     <FinalPage/>
    </main>
  )
}

export default App
