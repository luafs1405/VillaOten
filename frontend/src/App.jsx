import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import PaginaGaleria from "./pages/Galeria";
import Home from "./pages/Home";
import AVilla from "./pages/AVilla";
import Contato from "./pages/Contato";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galeria" element={<PaginaGaleria />} />
        <Route path="/a-villa" element={<AVilla />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </>
  );
}

export default App;