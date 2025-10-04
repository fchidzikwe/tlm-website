import FeatureCard from '@/components/FeatureCard';
import CTASection from '@/components/CTASection';
import Testimonial from '@/components/Testimonial';
import LogoCloud from '@/components/LogoCloud';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-gray-900 to-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Custom Logo Mats for Your Business
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-light">
              Make a lasting first impression with high-quality custom logo mats
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-secondary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Get Free Quote
              </Link>
              <Link
                href="/gallery"
                className="border-2 border-secondary text-secondary bg-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary hover:text-white transition-colors shadow-lg hover:shadow-xl"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Logo Mats?
            </h2>
            <p className="text-xl text-gray-600">
              Premium quality mats designed to last and impress
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Premium Quality"
              description="Made with the finest materials to withstand heavy foot traffic and weather conditions."
            />
            <FeatureCard
              icon={
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              }
              title="Custom Design"
              description="Upload your logo and we'll create a mat that perfectly represents your brand."
            />
            <FeatureCard
              icon={
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Fast Delivery"
              description="Quick turnaround times to get your custom mats delivered when you need them."
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Testimonial
              quote="The quality of our logo mat exceeded expectations. It looks professional and has held up perfectly after months of use."
              author="Sarah Johnson"
              company="Tech Solutions Inc."
            />
            <Testimonial
              quote="Great customer service and fast delivery. The mat perfectly matches our brand colors and looks amazing at our entrance."
              author="Mike Chen"
              company="Creative Agency"
            />
            <Testimonial
              quote="We've ordered multiple mats for our locations. Consistent quality and excellent attention to detail every time."
              author="Lisa Rodriguez"
              company="Retail Chain Co."
            />
          </div>
        </div>
      </section>

      {/* Logo Cloud */}
      <LogoCloud />

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
