import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/**
 * Returns false during server rendering and hydration, true on the client
 * afterwards. Avoids calling setState inside an effect just to detect mount.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
