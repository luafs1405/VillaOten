import Header from "./components/Header";
import Footer from "./components/Footer";
import BotaoWhatsApp from "./components/BotaoWhatsApp";
import Hero from "./sections/Hero";
import AVilla from "./sections/AVilla";
import GaleriaSecao from "./sections/GaleriaSecao";
import Localizacao from "./sections/Localizacao";
import Reservas from "./sections/Reservas";
import "./sections/secoes.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AVilla />
        <GaleriaSecao />
        <Localizacao />
        <Reservas />
      </main>
      <Footer />
      <BotaoWhatsApp />
    </>
  );
}

export default App;