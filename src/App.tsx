import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { Home } from '@/pages/Home';
import { ChiSiamo } from '@/pages/ChiSiamo';
import { Management } from '@/pages/Management';
import { Servizi } from '@/pages/Servizi';
import { Sedi } from '@/pages/Sedi';
import { Contatti } from '@/pages/Contatti';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chi-siamo" element={<ChiSiamo />} />
            <Route path="/management" element={<Management />} />
            <Route path="/servizi" element={<Servizi />} />
            <Route path="/sedi" element={<Sedi />} />
            <Route path="/contatti" element={<Contatti />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
