import '@/App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Diferenciais } from './components/Diferenciais';
import { Catalogo } from './components/Catalogo';
import { MaquinasPesadas } from './components/MaquinasPesadas';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

function App() {
  return (
    <div className="App" data-testid="app-root">
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <Catalogo />
        <MaquinasPesadas />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
