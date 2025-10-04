import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our complete selection of custom logo mats and entrance solutions.',
};

export default function ProductsPage() {
  return (
    <>
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Products</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our complete range of custom logo mats designed for every business need.
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product categories with images */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v0"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>
                  <text x="12" y="14" textAnchor="middle" fontSize="4" fill="currentColor">LOGO</text>
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">Custom Logo Entrance Mats</h3>
                <p className="text-gray-600 mb-4">
                  Premium entrance mats with custom logo printing for professional first impressions. Made from durable materials that withstand heavy foot traffic.
                </p>
                <ul className="text-sm text-gray-600 mb-4 space-y-1">
                  <li>• Multiple sizes available</li>
                  <li>• High-resolution logo printing</li>
                  <li>• Anti-slip backing</li>
                  <li>• Easy to clean</li>
                </ul>
                <div className="text-lg font-bold text-secondary">Starting at R1,299</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <svg className="w-24 h-24 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  <circle cx="12" cy="12" r="2" fill="currentColor"/>
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">Anti-Fatigue Workshop Mats</h3>
                <p className="text-gray-600 mb-4">
                  Ergonomic mats with custom branding for workplace comfort and safety. Perfect for industrial environments and standing workstations.
                </p>
                <ul className="text-sm text-gray-600 mb-4 space-y-1">
                  <li>• Reduces fatigue and joint stress</li>
                  <li>• Oil and chemical resistant</li>
                  <li>• Custom logo embossing</li>
                  <li>• Various thickness options</li>
                </ul>
                <div className="text-lg font-bold text-secondary">Starting at R1,899</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                <svg className="w-24 h-24 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12l2 2 4-4"/>
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">Weather-Resistant Outdoor Mats</h3>
                <p className="text-gray-600 mb-4">
                  Weather-resistant outdoor mats perfect for exterior entrances. Built to withstand South African weather conditions.
                </p>
                <ul className="text-sm text-gray-600 mb-4 space-y-1">
                  <li>• UV and weather resistant</li>
                  <li>• Drainage holes for water flow</li>
                  <li>• Fade-resistant logo printing</li>
                  <li>• Heavy-duty construction</li>
                </ul>
                <div className="text-lg font-bold text-secondary">Starting at R1,699</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </>
  );
}
