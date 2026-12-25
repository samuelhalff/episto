import { useCallback, useState, type SyntheticEvent } from "react";

/**
 * Marketing pages start React after the first paint (lib/defer-boot.ts).
 * Menus are therefore server-rendered as native `<details>` disclosures with
 * plain links, which work before hydration. Once React has hydrated, the
 * component switches to its React version, but never while the visitor has the
 * native disclosure open: it switches when that disclosure closes. Nothing is
 * captured or replayed.
 *
 * Returns `native` (render the `<details>` fallback), a callback ref for it
 * (attached when React hydrates the element) and an `onToggle` handler.
 */
export function useNativeUntilHydrated() {
  const [native, setNative] = useState(true);

  // Called when React attaches to the server-rendered <details> (hydration).
  const attach = useCallback((element: HTMLDetailsElement | null) => {
    if (element && !element.open) setNative(false);
  }, []);

  const onToggle = useCallback((event: SyntheticEvent<HTMLDetailsElement>) => {
    if (!event.currentTarget.open) setNative(false);
  }, []);

  return { native, attach, onToggle };
}
