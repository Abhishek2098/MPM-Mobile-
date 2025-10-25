// Helper to trigger the banner from any client component
export function notify(message: string, type: "success" | "error" | "info" = "info", duration = 2600) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("mpm:banner", { detail: { message, type, duration } }));
}