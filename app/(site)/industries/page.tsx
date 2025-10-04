import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description: 'Custom logo mats for restaurants, retail, healthcare, corporate offices, and more.',
};

export default function IndustriesPage() {
  return (
    <>
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Industries We Serve</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From restaurants to corporate offices, we create custom logo mats for every industry.
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-blue-200">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Corporate Offices</h3>
              <p className="text-gray-600">
                Professional entrance mats that reinforce your corporate brand and create impressive first impressions.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-green-200">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Retail Stores</h3>
              <p className="text-gray-600">
                Eye-catching logo mats that welcome customers and promote your brand at every entrance.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-red-200">
              <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Healthcare</h3>
              <p className="text-gray-600">
                Hygienic, easy-to-clean logo mats perfect for medical facilities and healthcare environments.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-purple-200">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Education</h3>
              <p className="text-gray-600">
                Durable logo mats for schools, universities, and educational institutions that withstand heavy foot traffic.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-orange-200">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 7h10m-5-5v10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Restaurants</h3>
              <p className="text-gray-600">
                Food-safe, slip-resistant mats that enhance your restaurant's brand while ensuring safety.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-transparent hover:border-yellow-200">
              <div className="w-16 h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Hotels</h3>
              <p className="text-gray-600">
                Elegant logo mats that provide a warm welcome to guests while showcasing your hotel's brand.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </>
  );
}
