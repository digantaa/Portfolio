"use client";

import { useEffect, useState } from "react";

let arrived = false; // true once the first page has loaded

/** Remounts on every page change, so each page fades in. The first one shows at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(arrived);
  useEffect(() => {
    arrived = true;
  }, []);

  return <div className={fade ? "page-fade" : undefined}>{children}</div>;
}
