import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header/Header.tsx';
import { HomePage } from './pages/HomePage/HomePage'; 
import { CasePage } from './pages/CasePage/CasePage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cases" element={<HomePage />} />
          <Route path="/cases/:id" element={<CasePage />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2026 ИнноХакатон Трёх Столиц | Лицей Иннополис</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;