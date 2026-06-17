import Count from "./Count";
import CardCon from "./Components/CardCon";
import ToDo from "./Components/ToDo";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./Components/Navbar";
function App() {

  return (
    <BrowserRouter className="card card-body">
    <NavBar />
      
      <Routes>
        
        <Route path="/todo" element={<ToDo />} />
        <Route path="/cardcon" element={<CardCon />} />
        
        
      </Routes>
      
    </BrowserRouter>
  )
}
export default App;