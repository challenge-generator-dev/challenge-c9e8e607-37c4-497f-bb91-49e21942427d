import type { Provider } from '@nestjs/common';
import { RuntimeConfig, RuntimeEnvironment } from './runtime-config.model';
import { loadRuntimeConfig } from './runtime-config.loader';

export const RUNTIME_CONFIG = 'RUNTIME_CONFIG';
export const RUNTIME_CONFIG_TOKEN = RUNTIME_CONFIG;

/**
 * La factoría es pura respecto del contenedor: recibe una fuente de entorno
 * opcional y permite sustituirla en pruebas sin alterar el provider productivo.
 */
export function runtimeConfigFactory(
  environment: RuntimeEnvironment = process.env,
): RuntimeConfig {
  return loadRuntimeConfig(environment);
}

export const runtimeConfigProvider: Provider = {
  provide: RUNTIME_CONFIG,
  useFactory: runtimeConfigFactory,
};

export const runtimeConfigProviders: Provider[] = [runtimeConfigProvider];
export const RuntimeConfigProvider = runtimeConfigProvider;
export const RUNTIME_CONFIG_PROVIDER = runtimeConfigProvider;

export default runtimeConfigProvider;