import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const Alberta = () => {
  return (
    <>
      <SEOHead
        title="RV Transport Services in Alberta | RV HAULING"
        description="Professional RV transport services across Alberta including Calgary, Edmonton, Red Deer, Lethbridge, Medicine Hat. Reliable RV hauling for travel trailers, fifth wheels, and destination trailers."
      />
      <div className="bg-gray-50 min-h-screen">
        <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=1920"
              alt="Alberta Rocky Mountains"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          </div>

          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  RV Transport Services in <span className="text-orange-500">Alberta</span>
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-100">
                  <span className="text-orange-500 font-bold">RV HAULING</span> provides reliable RV transport services across Alberta, including Calgary, Rocky Mountain House, Edmonton, Red Deer, Brooks, Medicine Hat, Lethbridge, and surrounding regions.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Expert RV Hauling in Alberta</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <p className="text-gray-600 leading-relaxed">
                  From urban centers to remote areas, we handle long-distance RV transport safely and efficiently across Alberta. Based in Chestermere, we are your local experts in professional RV hauling services.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Popular Routes</h2>
              <div className="bg-green-50 p-6 rounded-lg shadow-md">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Calgary - Northern Alberta destinations
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Calgary - Vancouver
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Alberta - Sunshine Coast
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Alberta - Shuswap Lake Areas
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    Alberta - Okanagan Lake Areas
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
                  <p className="text-gray-600">Safe and secure transport of travel trailers throughout Alberta and beyond.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Destination Trailer Delivery</h3>
                  <p className="text-gray-600">Specialized delivery services for destination trailers to campgrounds and seasonal sites.</p>
                </div>
              </div>

              <div className="mt-8">
                <img
                  className="w-full h-64 object-cover rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&q=80&w=800"
                  alt="Alberta landscape"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">RV HAULING Across Alberta</h2>
            <p className="text-gray-700 leading-relaxed">
              Professional RV hauling services across Alberta with highly dedicated, experienced and professional staff. WE GO ANYWHERE THERE'S A ROAD, A BRIDGE, A MOUNTAIN OR A FERRY!
            </p>
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default Alberta;
