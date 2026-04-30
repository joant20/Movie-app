import {BrowserRouter, Routes, Route} from 'react-router';
import { Page } from './layouts/pages/page' ;
import './App.css';
import './global.css';
import { Pelicula } from './pages/peliculas/peliculas';
import { Serie } from "./pages/Series/series";
import { Header } from './layouts/Header/header';
import { Peliculas } from './data/peliculas';
import { Series } from './data/series';
import { Footer } from './layouts/Footer/footer';
import {Home} from './pages/Home/home';


function App() {
  return (
     <BrowserRouter>
     <div className='app'>
     <Header/>
     <main className='main'>
     <Routes> 
      <Route path='/' element={<Home/>}/>
      <Route path='pelicula' element={<Pelicula/>}/>
      <Route path='serie' element={<Serie/>}/>
      </Routes>
      </main>
     <Footer/>
     </div>
  </BrowserRouter>
  )
}

export default App
