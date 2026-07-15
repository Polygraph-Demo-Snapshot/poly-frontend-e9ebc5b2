import { getAppTitle } from './data-access-products';

describe('getAppTitle', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the title from the backend API', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ title: 'Test Shop' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(getAppTitle()).resolves.toBe('Test Shop');
    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/api/title');
  });

  it('throws when the backend request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

    await expect(getAppTitle()).rejects.toThrow(
      'Failed to fetch application title'
    );
  });
});
