import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const BritishColumbia = () => {
  return (
    <>
      <SEOHead
        title="RV Transport Services in British Columbia | RV HAULING"
        description="Professional RV transport services throughout British Columbia including Vancouver, Kelowna, Victoria, Kamloops. Safe hauling of travel trailers, fifth wheels, and destination trailers."
      />
      <div className="bg-gray-50 min-h-screen">
        <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1609825488888-3a766db05542?auto=format&fit=crop&q=80&w=1920"
              alt="British Columbia mountains and lake"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          </div>

          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  RV Transport Services in <span className="text-orange-500">British Columbia</span>
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-100">
                  <span className="text-orange-500 font-bold">RV HAULING</span> offers professional RV transport services throughout British Columbia, including Vancouver, Kelowna, Victoria, Kamloops, and surrounding areas. We specialize in safe and reliable hauling of travel trailers, fifth wheels, and destination trailers.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reliable RV Hauling Across BC</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <p className="text-gray-600 leading-relaxed">
                  Transporting an RV through British Columbia requires experience with mountain highways, weather conditions, and long-distance logistics. Our drivers have many years of mountain driving experience and handle these challenges routinely, with unsurpassed commitment to safety, delivering your RV right to your destination.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Popular Routes</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Vancouver - Kelowna
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Victoria - Calgary
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Kamloops - Alberta
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Vancouver Island destinations
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Sunshine Coast destinations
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
                  <p className="text-gray-600">Safe and secure transport of travel trailers of all sizes across BC.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Destination Trailer Delivery</h3>
                  <p className="text-gray-600">Specialized delivery services for destination trailers to your chosen location.</p>
                </div>
              </div>

              <div className="mt-8">
                <img
                  className="w-full h-64 object-cover rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
                  alt="BC mountain highway"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">BC RV HAULING</h2>
            <p className="text-gray-700 leading-relaxed">
              We provide dedicated RV transport services across British Columbia, handling all major trailer types with reliable scheduling and RV experience well beyond industry standards! WE GO ANYWHERE THERE'S A ROAD, A BRIDGE, A MOUNTAIN OR A FERRY!!
            </p>
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default BritishColumbia;
