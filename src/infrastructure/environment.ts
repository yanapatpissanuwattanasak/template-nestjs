import 'dotenv/config';
import * as process from 'node:process';

// Shape of the main section of environment configuration
export interface MainEnv {
  port: number;
  nodeEnv: string;
}

// Aggregate typed config
export interface EnvConfigType {
  main: MainEnv;
}

let cachedConfig: EnvConfigType | null = null;

/**
 * Validate and normalize a port value.
 * Falls back to defaultPort if invalid.
 */
function normalizePort(raw: string | undefined, defaultPort = 3000): number {
  if (!raw) return defaultPort;
  const parsed = parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed <= 0 || parsed > 65535) {
    console.warn(
      `Invalid PORT '${raw}' provided. Falling back to ${defaultPort}.`,
    );
    return defaultPort;
  }
  return parsed;
}

/**
 * Loads environment variables into a typed configuration object.
 * Uses a simple in-memory cache so subsequent calls are cheap.
 */
export function loadEnv(): EnvConfigType {
  if (cachedConfig) return cachedConfig;

  const config: EnvConfigType = {
    main: {
      port: normalizePort(process.env.PORT, 3000),
      nodeEnv: process.env.NODE_ENV ?? 'development',
    },
  };

  cachedConfig = config;
  return config;
}

/**
 * Convenience accessor for already loaded configuration.
 * Will call loadEnv() if not yet loaded.
 */
export function getEnv(): EnvConfigType {
  return cachedConfig ?? loadEnv();
}

/**
 * Testing helper: clears the cached configuration so subsequent calls
 * re-read process.env. Avoid in production code.
 */
export function __resetEnvCacheForTests(): void {
  cachedConfig = null;
}

// Eager load so bootstrap code can import and use immediately if desired.
export const envConfig: EnvConfigType = loadEnv();
