// Two very soft pools of warm stage light drifting behind the whole page, so dark sections never read as a flat fill.
// Fixed and pointer-events-none, animated with transform only.
export default function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="drift-a absolute -left-[20vw] -top-[25vh] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(232,162,63,0.09),transparent)]" />
      <div className="drift-b absolute -bottom-[30vh] -right-[20vw] h-[90vh] w-[75vw] rounded-full bg-[radial-gradient(closest-side,rgba(150,28,52,0.16),transparent)]" />
    </div>
  );
}
