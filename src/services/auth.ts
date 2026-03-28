import { createExtensionStorage, type ExtensionStorage } from "@/shared/storage";
import type { UserSession } from "@/shared/domain";

export interface AuthGateway {
  getSession(): Promise<UserSession>;
}

export class LocalAuthGateway implements AuthGateway {
  constructor(private readonly storage: ExtensionStorage = createExtensionStorage()) {}

  async getSession(): Promise<UserSession> {
    await this.storage.ensureSeedData();
    return this.storage.getSession();
  }
}
