import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'View our portfolio of custom logo mats and see the quality craftsmanship we deliver.',
};

export default function GalleryPage() {
  return (
    <>
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Work Gallery</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the quality and craftsmanship of our custom logo mats in action.
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Gallery items - placeholders for actual images */}
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden transition-transform group-hover:scale-105">
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <svg className="h-16 w-16 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm">Logo Mat #{i + 1}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900">
                    Custom Mat Project {i + 1}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {i % 3 === 0 ? 'Corporate Office' : i % 3 === 1 ? 'Retail Store' : 'Restaurant'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to See Your Logo on a Mat?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Upload your logo and get a free mockup of how it will look on our premium mats.
          </p>
          <button className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl">
            Get Free Mockup
          </button>
        </div>
      </div>

      <CTASection />
    </>
  );
}
