import './App.css'
import Home from './pages/home/Home'
import Favorite from './pages/home/Favorite'
import { BrowserRouter, Route, Routes } from 'react-router'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorite' element={<Favorite />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
