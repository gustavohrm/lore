import { ProviderError, type ProviderErrorKind } from "./errors";
import type { KeyCheck, ModelInfo, ProviderId, TextEvent, TextProvider, TextRequest } from "./types";

/** Options for {@link createScriptedProvider}. */
export interface ScriptedProviderOptions {
  /** The provider to pose as. */
  id: ProviderId;
  /** The models it lists. */
  models: ModelInfo[];
  /** The chunks every reply streams, in order. */
  reply: readonly string[];
  /**
   * Makes every call fail with this kind instead. `auth` and `quota` make {@link TextProvider.checkKey} answer
   * `valid: false`, as a real provider's refusal does, and every other kind makes it throw.
   */
  failWith?: ProviderErrorKind;
  /** For a `rate-limit` failure, the wait it reports, in milliseconds. */
  retryAfterMs?: number;
}

/**
 * Creates a provider that replies from a script and never touches the network.
 *
 * @remarks
 * It is the reference implementation the provider contract suite runs against, which proves the suite itself,
 * and a stand-in for interface work that should not spend anyone's credit.
 *
 * @param options - What it replies, or how it fails.
 * @returns A provider that follows every rule of {@link TextProvider}.
 */
export function createScriptedProvider(options: ScriptedProviderOptions): TextProvider {
  const { id, failWith } = options;

  const fail = (kind: ProviderErrorKind): ProviderError =>
    new ProviderError(`Scripted ${kind} failure`, {
      provider: id,
      kind,
      retryAfterMs: kind === "rate-limit" ? options.retryAfterMs : undefined,
    });

  const throwIfAborted = (signal: AbortSignal | undefined): void => {
    if (signal?.aborted) {
      throw new ProviderError("The request was aborted", { provider: id, kind: "aborted", cause: signal.reason });
    }
  };

  return {
    id,

    async listModels(signal) {
      throwIfAborted(signal);
      if (failWith) {
        throw fail(failWith);
      }
      return options.models.map((model) => ({ ...model }));
    },

    async checkKey(signal): Promise<KeyCheck> {
      throwIfAborted(signal);
      if (failWith === "auth") {
        return { valid: false, reason: "rejected" };
      }
      if (failWith === "quota") {
        return { valid: false, reason: "no-credit" };
      }
      if (failWith) {
        throw fail(failWith);
      }
      return { valid: true };
    },

    async *streamText(request: TextRequest): AsyncGenerator<TextEvent> {
      throwIfAborted(request.signal);
      if (failWith) {
        throw fail(failWith);
      }
      for (const text of options.reply) {
        yield { type: "text", text };
        // The consumer may abort while this generator is suspended at the yield above.
        throwIfAborted(request.signal);
      }
      yield { type: "finish", reason: "stop" };
    },
  };
}
