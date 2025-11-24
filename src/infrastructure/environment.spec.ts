import { getEnv, envConfig, __resetEnvCacheForTests } from './environment';

describe('Environment configuration', () => {
  it('should load a valid port number', () => {
    const cfg = getEnv();
    expect(cfg.main.port).toBeGreaterThan(0);
    expect(cfg.main.port).toBeLessThanOrEqual(65535);
  });

  it('should expose the same cached object via envConfig', () => {
    expect(envConfig).toBe(getEnv());
  });

  it('should default NODE_ENV to development if unset', () => {
    const original = process.env.NODE_ENV;
    delete process.env.NODE_ENV;
    __resetEnvCacheForTests();
    const freshCfg = getEnv();
    expect(freshCfg.main.nodeEnv).toBe('development');
    process.env.NODE_ENV = original; // restore
    __resetEnvCacheForTests();
  });
});
