import Navbar from "@/components/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="space-y-8">
      <Navbar />
      {children}
    </main>
  );
}
