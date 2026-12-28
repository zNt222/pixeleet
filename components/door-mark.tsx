/** The society's mark: a lit doorway on an 11x12 pixel grid. */
export function DoorMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 14" aria-hidden shapeRendering="crispEdges" className={className}>
      <path fill="#d9ffec" d="M4 0h5v10H4z" />
      <path fill="#0a0a0c" d="M6 6h1v1h1v3H7V9H6v1H5V7h1z" />
      <path fill="#0fc383" d="M3 10h6v1H3zM2 11h6v1H2z" />
      <path fill="#0c5a41" d="M1 12h6v1H1zM0 13h6v1H0z" />
    </svg>
  );
}
