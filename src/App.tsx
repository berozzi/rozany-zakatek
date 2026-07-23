import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import OfferSection from './components/OfferSection';
import Stylizacje from './components/Stylizacje';
import JakToDziala from './components/JakToDziala';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import ContactForm from './components/ContactForm';
import About from './pages/About';
import Blog from './pages/Blog';
import PrivacyPolicy from './pages/PrivacyPolicy';

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <OfferSection />
      <Stylizacje />
      <JakToDziala />
      <Testimonials />
      <CtaBanner />
      <ContactForm />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-dawn-pink">
              <Navbar />
              <main>
                <HomePage />
              </main>
              <Footer />
            </div>
          }
        />
        <Route path="/o-nas" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/polityka-prywatnosci" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
