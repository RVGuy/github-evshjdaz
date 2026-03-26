import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const Saskatchewan = () => {
  return (
    <>
      <SEOHead
        title="RV Transport Services in Saskatchewan | RV HAULING"
        description="Professional RV hauling services across Saskatchewan including Regina, Saskatoon, and rural communities. Alberta-based RV transport with inter-provincial expertise."
      />
      <div className="bg-gray-50 min-h-screen">
        <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1920"
              alt="Saskatchewan prairies"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          </div>

          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  RV Transport Services in <span className="text-orange-500">Saskatchewan</span>
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-100">
                  We provide RV hauling services across Saskatchewan, including Regina, Saskatoon, and rural communities. We are Alberta based, and routinely haul RVs between provinces.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reliable Transport</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <p className="text-gray-600 leading-relaxed">
                  Our team ensures safe and efficient RV delivery across long distances and open highways. With years of experience navigating Saskatchewan's expansive road network, we deliver your RV safely to any destination in the province.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Service Areas</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Regina and surrounding areas
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Saskatoon and surrounding areas
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Rural communities throughout Saskatchewan
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Inter-provincial routes to Alberta and BC
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Services</h2>
              <div className="space-y-4">
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Fifth Wheel Transport</h3>
                  <p className="text-gray-600">Professional handling of fifth wheel trailers with proper equipment and expertise.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Travel Trailer Hauling</h3>
                  <p className="text-gray-600">Safe and secure transport of travel trailers across Saskatchewan.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Destination Trailer Delivery</h3>
                  <p className="text-gray-600">Specialized delivery services for destination trailers to your chosen site.</p>
                </div>
              </div>

              <div className="mt-8">
                <img
                  className="w-full h-64 object-cover rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800"
                  alt="Saskatchewan landscape"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">RV HAULING THROUGHOUT SASKATCHEWAN</h2>
            <p className="text-gray-700 leading-relaxed">
              Trusted RV transport services inter-provincially throughout Saskatchewan with flexible scheduling. From the flatlands of Weyburn to Scenic LaRonge, let us know how we can assist you. WE GO ANYWHERE THERE'S A ROAD, A BRIDGE OR A FERRY! 
            </p>
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default Saskatchewan;
