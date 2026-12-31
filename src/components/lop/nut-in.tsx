"use client";

export const PrintButton = ({ children }: { children: React.ReactNode }) => (
  <button type="button" className="nut nut-chinh" onClick={() => window.print()}>{children}</button>
);
