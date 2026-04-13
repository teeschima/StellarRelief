import { describe, it, expect } from 'vitest';
import { StellarAidClient } from '../src/client';

describe('SDK', () => {
  it('should initialize client', () => {
    const client = new StellarAidClient({});
    expect(client).toBeDefined();
  });
});
