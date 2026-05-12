import Link from "next/link";
import { Tag, Badge } from "antd";
import type { UserWithActivity } from "@/types";

interface Props {
  users: UserWithActivity[];
  searchParams: string;
}

export default function UserMobileCard({ users, searchParams }: Props) {
  if (!users.length) return null;
  return (
    <div className="space-y-3">
      {users.map((u) => (
        <Link
          key={u.id}
          href={`/users/${u.id}?from=${encodeURIComponent(searchParams)}`}
          className="block bg-white rounded-xl border p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-gray-900 truncate max-w-[180px]">
                {u.name}
              </p>
              <p className="text-sm text-gray-500 truncate">{u.email}</p>
              <p className="text-xs text-blue-500 mt-1">{u.website}</p>
            </div>
            <Badge
              count={u.activity.pendingTodos}
              color="orange"
              title="Pending todos"
            />
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <Tag color="blue">{u.activity.totalPosts} posts</Tag>
            <Tag color="green">{u.activity.completedTodos} done</Tag>
            <Tag color="orange">{u.activity.pendingTodos} pending</Tag>
          </div>
        </Link>
      ))}
    </div>
  );
}
