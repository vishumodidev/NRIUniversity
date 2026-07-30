import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// import NewTemplate from './components/NewTemplate'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar'
import Home from './pages/Home'
import AddFaculty from './pages/AddFaculty';
import EditFaculty from './pages/EditFaculty';
import Footer from './components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<AddFaculty />} />
              <Route path="/edit/:id" element={<EditFaculty />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
      {/* <NewTemplate /> */}
    </>
  )
}

export default App
