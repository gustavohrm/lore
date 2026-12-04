import type { ProviderId } from "./types";

/**
 * What went wrong, in the terms the interface explains to the user. Each kind maps to one thing the user can
 * do about it, which `docs/specs/providers.md` lists.
 */
export type ProviderErrorKind =
  /** The key was refused. */
  | "auth"
  /** The account behind the key is out of credit or over its spending limit. */
  | "quota"
  /** Too many requests; trying again later works. */
  | "rate-limit"
  /** The provider could not be reached. */
  | "network"
  /** The provider or the model is down or overloaded. */
  | "unavailable"
  /** The provider refused the request itself, such as an unknown model or a prompt over the context window. */
  | "invalid-request"
  /** The caller aborted. */
  | "aborted"
  /** Anything the adapter could not classify. */
  | "unknown";

/** Options for {@link ProviderError}. */
export interface ProviderErrorOptions {
  /** The provider that failed. */
  provider: ProviderId;
  /** What went wrong. */
  kind: ProviderErrorKind;
  /** For `rate-limit`, how long the provider asked to wait, in milliseconds, when it said. */
  retryAfterMs?: number;
  /** The underlying error. It MUST NOT carry the API key, in its message or anywhere else. */
  cause?: unknown;
}

/** The one error type every `TextProvider` method reports. */
export class ProviderError extends Error {
  /** The provider that failed. */
  readonly provider: ProviderId;
  /** What went wrong. */
  readonly kind: ProviderErrorKind;
  /** For `rate-limit`, how long the provider asked to wait, in milliseconds, when it said. */
  readonly retryAfterMs: number | undefined;

  /**
   * Creates the error.
   *
   * @param message - A description for logs. It MUST NOT contain the API key.
   * @param options - The provider, the kind, and the details.
   */
  constructor(message: string, options: ProviderErrorOptions) {
    super(message, { cause: options.cause });
    this.name = "ProviderError";
    this.provider = options.provider;
    this.kind = options.kind;
    this.retryAfterMs = options.retryAfterMs;
  }
}
