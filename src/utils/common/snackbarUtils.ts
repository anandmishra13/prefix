// utils/snackbarUtils.ts
type SnackbarState = {
  open: boolean;
  message: string;
  severity: "success" | "error" | "info" | "warning";
  duration: number;
};

class SnackbarManager {
  private listeners: Set<(state: SnackbarState) => void> = new Set();
  private state: SnackbarState = {
    open: false,
    message: "",
    severity: "success",
    duration: 4000,
  };

  subscribe(listener: (state: SnackbarState) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener); // Now returns void
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  showSnackbar(
    message: string,
    severity: "success" | "error" | "info" | "warning" = "success",
    duration: number = 4000,
  ) {
    this.state = { open: true, message, severity, duration };
    this.notify();
  }

  hideSnackbar() {
    this.state = { ...this.state, open: false };
    this.notify();
  }
}

export const snackbarManager = new SnackbarManager();

// Convenience functions
export const showSnackbar = (
  message: string,
  severity?: "success" | "error" | "info" | "warning",
  duration?: number,
) => snackbarManager.showSnackbar(message, severity, duration);

export const showSuccess = (message: string) =>
  showSnackbar(message, "success");
export const showError = (message: string) =>
  showSnackbar(message, "error", 60000);
export const showInfo = (message: string) => showSnackbar(message, "info");
export const showWarning = (message: string) =>
  showSnackbar(message, "warning");
