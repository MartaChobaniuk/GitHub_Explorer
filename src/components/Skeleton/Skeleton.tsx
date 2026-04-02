import "./Skeleton.css";

type SkeletonProps = {
  rows?: number;
};

export const Skeleton = ({ rows = 8 }: SkeletonProps) => {
  return (
    <div className="skeleton">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="skeleton-row">
          <div className="skeleton-shimmer" />
        </div>
      ))}
    </div>
  );
};
