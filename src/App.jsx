import Favourites from './Pages/Favourties'
import Home from './Pages/Home'
import NavBar from './components/NavBar'
// import "../src/css/App.css"
import { MovieProvider } from "./contexts/MovieContext"
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
    <MovieProvider>
    <NavBar />
     <main className="main-component">
     <Routes>
        <Route path='/' element= {<Home />}></Route>
        <Route path='/favourites' element= {<Favourites />}></Route>
      </Routes>
     </main>
     </MovieProvider>
    </>
  )
}

export default App
