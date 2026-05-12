"use client";
import { useMemo } from "react";
import useSWR from "swr";
import { useSearchParams, useRouter } from "next/navigation";
import { Alert } from "antd";
import { API } from "@/lib/api";
import type {
  User,
  Post,
  Todo,
  UserWithActivity,
  SortField,
  SortOrder,
  FilterType,
} from "@/types";
import UserFilters from "./UserFilters";
import UserTable from "./UserTable";
import UserMobileCard from "./UserMobileCard";
import SkeletonLoader from "./SkeletonLoader";

export default function UsersClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const sort = (searchParams.get("sort") ?? "name") as SortField;
  const order = (searchParams.get("order") ?? "asc") as SortOrder;
  const filter = (searchParams.get("filter") ?? "all") as FilterType;

  const {
    data: users,
    error: uErr,
    isLoading: uLoad,
  } = useSWR<User[]>(API.users);
  const {
    data: posts,
    error: pErr,
    isLoading: pLoad,
  } = useSWR<Post[]>(API.posts);
  const {
    data: todos,
    error: tErr,
    isLoading: tLoad,
  } = useSWR<Todo[]>(API.todos);

  const isLoading = uLoad || pLoad || tLoad;
  const hasError = uErr || pErr || tErr;

  const enriched = useMemo<UserWithActivity[]>(() => {
    if (!users || !posts || !todos) return [];
    return users.map((u) => ({
      ...u,
      activity: {
        totalPosts: posts.filter((p) => p.userId === u.id).length,
        completedTodos: todos.filter((t) => t.userId === u.id && t.completed)
          .length,
        pendingTodos: todos.filter((t) => t.userId === u.id && !t.completed)
          .length,
      },
    }));
  }, [users, posts, todos]);

  const filtered = useMemo(() => {
    let result = [...enriched];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      );
    }

    if (filter === "hasPending")
      result = result.filter((u) => u.activity.pendingTodos > 0);
    if (filter === "noCompleted")
      result = result.filter((u) => u.activity.completedTodos === 0);

    result.sort((a, b) => {
      const av =
        sort === "name"
          ? a.name.toLowerCase()
          : sort === "pendingTodos"
            ? a.activity.pendingTodos
            : a.activity.totalPosts;
      const bv =
        sort === "name"
          ? b.name.toLowerCase()
          : sort === "pendingTodos"
            ? b.activity.pendingTodos
            : b.activity.totalPosts;
      if (av < bv) return order === "asc" ? -1 : 1;
      if (av > bv) return order === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [enriched, search, filter, sort, order]);

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(searchParams.toString());
    value ? p.set(key, value) : p.delete(key);
    router.push(`/users?${p.toString()}`, { scroll: false });
  };

  if (isLoading) return <SkeletonLoader rows={8} />;
  if (hasError)
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load data"
        description="Please check your connection and try again."
      />
    );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">Users</h2>
        <span className="text-sm text-gray-500">
          {filtered.length} of {enriched.length} users
        </span>
      </div>

      <UserFilters
        search={search}
        sort={sort}
        order={order}
        filter={filter}
        onSearch={(v) => setParam("search", v)}
        onSort={(v) => setParam("sort", v)}
        onOrder={(v) => setParam("order", v)}
        onFilter={(v) => setParam("filter", v)}
      />

      {/* Desktop */}
      <div className="hidden md:block">
        <UserTable users={filtered} searchParams={searchParams.toString()} />
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <UserMobileCard
          users={filtered}
          searchParams={searchParams.toString()}
        />
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No users match your criteria.</p>
          <button
            className="mt-3 text-blue-500 underline text-sm"
            onClick={() => router.push("/users")}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
