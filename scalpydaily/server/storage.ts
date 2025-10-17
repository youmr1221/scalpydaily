// Storage is handled client-side using localStorage
// See client/src/lib/storage.ts for the storage implementation

export interface IStorage {}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
