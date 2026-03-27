import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <div className = "app">

        <header className = "navbar">
          <div className = "logo">⚡ Multi Page App </div>

          <nav>
            <NavLink to = "/" end>Home</NavLink>
            <NavLink to = "/about">About</NavLink>
            <NavLink to = "/contact">Contact</NavLink>
          </nav>
        </header>

        <main className = "main">
          <Routes>
            <Route path = "/" element = {<Home />} />
            <Route path = "/about" element = {<About />} />
            <Route path = "/contact" element = {<Contact />} />
            <Route path = "*" element = {<NotFound />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;