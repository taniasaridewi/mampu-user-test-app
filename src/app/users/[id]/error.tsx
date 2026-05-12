'use client';
import { Alert, Button } from 'antd';
import { useRouter } from 'next/navigation';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="max-w-3xl mx-auto mt-8 space-y-4">
      <Alert type="error" showIcon
        message="Something went wrong"
        description={error.message || 'Failed to load user data.'} />
      <div className="flex gap-3">
        <Button onClick={reset}>Try Again</Button>
        <Button onClick={() => router.push('/users')}>Back to Users</Button>
      </div>
    </div>
  );
}