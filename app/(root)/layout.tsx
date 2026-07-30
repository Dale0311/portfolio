import Navbar from "@/components/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main id="hero">
      <Navbar />
      {children}
    </main>
  );
}
