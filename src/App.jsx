import './App.css'
import Home from './pages/home/Home'
import WishList from './pages/home/WishList'
import { BrowserRouter, Route, Routes } from 'react-router'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorite' element={<WishList />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
