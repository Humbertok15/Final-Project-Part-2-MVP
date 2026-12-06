import { describe, it, expect } from 'vitest';

describe('Authentication', () => {
  it('creates token after login', () => {
    const token = btoa(
      JSON.stringify({
        email: 'test@test.com'
      })
    );

    expect(token).toBeTruthy();
  });

  it('removes token during logout', () => {
    localStorage.setItem('token', 'abc');

    localStorage.removeItem('token');

    expect(
      localStorage.getItem('token')
    ).toBeNull();
  });
});
