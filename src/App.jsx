import { BrowserRouter, Route, Routes } from 'react-router'
import Other from './pages/Other'
import ExplicacionUno from './pages/ExplicacionUno'
import EjercicioUno from './pages/EjercicioUno'

function App() {
  
  return (
    <>
      <BrowserRouter >
        <Routes>
          <Route path="/" Component={ExplicacionUno} />
          <Route path="/other" Component={Other} />
          <Route path="/Ejercicio-1" Component={EjercicioUno}/>
        </Routes>
      </BrowserRouter >
    </>
  )
}

export default App
