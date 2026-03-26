import { useRef, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Volume2 } from 'lucide-react';
import OptimizedImage from '../components/OptimizedImage';
import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const Home = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const adAudioRef = useRef<HTMLAudioElement | null>(null);
  const location = useLocation();

  const stopAllAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (adAudioRef.current) {
      adAudioRef.current.pause();
      adAudioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [location, stopAllAudio]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isAudioButton = target.closest('button')?.textContent?.includes('LISTEN') ||
                           target.closest('button')?.textContent?.includes('ROAD RUCKUS');
      if (!isAudioButton) {
        stopAllAudio();
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [stopAllAudio]);

  const playAdAudio = () => {
    stopAllAudio();
    if (!adAudioRef.current) {
      adAudioRef.current = new Audio('/audio/RV_Audio_New3.mp3');
    }
    adAudioRef.current.currentTime = 0;
    adAudioRef.current.play();
  };

  const playRoadRuckusAudio = () => {
    stopAllAudio();
    if (!audioRef.current) {
      audioRef.current = new Audio('/audio/I_HAUL_RVs!.mp3');
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };

  return (
    <>
      <SEOHead
        title="RV HAULING - Professional RV Transport Services in Western Canada | Chestermere Alberta"
        description="Professional RV transportation services across Western Canada. Safe and reliable RV hauling with experienced drivers and modern equipment. Based in Chestermere, serving Alberta, BC, Saskatchewan, and Manitoba."
      />
      <img
        src="https://us-44100-adswizz.attribution.adswizz.com/fire?pixelId=3c63b926-bda4-45ac-9242-dce7603aea84&type=sitevisit&subtype=PageVisit1&aw_0_req.gdpr=true&redirectURL=aHR0cHM6Ly9waXhlbC50YXBhZC5jb20vaWRzeW5jL2V4L3JlY2VpdmU_cGFydG5lcl9pZD0yOTk0JjwjaWYgcmVxdWVzdC5saXN0ZW5lcklkP21hdGNoZXMoJ1swLTlhLWZdezh9LVswLTlhLWZdezR9LVswLTlhLWZdezR9LVswLTlhLWZdezR9LVswLTlhLWZdezEyfScpPnBhcnRuZXJfdHlwZWRfZGlkPSU3QiUyMkhBUkRXQVJFX0FORFJPSURfQURfSUQlMjIlM0ElMjIke3JlcXVlc3QubGlzdGVuZXJJZH0lMjIlN0Q8I2Vsc2VpZiByZXF1ZXN0Lmxpc3RlbmVySWQ_bWF0Y2hlcygnWzAtOUEtRl17OH0tWzAtOUEtRl17NH0tWzAtOUEtRl17NH0tWzAtOUEtRl17NH0tWzAtOUEtRl17MTJ9Jyk-cGFydG5lcl90eXBlZF9kaWQ9JTdCJTIySEFSRFdBUkVfSURGQSUyMiUzQSUyMiR7cmVxdWVzdC5saXN0ZW5lcklkfSUyMiU3RDwjZWxzZT5wYXJ0bmVyX2RldmljZV9pZD0ke3JlcXVlc3QubGlzdGVuZXJJZCF9PC8jaWY-"
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        alt=""
      />
      <div className="bg-gray-50">
        <div className="relative">
          <div className="absolute inset-0">
            <OptimizedImage
              className="w-full h-full object-cover"
              src="https://i.ibb.co/HfH8yyZc/zz14.webp?auto=format&fit=crop&q=80&w=1920"
              alt="RV being transported"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-60"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-extrabold tracking-tight text-orange-500 sm:text-6xl lg:text-7xl text-center mb-8">
              ihaulrvs.ca<li></li>
              
              <li>RV HAULING EXPERTS ACROSS WESTERN CANADA</li>
            </h1>

            <p className="mt-6 text-xl text-gray-100 max-w-3xl mx-auto text-center">
              <span className="text-orange-500 font-bold text-lg">RV HAULING</span> provides professional RV hauling and transport services across Western Canada, including British Columbia, Alberta, Saskatchewan and beyond. We Specialize in Safe, Reliable Delivery of Fifth Wheels, Travel Trailers and Destination Trailers.
            </p>
            <h2 className="text-3xl text-white text-center max-w-4xl mx-auto mt-8">
              Southern Alberta's Professional RV Hauling Service
            </h2>
            <p className="mt-6 text-xl text-gray-100 max-w-3xl mx-auto text-center">
              Based in Chestermere Alberta, we're your local experts in CUSTOM RV HAULING. Trust your recreational vehicle to an experienced RV professional. <span className="text-orange-500 font-bold text-lg">RV HAULING</span> provides point-to-point, customized hauling solutions locally, or throughout Western Canada.
            </p>
            <div className="mt-10 text-center">
              <Link
                to="/request-quote"
                className="inline-flex items-center px-8 py-4 border-2 border-orange-500 text-xl font-bold rounded-md text-white bg-orange-500 hover:bg-green-700 pulse"
              >
                GET A FREE QUOTE <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={playAdAudio}
                className="inline-flex items-center px-5 py-2.5 border-2 border-orange-500 text-sm font-bold rounded-md text-white bg-orange-500 hover:bg-green-600 hover:border-green-600 transition-colors duration-200"
              >
                <Volume2 className="mr-2 h-4 w-4" />
                LISTEN TO OUR AD
              </button>
              <button
                onClick={playRoadRuckusAudio}
                className="inline-flex items-center px-5 py-2.5 border-2 border-orange-500 text-sm font-bold rounded-md text-white bg-orange-500 hover:bg-green-600 hover:border-green-600 transition-colors duration-200"
              >
                <Volume2 className="mr-2 h-4 w-4" />
                ROAD RUCKUS!
              </button>
            </div>

            {/* Static text replacing scrolling text */}
            <div className="mt-16 text-2xl font-bold text-orange-500 text-center">
              <div>HAULING ADVENTURES ....</div>
              <div>By The TRAILER LOAD!!</div>
            </div>
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default Home;