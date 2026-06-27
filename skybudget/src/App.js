import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Results from "./components/Results";
import "./components/style.css";
import Create from "./components/Create";


function App() {
  return (
      <Routes>
       <Route path="/" element={<Create/>} />
      <Route path="/Home" element={<Home/>} />
      <Route path="/Results" element={<Results/>} />
    </Routes>
  );
} 

export default App;
