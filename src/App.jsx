import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './styles/App.css'

import Info from "./components/Info.jsx"
import About from "./components/About.jsx"
import Interests from "./components/Interests.jsx"
import Footer from "./components/Footer.jsx"

function App()
{
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <Info />
        <About />
        <Interests />
        <Footer />
      </main>
    </>
  )
}

export default App
