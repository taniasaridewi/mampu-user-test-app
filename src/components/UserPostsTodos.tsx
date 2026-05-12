"use client";
import { useState } from "react";
import useSWR from "swr";
import { Tabs, List, Tag, Collapse, Alert, Badge } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined } from "@ant-design/icons";
import type { Post, Todo } from "@/types";
import { API } from "@/lib/api";
import SkeletonLoader from "./SkeletonLoader";

export default function UserPostsTodos({ userId }: { userId: number }) {
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [showAllTodos, setShowAllTodos] = useState(false);

  const {
    data: posts,
    error: pErr,
    isLoading: pLoad,
  } = useSWR<Post[]>(API.userPosts(userId));
  const {
    data: todos,
    error: tErr,
    isLoading: tLoad,
  } = useSWR<Todo[]>(API.userTodos(userId));

  const visiblePosts = showAllPosts ? posts : posts?.slice(0, 3);
  const visibleTodos = showAllTodos ? todos : todos?.slice(0, 5);

  const completedCount = todos?.filter((t) => t.completed).length ?? 0;
  const pendingCount = todos?.filter((t) => !t.completed).length ?? 0;

  const items = [
    {
      key: "posts",
      label: (
        <span>
          Posts <Badge count={posts?.length ?? 0} color="blue" />
        </span>
      ),
      children: pLoad ? (
        <SkeletonLoader rows={3} />
      ) : pErr ? (
        <Alert type="error" title="Failed to load posts" showIcon />
      ) : (
        <>
          <div className="divide-y">
            {visiblePosts?.map((post) => (
              <div key={post.id} className="py-2">
                <Collapse
                  ghost
                  items={[
                    {
                      key: post.id,
                      label: (
                        <span className="font-medium text-gray-800">
                          {post.title}
                        </span>
                      ),
                      children: (
                        <p className="text-gray-600 text-sm">{post.body}</p>
                      ),
                    },
                  ]}
                />
              </div>
            ))}
          </div>
          {posts && posts.length > 3 && (
            <button
              onClick={() => setShowAllPosts((p) => !p)}
              className="mt-2 text-blue-500 text-sm hover:underline w-full text-center"
            >
              {showAllPosts ? "Show less" : `Show all ${posts.length} posts`}
            </button>
          )}
        </>
      ),
    },
    {
      key: "todos",
      label: (
        <span>
          Todos
          <Tag color="green" className="ml-2">
            {completedCount} Done
          </Tag>{" "}
          <Tag color="orange">{pendingCount} Pending</Tag>
        </span>
      ),
      children: tLoad ? (
        <SkeletonLoader rows={4} />
      ) : tErr ? (
        <Alert type="error" title="Failed to load todos" showIcon />
      ) : (
        <>
          <div className="divide-y">
            {visibleTodos?.map((todo) => (
              <div key={todo.id} className="flex gap-2 items-start py-2">
                {todo.completed ? (
                  <CheckCircleOutlined className="text-green-500 mt-1 shrink-0" />
                ) : (
                  <ClockCircleOutlined className="text-orange-400 mt-1 shrink-0" />
                )}
                <span
                  className={
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-700"
                  }
                >
                  {todo.title}
                </span>
              </div>
            ))}
          </div>
          {todos && todos.length > 5 && (
            <button
              onClick={() => setShowAllTodos((p) => !p)}
              className="mt-2 text-blue-500 text-sm hover:underline w-full text-center"
            >
              {showAllTodos ? "Show less" : `Show all ${todos.length} todos`}
            </button>
          )}
        </>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-lg border shadow-sm p-4">
      <Tabs items={items} />
    </div>
  );
}
