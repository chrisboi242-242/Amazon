import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Home from './components/Home';

function App() {
  return (
    <>
      {/* Navbar is INSIDE the Router context but OUTSIDE Routes */}
      <Navbar /> 
    <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Future routes can be added here */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;