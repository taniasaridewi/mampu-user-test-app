import { Skeleton } from "antd";

export default function SkeletonLoader({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading...">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="bg-white rounded-lg p-4 border">
          <Skeleton active paragraph={{ rows: 1 }} />
        </div>
      ))}
    </div>
  );
}
