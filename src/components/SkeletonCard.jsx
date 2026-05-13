// src/components/SkeletonCard.jsx
export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="skeleton h-36 w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="skeleton h-8 rounded-lg" />
          <div className="skeleton h-8 rounded-lg" />
          <div className="skeleton h-8 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
