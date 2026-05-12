import { Card, Descriptions, Tag } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  HomeOutlined,
  BankOutlined,
} from "@ant-design/icons";
import type { User } from "@/types";

export default function UserDetailCard({ user }: { user: User }) {
  return (
    <Card
      title={
        <div className="flex items-center gap-3 p-3">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
            {user.name[0]}
          </div>
          <div>
            <p className="font-bold text-lg leading-tight">{user.name}</p>
            <Tag color="blue">@{user.username}</Tag>
          </div>
        </div>
      }
      className="shadow-sm"
    >
      <Descriptions column={1} size="small" bordered>
        <Descriptions.Item
          label={
            <>
              <MailOutlined /> Email
            </>
          }
        >
          {user.email}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <>
              <PhoneOutlined /> Phone
            </>
          }
        >
          {user.phone}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <>
              <GlobalOutlined /> Website
            </>
          }
        >
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {user.website}
          </a>
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <>
              <HomeOutlined /> Address
            </>
          }
        >
          {user.address.street}, {user.address.suite}, {user.address.city}{" "}
          {user.address.zipcode}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <>
              <BankOutlined /> Company
            </>
          }
        >
          <span className="font-medium">{user.company.name}</span>
          <span className="text-gray-400 ml-2 italic text-sm">
            "{user.company.catchPhrase}"
          </span>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
