type TagProps = {
  children: React.ReactNode;
  inverse?: boolean;
};

export function Tag({ children, inverse = false }: TagProps) {
  return (
    <span
      className={`inline-flex border px-3 py-1 text-xs font-black tracking-[0.12em] ${
        inverse
          ? "border-white/25 text-white"
          : "border-nikkeiBlue/25 text-nikkeiBlue"
      }`}
    >
      {children}
    </span>
  );
}
