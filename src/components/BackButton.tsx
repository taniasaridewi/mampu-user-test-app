"use client";
import Link from "next/link";
import { Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

export default function BackButton({ href }: { href: string }) {
  return (
    <Link href={href}>
      <Button icon={<ArrowLeftOutlined />}>Back to list</Button>
    </Link>
  );
}
