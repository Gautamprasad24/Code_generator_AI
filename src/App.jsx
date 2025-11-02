import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./App.css";
import "./index.css";
import NoPage from './pages/NoPage';
import Home from './pages/Home';
const App = () => {
  return (
    <>
      <BrowserRouter>


        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NoPage />} />

          {/* <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App