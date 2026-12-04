import { describe, expect, it } from "vitest";

import type { Chat, Credential, Message, Storage } from "./types";

/** Builds a chat for a test, with the fields a test does not care about filled in. */
export function testChat(overrides: Partial<Chat> & Pick<Chat, "id">): Chat {
  return {
    title: "The Long Night",
    scenario: "A lighthouse, a storm, and a keeper who stopped answering the radio.",
    character: { name: "Marrow", persona: "The keeper. Polite, tired, hiding something." },
    user: { name: "Ines", persona: "A coast guard officer sent to check on him." },
    provider: "openrouter",
    model: "anthropic/claude-sonnet-5.5",
    createdAt: 1_000,
    updatedAt: 1_000,
    ...overrides,
  };
}

/** Builds a message for a test, with the fields a test does not care about filled in. */
export function testMessage(overrides: Partial<Message> & Pick<Message, "id" | "chatId">): Message {
  return { author: "user", content: "*knocks on the door*", createdAt: 1_000, ...overrides };
}

/**
 * Registers the tests every {@link Storage} implementation MUST pass.
 *
 * @param name - The implementation's name, shown in the test report.
 * @param create - Returns a new, empty storage, one per test.
 */
export function describeStorageContract(name: string, create: () => Promise<Storage>): void {
  describe(`${name} follows the storage contract`, () => {
    it("returns what was stored, as a copy", async () => {
      const storage = await create();
      const chat = testChat({ id: "a" });
      await storage.chats.put(chat);
      chat.title = "changed after put";
      const read = await storage.chats.get("a");
      expect(read).toEqual(testChat({ id: "a" }));
      read!.title = "changed after get";
      expect((await storage.chats.get("a"))?.title).toBe("The Long Night");
    });

    it("replaces a record with the same id", async () => {
      const storage = await create();
      await storage.chats.put(testChat({ id: "a", title: "first" }));
      await storage.chats.put(testChat({ id: "a", title: "second" }));
      expect(await storage.chats.list()).toEqual([testChat({ id: "a", title: "second" })]);
    });

    it("returns undefined for a missing record, and deleting one does nothing", async () => {
      const storage = await create();
      expect(await storage.chats.get("missing")).toBeUndefined();
      await expect(storage.chats.delete("missing")).resolves.toBeUndefined();
    });

    it("lists chats most recently updated first", async () => {
      const storage = await create();
      await storage.chats.put(testChat({ id: "old", updatedAt: 1 }));
      await storage.chats.put(testChat({ id: "new", updatedAt: 3 }));
      await storage.chats.put(testChat({ id: "mid", updatedAt: 2 }));
      expect((await storage.chats.list()).map((c) => c.id)).toEqual(["new", "mid", "old"]);
    });

    it("lists one chat's messages, oldest first, ties by id", async () => {
      const storage = await create();
      await storage.messages.put(testMessage({ id: "b", chatId: "a", createdAt: 2 }));
      await storage.messages.put(testMessage({ id: "c", chatId: "a", createdAt: 1 }));
      await storage.messages.put(testMessage({ id: "a", chatId: "a", createdAt: 2 }));
      await storage.messages.put(testMessage({ id: "z", chatId: "other", createdAt: 0 }));
      expect((await storage.messages.listByChat("a")).map((m) => m.id)).toEqual(["c", "a", "b"]);
      expect(await storage.messages.listByChat("unknown")).toEqual([]);
    });

    it("deletes a chat with its messages and leaves other chats alone", async () => {
      const storage = await create();
      await storage.chats.put(testChat({ id: "doomed" }));
      await storage.chats.put(testChat({ id: "spared" }));
      await storage.messages.put(testMessage({ id: "1", chatId: "doomed" }));
      await storage.messages.put(testMessage({ id: "2", chatId: "spared" }));
      await storage.deleteChat("doomed");
      expect(await storage.chats.get("doomed")).toBeUndefined();
      expect(await storage.messages.listByChat("doomed")).toEqual([]);
      expect(await storage.chats.get("spared")).toBeDefined();
      expect((await storage.messages.list()).map((m) => m.id)).toEqual(["2"]);
    });

    it("lists credentials oldest first", async () => {
      const storage = await create();
      const credential = (id: string, createdAt: number): Credential => ({
        id,
        provider: "openrouter",
        label: id,
        secret: "sk-test-not-a-real-key",
        createdAt,
      });
      await storage.credentials.put(credential("second", 2));
      await storage.credentials.put(credential("first", 1));
      expect((await storage.credentials.list()).map((c) => c.id)).toEqual(["first", "second"]);
    });
  });
}
