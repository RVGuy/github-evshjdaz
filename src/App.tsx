import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import ScrollToTop from './components/ScrollToTop';
import {
  Home,
  Services,
  HowItWorks,
  RequestQuote,
  About,
  Contact,
  FAQ,
  Photos,
  BritishColumbia,
  Alberta,
  Saskatchewan,
  Manitoba
} from './pages';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <SEOHead />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/british-columbia" element={<BritishColumbia />} />
            <Route path="/alberta" element={<Alberta />} />
            <Route path="/saskatchewan" element={<Saskatchewan />} />
            <Route path="/manitoba" element={<Manitoba />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;