export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#FAF7F2] py-16">
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
