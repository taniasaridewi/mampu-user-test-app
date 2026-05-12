import { Table, Tag, Typography } from "antd";
import Link from "next/link";
import type { UserWithActivity } from "@/types";

interface Props {
  users: UserWithActivity[];
  searchParams: string;
}

export default function UserTable({ users, searchParams }: Props) {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (name: string, row: UserWithActivity) => (
        <Link
          href={`/users/${row.id}?from=${encodeURIComponent(searchParams)}`}
          className="text-blue-600 hover:underline font-medium"
        >
          {name}
        </Link>
      ),
    },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Website",
      dataIndex: "website",
      key: "website",
      render: (w: string) => (
        <Typography.Link href={`https://${w}`} target="_blank">
          {w}
        </Typography.Link>
      ),
    },
    {
      title: "Posts",
      key: "posts",
      render: (_: unknown, r: UserWithActivity) => (
        <Tag color="blue">{r.activity.totalPosts}</Tag>
      ),
      sorter: false,
    },
    {
      title: "Done Todos",
      key: "done",
      render: (_: unknown, r: UserWithActivity) => (
        <Tag color="green">{r.activity.completedTodos}</Tag>
      ),
    },
    {
      title: "Pending Todos",
      key: "pending",
      render: (_: unknown, r: UserWithActivity) => (
        <Tag color={r.activity.pendingTodos > 10 ? "red" : "orange"}>
          {r.activity.pendingTodos}
        </Tag>
      ),
    },
  ];

  return (
    <Table
      dataSource={users}
      columns={columns}
      rowKey="id"
      pagination={{ pageSize: 5, showSizeChanger: false }}
      className="bg-white rounded-lg shadow-sm"
      aria-label="Users table"
      locale={{
        emptyText: "No matching data found"
      }}
    />
  );
}
