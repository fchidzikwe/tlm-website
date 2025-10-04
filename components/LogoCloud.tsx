import Image from 'next/image';

export default function LogoCloud() {
  const partners = [
    {
      name: 'Toyota',
      logo: '/logos/toyota.svg'
    },
    {
      name: 'Pick n Pay',
      logo: '/logos/pick-n-pay.svg'
    },
    {
      name: 'SPAR',
      logo: '/logos/spar.svg'
    },
    {
      name: 'Engen',
      logo: '/logos/engen.svg'
    },
    {
      name: 'Caltex',
      logo: '/logos/caltex.svg'
    },
    {
      name: 'Bay Argo',
      logo: '/logos/bay-argo.svg'
    },
    {
      name: 'Cliff & Tony Energy',
      logo: '/logos/cliff-tony.svg'
    },
    {
      name: 'Woolworths',
      logo: '/logos/woolworths.svg'
    },
    {
      name: 'Isuzu',
      logo: '/logos/isuzu.svg'
    }
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
          Trusted by Leading South African Companies
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
          {partners.map((partner, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white p-2 rounded-lg shadow-sm border h-20 flex items-center justify-center hover:shadow-md transition-all duration-300 group-hover:border-red-200 group-hover:scale-105">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={40}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="mt-3 text-xs text-gray-700 font-medium">{partner.name}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-gray-600 text-sm">
            Join these leading companies who trust us with their entrance solutions
          </p>
        </div>
      </div>
    </section>
  );
}
