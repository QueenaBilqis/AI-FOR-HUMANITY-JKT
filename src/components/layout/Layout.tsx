import { ReactNode } from "react";
import Navbar from "./Navbar";
import AccessibilityPanel from "./AccessibilityPanel";
import AIAssistant from "./AIAssistant";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background grid-metaverse">
      <Navbar />
      <AccessibilityPanel />
      <AIAssistant />
      <main className="pt-16">{children}</main>
    </div>
  );
};

export default Layout;
