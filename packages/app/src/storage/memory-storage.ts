import type { Chat, Credential, Message, MessageRepository, Repository, Storage } from "./types";

function createRepository<T extends { id: string }>(
  records: Map<string, T>,
  compare: (a: T, b: T) => number,
): Repository<T> {
  return {
    async get(id) {
      const record = records.get(id);
      return record && structuredClone(record);
    },
    async put(record) {
      records.set(record.id, structuredClone(record));
    },
    async delete(id) {
      records.delete(id);
    },
    async list() {
      return [...records.values()].sort(compare).map((record) => structuredClone(record));
    },
  };
}

const byId = (a: { id: string }, b: { id: string }): number => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const oldestFirst = <T extends { id: string; createdAt: number }>(a: T, b: T): number =>
  a.createdAt - b.createdAt || byId(a, b);

/**
 * Creates a {@link Storage} that lives in memory and is gone on reload.
 *
 * @remarks
 * It is the reference implementation the storage contract suite runs against, and a stand-in for tests of
 * code that stores things. It copies records with `structuredClone`, as IndexedDB does, so a test cannot
 * pass by sharing an object the real storage would have copied.
 *
 * @returns An empty storage.
 */
export function createMemoryStorage(): Storage {
  const chatRecords = new Map<string, Chat>();
  const messageRecords = new Map<string, Message>();

  const messages: MessageRepository = {
    ...createRepository(messageRecords, oldestFirst),
    async listByChat(chatId) {
      return [...messageRecords.values()]
        .filter((message) => message.chatId === chatId)
        .sort(oldestFirst)
        .map((message) => structuredClone(message));
    },
  };

  return {
    chats: createRepository(chatRecords, (a, b) => b.updatedAt - a.updatedAt || byId(a, b)),
    messages,
    credentials: createRepository(new Map<string, Credential>(), oldestFirst),
    async deleteChat(chatId) {
      chatRecords.delete(chatId);
      for (const [id, message] of messageRecords) {
        if (message.chatId === chatId) {
          messageRecords.delete(id);
        }
      }
    },
  };
}
