import SkeletonLoader from '@/components/SkeletonLoader';
export default function Loading() {
  return <div className="max-w-3xl mx-auto space-y-4"><SkeletonLoader rows={6} /></div>;
}