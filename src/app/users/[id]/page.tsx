import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { API } from "@/lib/api";
import type { User } from "@/types";
import UserDetailCard from "@/components/UserDetailCard";
import UserPostsTodos from "@/components/UserPostsTodos";
import SkeletonLoader from "@/components/SkeletonLoader";
import BackButton from "@/components/BackButton";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await fetch(API.user(id), { next: { revalidate: 60 } });
    if (!res.ok) return { title: "User Not Found" };
    const user: User = await res.json();
    return {
      title: user.name,
      description: `Profile of ${user.name} — ${user.company.name}`,
    };
  } catch {
    return { title: "User" };
  }
}

export default async function UserDetailPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { from } = await searchParams;

  const userId = parseInt(id, 10);
  if (isNaN(userId) || userId < 1) notFound();

  let user: User | null = null;
  try {
    const res = await fetch(API.user(userId), { next: { revalidate: 60 } });
    if (res.status === 404) notFound();
    if (!res.ok) throw new Error("Failed to fetch user");
    user = await res.json();
  } catch {
    throw new Error("Failed to load user");
  }

  if (!user) notFound();

  const backHref = `/users${from ? `?${decodeURIComponent(from)}` : ""}`;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="mb-3">
        <BackButton href={backHref} />
      </div>

      <div className="mb-3">
        <UserDetailCard user={user} />
      </div>

      <Suspense fallback={<SkeletonLoader rows={4} />}>
        <UserPostsTodos userId={userId} />
      </Suspense>
    </div>
  );
}
