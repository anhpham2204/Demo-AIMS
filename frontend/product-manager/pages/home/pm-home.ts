// PM Homepage — no logic needed, navigation handled inline
// Expose navigate() in window scope so onclick attributes can call it
declare global {
  interface Window {
    navigate: (path: string) => void;
  }
}

window.navigate = (path: string) => {
  window.location.href = path;
};

export {};
