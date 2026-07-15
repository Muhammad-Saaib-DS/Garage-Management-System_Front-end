import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import "./Layout.css";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">{children}</main>
    </div>
  );
}