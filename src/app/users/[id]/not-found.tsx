import Link from "next/link";
import { Result, Button } from "antd";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto mt-8">
      <Result
        status="404"
        title="User Not Found"
        subTitle="The user you're looking for doesn't exist or the ID is invalid."
        extra={
          <Link href="/users">
            <Button type="primary">Back to Users</Button>
          </Link>
        }
      />
    </div>
  );
}
