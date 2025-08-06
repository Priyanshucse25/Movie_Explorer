import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { useState } from 'react';
import MovieDetails from './pages/MovieDetail';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SearchResults from './pages/SearchResults';
const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
      <ToastContainer position="top-center" autoClose={3000} theme={darkMode ? 'dark' : 'light'} />
    </div>
  );
};

export default App;


