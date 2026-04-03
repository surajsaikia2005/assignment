import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./pages/Home";
import Skills from "./pages/Skills";  
import Education from "./pages/Education";
import Weather from "./pages/Weather";
import './App.css';
import "./index.css";
import Fix from "./pages/fix";
import Contact from "./pages/Contact";


function App() {
  
  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/education">Education</Link>
          <Link to="/weather">Weather</Link>
          <Link to="/contact">Contact</Link>
        </nav>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/skills" element={<Skills/>}/> 
            <Route path="/education" element={<Education/>}/>
            <Route path="/weather" element={<Weather/>}/>
            <Route path="/contact" element={<Contact/>}/>  
             
          </Routes>
          <Fix/>
      </BrowserRouter>  
    </>
  )
}

export default App
