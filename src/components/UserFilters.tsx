"use client";
import { Input, Select, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import type { SortField, SortOrder, FilterType } from "@/types";

interface Props {
  search: string;
  sort: SortField;
  order: SortOrder;
  filter: FilterType;
  onSearch: (v: string) => void;
  onSort: (v: string) => void;
  onOrder: (v: string) => void;
  onFilter: (v: string) => void;
}

export default function UserFilters({
  search,
  sort,
  order,
  filter,
  onSearch,
  onSort,
  onOrder,
  onFilter,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3 bg-white p-4 rounded-lg border">
      <Input
        allowClear
        prefix={<SearchOutlined />}
        placeholder="Search by name or email…"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full sm:w-64"
      />
      <Space wrap>
        <Select value={sort} onChange={onSort} style={{ width: 160 }}>
          <Select.Option value="name">Sort: Name</Select.Option>
          <Select.Option value="pendingTodos">
            Sort: Pending Todos
          </Select.Option>
          <Select.Option value="totalPosts">Sort: Total Posts</Select.Option>
        </Select>
        <Select value={order} onChange={onOrder} style={{ width: 110 }}>
          <Select.Option value="asc">↑ Asc</Select.Option>
          <Select.Option value="desc">↓ Desc</Select.Option>
        </Select>
        <Select value={filter} onChange={onFilter} style={{ width: 200 }}>
          <Select.Option value="all">All Users</Select.Option>
          <Select.Option value="hasPending">Has Pending Todos</Select.Option>
          <Select.Option value="noCompleted">No Completed Todos</Select.Option>
        </Select>
      </Space>
    </div>
  );
}
