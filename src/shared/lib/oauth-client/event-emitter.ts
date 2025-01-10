export default class EventEmitter {
  subscribers: Record<string, Function[]>;

  constructor() {
    this.subscribers = {};
  }
  emit<T>(key: string, value: T) {
    const subscriber = this.subscribers[key];

    if (subscriber) {
      subscriber.forEach((fn) => fn(value));
    }
  }

  on(key: string, fn: any) {
    if (!this.subscribers[key]) {
      this.subscribers[key] = [];
    }

    this.subscribers[key].push(fn);
  }

  off(key: string, value: any) {
    if (!this.subscribers[key]) {
      this.subscribers[key] = [];
    }

    this.subscribers[key] = this.subscribers[key].filter((t) => t !== value);
  }
}
