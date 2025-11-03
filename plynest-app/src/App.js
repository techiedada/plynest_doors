import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { LanguageProvider } from "./components/LanguageContext";

function App() {
  return (
   <div className="font-poppins">
   <LanguageProvider>
   <Header/>
   <Navbar/>
   <Routes>

      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/services' element={<Services/>}></Route>
      <Route path='/gallery' element={<Gallery/>}></Route>

    </Routes>
    <Footer/>
    </LanguageProvider>
    </div>
  )
}

export default App;
