"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Breadcrumb, Button, Card, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { students } from "../page";

export default function StudentDetailPage({ params }) {
  const router = useRouter();
  const { id } = params;

  return (
    <div style={{ padding: "24px" }}>
      
      <Breadcrumb
        style={{ marginBottom: "16px" }}
        items={[
          {
            title: <Link href="/">Home</Link>,
          },
          {
            title: <Link href="/students">Students</Link>,
          },
          {
            title: "Detail",
          },
        ]}
      />

      <Button
        type="default"
        icon={<ArrowLeftOutlined />}
        onClick={() => router.back()}
        style={{ marginBottom: "20px" }}
      >
        Back
      </Button>

      <Card title="Student Detail">
        <Typography.Paragraph>
          <strong>ID:</strong> {id}
        </Typography.Paragraph>
        <Typography.Paragraph>
          Data Siswa dengan ID {id} sedang dalam proses pengembangan.
        </Typography.Paragraph>
      </Card>
    </div>
  );
}
