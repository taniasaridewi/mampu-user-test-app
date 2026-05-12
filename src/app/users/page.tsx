import { Suspense } from "react";
import UsersClient from "../../components/UsersClient";
import SkeletonLoader from "../../components/SkeletonLoader";

export const metadata = { title: "Users List" };

export default function UsersPage() {
  return (
    <Suspense fallback={<SkeletonLoader rows={8} />}>
      <UsersClient />
    </Suspense>
  );
}
