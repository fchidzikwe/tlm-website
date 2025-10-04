import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Topical Logo Mats - your trusted partner for custom business entrance mats.',
};

export default function AboutPage() {
  return (
    <>
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">About Topical Logo Mats</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in creating high-quality custom logo mats that make a lasting first impression for businesses of all sizes.
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded with a passion for quality and customer satisfaction, Topical Logo Mats has been serving businesses
                across various industries for over a decade. We understand that your entrance is the first thing customers
                see, and we're committed to helping you make it memorable.
              </p>
              <p className="text-gray-600 mb-4">
                Our team of experienced designers and craftspeople work together to create custom mats that not only look
                great but are built to withstand the demands of high-traffic commercial environments.
              </p>
              <p className="text-gray-600">
                From small local businesses to large corporations, we've helped thousands of companies enhance their
                brand presence with our premium logo mats.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-red-100">
              <div className="text-4xl font-bold text-secondary mb-2">10+</div>
              <div className="text-gray-600 mb-6">Years of Experience</div>

              <div className="text-4xl font-bold text-secondary mb-2">5000+</div>
              <div className="text-gray-600 mb-6">Happy Customers</div>

              <div className="text-4xl font-bold text-secondary mb-2">50+</div>
              <div className="text-gray-600">Industries Served</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every mat is crafted with precision and attention to detail.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM9 9a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customer Focus</h3>
              <p className="text-gray-600">
                Our customers are at the heart of everything we do. We listen, understand, and deliver.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                We continuously improve our processes and materials to provide the best products.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </>
  );
}
