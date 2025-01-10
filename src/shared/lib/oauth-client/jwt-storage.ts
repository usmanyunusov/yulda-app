import EventEmitter from "./event-emitter";
import GuestiaStorage from "./guestia-storage";

export default class JWTStorage extends EventEmitter {
  storage: GuestiaStorage;
  state: string | null;

  constructor() {
    super();

    this.storage = new GuestiaStorage("localStorage", {
      jwt: {
        defaultValue: null,
      },
    });
    this.storage.get("jwt").then((jwt) => {
      this.state = jwt || null;
    });

    this.state = null;
  }

  async get(): Promise<string | null> {
    this.state = (await this.storage.get("jwt")) || null;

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
