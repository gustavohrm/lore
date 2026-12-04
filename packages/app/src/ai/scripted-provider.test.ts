import { describeProviderContract, type ProviderScenario } from "./provider-contract";
import { createScriptedProvider } from "./scripted-provider";

const FAILURES = {
  healthy: undefined,
  "rejected-key": "auth",
  "out-of-credit": "quota",
  "rate-limited": "rate-limit",
  offline: "network",
} as const satisfies Record<ProviderScenario, string | undefined>;

describeProviderContract("the scripted provider", {
  apiKey: "sk-test-not-a-real-key",
  model: "scripted/narrator",
  create: (scenario) =>
    createScriptedProvider({
      id: "openrouter",
      models: [{ id: "scripted/narrator", name: "Narrator" }],
      reply: ["The tavern ", "goes quiet."],
      failWith: FAILURES[scenario],
      retryAfterMs: 1000,
    }),
});
