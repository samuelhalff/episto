import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ResumeDraftPromptGate } from "../product/ResumeDraftPromptGate";

export function MarketingLayout({
  children,
  mainClassName,
}: {
  children: ReactNode;
  mainClassName?: string;
}) {
  return (
    <>
      <Header />
      <main id="main-content" className={mainClassName}>
        {children}
      </main>
      <Footer />
      <ResumeDraftPromptGate />
    </>
  );
}
