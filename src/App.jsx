import { useState } from 'react'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'
import Services from './pages/services.jsx'
import Contact from './pages/contact.jsx'
import Header from './components/nav.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const pages = {
    home: <Home />,
    about: <About />,
    services: <Services />,
    contact: <Contact />
  }

  return (
    <div>
      <Header setCurrentPage={setCurrentPage} />
      <main>
      {pages[currentPage]}
      </main>
    
    </div>
  );
}

export default App;
