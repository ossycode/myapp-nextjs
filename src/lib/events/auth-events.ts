type UnauthorizedListener = () => void | Promise<void>;

class AuthEvents {
  private unauthorizedListeners = new Set<UnauthorizedListener>();

  onUnauthorized(listener: UnauthorizedListener) {
    this.unauthorizedListeners.add(listener);
    return () => {
      this.unauthorizedListeners.delete(listener);
    };
  }

  async emitUnauthorized() {
    for (const listener of this.unauthorizedListeners) {
      await listener();
    }
  }
}

export const authEvents = new AuthEvents();
