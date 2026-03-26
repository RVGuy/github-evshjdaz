import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const Manitoba = () => {
  return (
    <>
      <SEOHead
        title="RV Transport Services in Manitoba | RV HAULING"
        description="Professional RV transport services across Manitoba including Winnipeg, Brandon and surrounding areas. Alberta-based RV hauling with inter-provincial expertise."
      />
      <div className="bg-gray-50 min-h-screen">
        <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1920"
              alt="Manitoba landscape"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          </div>

          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  RV Transport Services in <span className="text-orange-500">Manitoba</span>
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-100">
                  <span className="text-orange-500 font-bold">RV HAULING</span> offers professional RV transport services across Manitoba, including Winnipeg, Brandon and surrounding areas. We are Alberta based and will fetch an RV from anywhere you need!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reliable Manitoba Service</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <p className="text-gray-600 leading-relaxed">
                  Our experienced team provides safe and efficient RV transport services throughout Manitoba. Whether you need your RV moved within the province or transported to Western Canada destinations, we have you covered.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Service Areas</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Winnipeg and surrounding areas
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Brandon and surrounding areas
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Southern Manitoba destinations
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Inter-provincial routes to Saskatchewan and Alberta
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Services</h2>
              <div className="space-y-4">
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Travel Trailers</h3>
                  <p className="text-gray-600">Safe and secure transport of travel trailers across Manitoba and Western Canada.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Fifth Wheels</h3>
                  <p className="text-gray-600">Professional handling of fifth wheel trailers with proper equipment and expertise.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Destination Trailers</h3>
                  <p className="text-gray-600">Specialized delivery services for modern destination trailers.</p>
                </div>
              </div>

              <div className="mt-8">
                <img
                  className="w-full h-64 object-cover rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
                  alt="Manitoba nature"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">RV HAULING FOR MANITOBA</h2>
            <p className="text-gray-700 leading-relaxed">
              Safe and Reliable RV hauling services across Manitoba and western provinces for all RV trailer types, including travel trailers, fifth wheels and modern Destination Trailers. WE GO ANYWHERE THERE'S A ROAD, A BRIDGE OR A FERRY!
            </p>
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default Manitoba;
