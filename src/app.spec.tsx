import { render, screen, waitFor } from '@testing-library/react';
import { App } from './app';
import {
  getAppTitle,
  getProductById,
  getProducts,
} from './lib/data-access-products';

vi.mock('./lib/data-access-products', () => ({
  getAppTitle: vi.fn(),
  getProductById: vi.fn(),
  getProducts: vi.fn(),
}));

const getAppTitleMock = vi.mocked(getAppTitle);
const getProductByIdMock = vi.mocked(getProductById);
const getProductsMock = vi.mocked(getProducts);

describe('App', () => {
  beforeEach(() => {
    document.title = 'PolyShopping';
    getAppTitleMock.mockReset();
    getProductByIdMock.mockReset();
    getProductsMock.mockReset();
    getProductsMock.mockResolvedValue([]);
  });

  it('uses the backend title in the navbar and browser tab', async () => {
    getAppTitleMock.mockResolvedValue('Backend Shop');

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('navbar-title').textContent).toBe(
        'Backend Shop'
      );
      expect(document.title).toBe('Backend Shop');
    });
  });

  it('keeps the initial title when the backend title cannot be loaded', async () => {
    getAppTitleMock.mockRejectedValue(new Error('Unavailable'));

    render(<App />);

    await waitFor(() => {
      expect(getAppTitleMock).toHaveBeenCalledOnce();
    });
    expect(screen.getByTestId('navbar-title').textContent).toBe(
      'PolyShopping'
    );
    expect(document.title).toBe('PolyShopping');
  });
});
