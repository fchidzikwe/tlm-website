import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-r from-primary to-accent text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Make a Great First Impression?
        </h2>
        <p className="text-xl mb-8 text-red-light">
          Get your custom logo mat today and welcome customers in style.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Get a Quote
          </Link>
          <Link
            href="/products"
            className="border-2 border-secondary text-secondary bg-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary hover:text-white transition-colors shadow-lg hover:shadow-xl"
          >
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
