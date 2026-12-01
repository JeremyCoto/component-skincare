/** Repisa blanca flotante: cara superior, frente y sombra suave en la pared. */
export function Shelf({ enterDelay }: { enterDelay: number }) {
  return (
    <div
      aria-hidden
      className="relative -mt-[6px] h-[16px] motion-safe:animate-board-in"
      style={{ animationDelay: `${enterDelay}ms` }}
    >
      <div className="absolute inset-x-0 top-0 h-[8px] bg-[linear-gradient(to_bottom,#e6e6ea,#fbfbfd)]" />
      <div className="absolute inset-x-0 top-[8px] h-[8px] bg-[linear-gradient(to_bottom,#ffffff,#ececf0)] shadow-[0_1px_0_rgba(0,0,0,0.04)]" />
      <div className="absolute inset-x-[2%] top-[16px] h-[34px] bg-[radial-gradient(50%_100%_at_50%_0%,rgba(0,0,0,0.13),transparent)]" />
    </div>
  );
}
