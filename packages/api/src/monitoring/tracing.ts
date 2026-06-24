/**
 * OpenTelemetry tracing — stubbed for local dev.
 * Full tracing requires an OTLP collector (Jaeger/Tempo).
 */

export const sdk = null;

export function initializeTracing(): void {
  // no-op in dev without a collector
}

export function getTraceId(): string | undefined {
  return undefined;
}
