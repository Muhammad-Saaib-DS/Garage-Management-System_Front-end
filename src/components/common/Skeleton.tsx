import "./Skeleton.css";

export default function StatCardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card__icon" />
      <div className="skeleton-card__lines">
        <div className="skeleton-line skeleton-line--wide" />
        <div className="skeleton-line skeleton-line--narrow" />
      </div>
    </div>
  );
}