import { Route, Routes } from 'react-router-dom';
import './App.css';
import { mentor } from './data/mentor';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SessionsPage from './pages/SessionsPage';
import BookPage from './pages/BookPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="app-shell">
      <Navbar brand={mentor.name} />

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sessions" element={<SessionsPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;