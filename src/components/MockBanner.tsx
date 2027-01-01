import { MOCK_BANNER } from "@/lib/mock/data";

export function MockBanner() {
  if (import.meta.env.VITE_USE_MOCK === "false") {
    return null;
  }

  return (
    <div
      role="status"
      className="border-b border-amber-300/80 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950"
    >
      <strong className="font-semibold">Mock mode.</strong> {MOCK_BANNER}
    </div>
  );
}
