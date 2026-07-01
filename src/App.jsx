import './App.css'
import ListBandComponent from './components/ListBandComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import BandComponent from './components/BandComponent'

function App() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <BrowserRouter>
        <HeaderComponent />
        <main className='flex-grow-1'>
          <Routes>
            <Route path='/' element={<ListBandComponent />} />
            <Route path='/bands' element={<ListBandComponent />} />
            <Route path='/band/new' element={<BandComponent />} />
            <Route path='/edit-band/:id' element={<BandComponent />} />
          </Routes>
        </main>
        <FooterComponent />
      </BrowserRouter>
    </div>
  )
}

export default App
