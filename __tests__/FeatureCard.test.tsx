import { render, screen } from '@testing-library/react';
import FeatureCard from '@/components/FeatureCard';

describe('FeatureCard Component', () => {
  const mockProps = {
    icon: <div data-testid="test-icon">📋</div>,
    title: 'Test Feature',
    description: 'This is a test feature description.'
  };

  it('renders the feature card with all props', () => {
    render(<FeatureCard {...mockProps} />);

    expect(screen.getByTestId('test-icon')).toBeDefined();
    expect(screen.getByText('Test Feature')).toBeDefined();
    expect(screen.getByText('This is a test feature description.')).toBeDefined();
  });

  it('applies correct CSS classes', () => {
    const { container } = render(<FeatureCard {...mockProps} />);
    const cardElement = container.firstChild as HTMLElement;

    expect(cardElement.className).toContain('text-center');
    expect(cardElement.className).toContain('p-6');
    expect(cardElement.className).toContain('bg-white');
    expect(cardElement.className).toContain('rounded-lg');
    expect(cardElement.className).toContain('shadow-md');
  });
});
