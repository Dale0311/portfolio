export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#FAF7F2] py-16">
      <div className="w-3/5 mx-auto space-y-16">{children}</div>
    </div>
  );
}
