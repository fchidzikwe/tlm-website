'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-primary">
              Topical Logo Mats
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="text-gray-900 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
              <Link href="/products" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                Products
              </Link>
              <Link href="/industries" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                Industries
              </Link>
              <Link href="/gallery" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                Gallery
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                About
              </Link>
              <Link href="/contact" className="bg-secondary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none focus:text-primary"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="text-gray-900 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                Home
              </Link>
              <Link href="/products" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                Products
              </Link>
              <Link href="/industries" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                Industries
              </Link>
              <Link href="/gallery" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                Gallery
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                About
              </Link>
              <Link href="/contact" className="bg-secondary text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-red-700 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
