declare global {
  interface Window {
    __AIRIN_STAGING__?: boolean;
  }
}

export default function StagingBadge() {
  if (typeof window === "undefined" || !window.__AIRIN_STAGING__) {
    return null;
  }

  return (
    <div className="staging-badge" role="status">
      TEST BUILD
    </div>
  );
}
