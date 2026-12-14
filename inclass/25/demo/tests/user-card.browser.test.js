import { describe, expect, it } from 'vitest';
import '../src/user-card.js';

describe('user-card in Vitest Browser Mode', () => {
  // Fill this in after the JSDOM tests so the browser run stays focused.
  it('renders in a real browser preview provider session', () => {
    const card = document.createElement('user-card');
    card.user = {
      id: 'browser-user',
      name: 'Browser User',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
      location: 'Browser City',
      about: 'Checks the component in Browser Mode',
    };

    document.body.append(card);

    const root = card.shadowRoot;
    expect(root.querySelector('h2').textContent).toBe('Browser User');
    expect(root.querySelector('button').textContent).toBe('Follow');
  });
});
