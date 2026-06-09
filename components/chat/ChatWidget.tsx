"use client";

export function ChatWidget() {
  return (
    <button
      type="button"
      aria-label="Open Saarthi chatbot"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-white shadow-lg transition-all hover:bg-saffron-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
      disabled
    >
      🙏
    </button>
  );
}
