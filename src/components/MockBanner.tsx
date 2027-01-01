import config from "@/config";
import { MOCK_BANNER } from "@/lib/mock/data";

export function MockBanner() {
  if (!config.features.useMock && !config.features.authBypass) {
    return null;
  }

  return (
    <div
      role="status"
      className="border-b border-status-flagged-border bg-status-flagged-bg px-4 py-2 text-center text-small text-status-flagged-text"
    >
      {config.features.useMock ? (
        <>
          <strong className="font-semibold">Mock mode.</strong> {MOCK_BANNER}
        </>
      ) : null}
      {config.features.authBypass ? (
        <>
          {config.features.useMock ? " " : null}
          <strong className="font-semibold">Auth bypass.</strong> Clerk is not active.
        </>
      ) : null}
    </div>
  );
}
