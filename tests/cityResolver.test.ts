
import cityResolver from '../src/resolvers/cityResolver';

describe('City Resolver', () => {
  it('returns city suggestions matching input', async () => {
    const result = await cityResolver.citySuggestions(null, { input: 'ca' });
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
});
