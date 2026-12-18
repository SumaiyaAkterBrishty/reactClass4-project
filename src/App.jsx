import { Routes, Route } from 'react-router-dom'
import './App.css'

import Rootlayout from './components/Layout/Rootlayout'
import Home from './components/Pages/Home'
import About from './components/Pages/About'
import Products from './components/Pages/Products'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Rootlayout />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='product' element={<Products />} />
      </Route>
    </Routes>
  )
}

export default App