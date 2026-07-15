import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

describe('Navbar', () => {
  it('renders the provided application title', () => {
    render(
      <MemoryRouter>
        <Navbar title="Test Shop" />
      </MemoryRouter>
    );

    expect(screen.getByTestId('navbar-title').textContent).toBe('Test Shop');
  });

  it('renders the promo banner', () => {
    render(
      <MemoryRouter>
        <Navbar title="Test Shop" />
      </MemoryRouter>
    );

    const banner = screen.getByTestId('promo-banner');
    expect(banner.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Free shipping on all orders over $50! Shop now and save.'
    );
  });
});
