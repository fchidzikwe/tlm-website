import { render, screen } from '@testing-library/react';
import Header from '@/components/Header';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

describe('Header Component', () => {
  it('renders the logo', () => {
    render(<Header />);
    expect(screen.getByText('Topical Logo Mats')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Header />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Industries')).toBeInTheDocument();
    expect(screen.getByText('Gallery')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('has correct navigation links', () => {
    render(<Header />);

    const homeLink = screen.getAllByText('Home')[0].closest('a');
    const productsLink = screen.getAllByText('Products')[0].closest('a');
    const contactLink = screen.getAllByText('Contact')[0].closest('a');

    expect(homeLink).toHaveAttribute('href', '/');
    expect(productsLink).toHaveAttribute('href', '/products');
    expect(contactLink).toHaveAttribute('href', '/contact');
  });
});
