export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-orange" role="status">
      <span className="gear !size-20" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
