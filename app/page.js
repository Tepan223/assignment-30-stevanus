"use client";

import Link from "next/link";
import { Button, Typography } from "antd";

export default function HomePage() {
  return (
    <div style={{ padding: 24 }}>
      <Typography.Title>Welcome to Student App</Typography.Title>

      <Link href="/students">
        <Button type="primary" size="large">Go to Students</Button>
      </Link>
    </div>
  );
}
