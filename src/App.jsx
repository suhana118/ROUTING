import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Componets/Navbar";
import { Home } from "./Componets/Pages/Home";
import { About } from "./Componets/Pages/About";
import { Contact } from "./Componets/Pages/Contact";
import { Services } from "./Componets/Pages/Services";


function App() {
  return (
    <div className="App">
      <Navbar/>
     <Routes>
       <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/services" element={<Services/>} />
     </Routes>
    </div>
  );
}

export default App;