import { BrowserRouter, Route, Routes } from 'react-router'

import './App.css'
import Home from './pages/Home'
import Other from './pages/Other'

function App() {
  
  return (
    <>
      <BrowserRouter >
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/other" Component={Other} />
        </Routes>
      </BrowserRouter >
    </>
  )
}

export default App
