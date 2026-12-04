import { describe, expect, it } from "vitest";

import { ProviderError, type ProviderErrorKind } from "./errors";
import type { TextEvent, TextProvider } from "./types";

/**
 * A situation the provider under test is put in. An adapter's test builds each one, usually by answering its
 * requests with a stubbed `fetch`.
 */
export type ProviderScenario = "healthy" | "rejected-key" | "out-of-credit" | "rate-limited" | "offline";

/** What an implementation hands the contract suite. */
export interface ProviderContractHarness {
  /** The key every provider the harness creates was built with. The suite checks no error ever contains it. */
  apiKey: string;
  /** A model id the healthy provider accepts. */
  model: string;
  /**
   * Creates the provider under test in a scenario. In `healthy`, a reply MUST stream at least two `text`
   * events, so the suite can abort between them.
   */
  create(scenario: ProviderScenario): TextProvider;
}

async function collect(stream: AsyncIterable<TextEvent>): Promise<TextEvent[]> {
  const events: TextEvent[] = [];
  for await (const event of stream) {
    events.push(event);
  }
  return events;
}

/** How a call failed, reduced to what the contract checks, so a test can assert it in one `toEqual`. */
interface Failure {
  kind: ProviderErrorKind | "not a ProviderError" | "did not fail";
  provider?: string;
  leaksKey?: boolean;
}

async function failureOf(run: () => Promise<unknown>, apiKey: string): Promise<Failure> {
  try {
    await run();
    return { kind: "did not fail" };
  } catch (error) {
    if (!(error instanceof ProviderError)) {
      return { kind: "not a ProviderError" };
    }
    const everything = [error.message, error.stack, String(error.cause), JSON.stringify(error)].join(" ");
    return { kind: error.kind, provider: error.provider, leaksKey: everything.includes(apiKey) };
  }
}

/**
 * Registers the tests every {@link TextProvider} implementation MUST pass.
 *
 * @param name - The implementation's name, shown in the test report.
 * @param harness - How to build the implementation in each scenario.
 */
export function describeProviderContract(name: string, harness: ProviderContractHarness): void {
  const { apiKey, model } = harness;
  const failed = (provider: TextProvider, kind: ProviderErrorKind): Failure => ({
    kind,
    provider: provider.id,
    leaksKey: false,
  });
  const prompt = [{ role: "user", content: "Say something ominous." }] as const;

  describe(`${name} follows the provider contract`, () => {
    it("lists models with unique ids and a name", async () => {
      const models = await harness.create("healthy").listModels();
      expect(new Set(models.map((m) => m.id)).size).toBe(models.length);
      for (const m of models) {
        expect(m.name).not.toBe("");
      }
    });

    it("accepts a working key", async () => {
      expect(await harness.create("healthy").checkKey()).toEqual({ valid: true });
    });

    it("streams text, then exactly one finish event, last", async () => {
      const events = await collect(harness.create("healthy").streamText({ model, messages: prompt }));
      expect(events.filter((e) => e.type === "text").length).toBeGreaterThanOrEqual(2);
      expect(events.filter((e) => e.type === "finish")).toHaveLength(1);
      expect(events.at(-1)?.type).toBe("finish");
    });

    it("stops with an aborted error when aborted mid-stream", async () => {
      const provider = harness.create("healthy");
      const controller = new AbortController();
      const iterator = provider
        .streamText({ model, messages: prompt, signal: controller.signal })
        [Symbol.asyncIterator]();
      const first = await iterator.next();
      expect(first.value).toMatchObject({ type: "text" });
      controller.abort();
      expect(await failureOf(() => iterator.next(), apiKey)).toEqual(failed(provider, "aborted"));
    });

    it("yields nothing when the signal is already aborted", async () => {
      const provider = harness.create("healthy");
      const signal = AbortSignal.abort();
      expect(await failureOf(() => collect(provider.streamText({ model, messages: prompt, signal })), apiKey)).toEqual(
        failed(provider, "aborted"),
      );
      expect(await failureOf(() => provider.listModels(signal), apiKey)).toEqual(failed(provider, "aborted"));
    });

    it("answers a refused key instead of throwing, and fails requests as auth", async () => {
      const provider = harness.create("rejected-key");
      expect(await provider.checkKey()).toEqual({ valid: false, reason: "rejected" });
      expect(await failureOf(() => collect(provider.streamText({ model, messages: prompt })), apiKey)).toEqual(
        failed(provider, "auth"),
      );
    });

    it("answers an empty account instead of throwing, and fails requests as quota", async () => {
      const provider = harness.create("out-of-credit");
      expect(await provider.checkKey()).toEqual({ valid: false, reason: "no-credit" });
      expect(await failureOf(() => collect(provider.streamText({ model, messages: prompt })), apiKey)).toEqual(
        failed(provider, "quota"),
      );
    });

    it("fails a throttled request as rate-limit", async () => {
      const provider = harness.create("rate-limited");
      expect(await failureOf(() => collect(provider.streamText({ model, messages: prompt })), apiKey)).toEqual(
        failed(provider, "rate-limit"),
      );
    });

    it("throws a network error when it cannot reach an answer", async () => {
      const provider = harness.create("offline");
      expect(await failureOf(() => provider.checkKey(), apiKey)).toEqual(failed(provider, "network"));
      expect(await failureOf(() => provider.listModels(), apiKey)).toEqual(failed(provider, "network"));
    });
  });
}
