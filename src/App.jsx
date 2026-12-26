import { Routes, Route } from 'react-router-dom'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'
import Work from './pages/work.jsx'
import Services from './pages/services.jsx'
import Contact from './pages/contact.jsx'
import Art from './pages/art.jsx'
import Header from './components/nav.jsx'
import HireMe from './pages/hire-me.jsx'

function App() {
  return (
    <div>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/art" element={<Art />} />
          <Route path="/hire-me" element={<HireMe />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
