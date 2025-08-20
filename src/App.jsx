import React from 'react';
import { AppProvider } from './context/AppContext.jsx';
import { useAppContext } from './context/AppContext.jsx';
import Header from './components/Header/Header';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Menu from './components/Menu/Menu';
import Gallery from './components/Gallery/Gallery';
import Reservation from './components/Reservation/Reservation';
import Reviews from './components/Reviews/Reviews';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop';
import AdminDashboard from './components/Admin/AdminDashboard';

const AppContent = () => {
  const { user } = useAppContext();

  // Si l'utilisateur est admin, afficher le dashboard
  if (user && user.role === 'admin') {
    return <AdminDashboard />;
  }

  // Sinon, afficher le site normal
  return (
    <div className="font-sans bg-gray-50">
      <Header />
      <Hero />
      <About />
      <Specialties />
      <Menu />
      <Gallery />
      <Reservation />
      <Reviews />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
