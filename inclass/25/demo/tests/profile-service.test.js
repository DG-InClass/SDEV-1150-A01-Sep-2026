import { afterEach, describe, expect, it, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { fetchUserProfiles, mapRandomUser } from '../src/profile-service.js';
import { randomUserApiUrl, randomUserResponse, testUsers } from './mocks/random-user-fixtures.js';
import { server } from './mocks/server.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('profile service', () => {
  it('maps Random User API data into the user-card data shape', () => {
    // Arrange
    const randomUser = randomUserResponse.results[0];

    // Act
    const user = mapRandomUser(randomUser);

    // Assert
    expect(user).toEqual(testUsers[0]);
  });

  // Fill these in during class. Start with the smallest direct fetch stub,
  // then move to MSW so the service can call the real Random User URL while
  // the test still receives deterministic data.
  it('can replace fetch with a stub during a test', async () => {
    // Arrange
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => ({ results: [randomUserResponse.results[0]] }),
    })));

    // Act
    const profiles = await fetchUserProfiles(1);

    // Assert
    expect(profiles).toEqual([testUsers[0]]);
  });

  it('returns mapped profile data from a mocked Random User API response', async () => {
    // Arrange is handled by the MSW server int tests/setup-msw.js.
    // Act
    const profiles = await fetchUserProfiles();
    // Assert
    expect(profiles).toEqual(testUsers);
  });

  it('throws when the mocked Random User API response is not ok', async() => {
    // Arrange
    server.use(
      http.get(randomUserApiUrl, () => new HttpResponse(null, { status: 503})),
    );

    // Act
    // The approach below "can" work, but it might be problematic in some cases
    // const action = fetchUserProfiles(); // Notice that I am NOT doing an await
    // This one is a lot "cleaner" because we are putting our test function inside
    // another function.
    const action = () => fetchUserProfiles();

    // Assert
    await expect(action).rejects.toThrow('Could not load random users.');
  });
});
