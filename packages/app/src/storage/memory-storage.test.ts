import { createMemoryStorage } from "./memory-storage";
import { describeStorageContract } from "./storage-contract";

describeStorageContract("the memory storage", async () => createMemoryStorage());
