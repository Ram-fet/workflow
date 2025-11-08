export class Factory {
  static create(type, config) {
    switch(type) {
      case "api": return new ApiService(config);
      default: throw new Error(`Unknown type: ${type}`);
    }
  }
}
