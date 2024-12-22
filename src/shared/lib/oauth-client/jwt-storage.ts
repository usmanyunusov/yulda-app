import { EventEmitter } from "./event-emitter";
import GuestiaStorage from "./guestia-storage";
import GusetiaStorage from "./guestia-storage";

export default class JWTStorage extends EventEmitter {
  storage: GusetiaStorage;
  state: string | null;

  constructor() {
    super();

    this.storage = new GuestiaStorage("localStorage", {
      jwt: {
        defaultValue: null,
      },
    });
    this.state = this.storage.get("jwt") || null;
  }

  get(): string | null {
    return this.state;
  }

  set(jwt: string | null): void {
    this.state = jwt;
    this.storage.set("jwt", jwt);
    this.emit("set", jwt);
  }

  remove(): void {
    this.state = null;
    this.storage.remove("jwt");
    this.emit("remove", null);
  }
}
