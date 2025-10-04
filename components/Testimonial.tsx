interface TestimonialProps {
  quote: string;
  author: string;
  company: string;
}

export default function Testimonial({ quote, author, company }: TestimonialProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-secondary">
      <div className="mb-4">
        <svg className="h-8 w-8 text-secondary" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
      </div>
      <blockquote className="text-gray-700 mb-4">
        "{quote}"
      </blockquote>
      <div className="text-sm">
        <div className="font-semibold text-gray-900">{author}</div>
        <div className="text-gray-600">{company}</div>
      </div>
    </div>
  );
}
