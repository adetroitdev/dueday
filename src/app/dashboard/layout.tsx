import { StoreProvider } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { Toast } from "./Toast";

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <StoreProvider>
      <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
        <Sidebar />
        <main className="px-5 sm:px-8 lg:px-12 py-8 lg:py-10 max-w-6xl w-full">
          {children}
        </main>
      </div>
      <Toast />
    </StoreProvider>
  );
}
