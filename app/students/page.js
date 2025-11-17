"use client";

import Link from "next/link";
import { Breadcrumb, List, Typography } from "antd";
import StudentCard from "../components/StudentCard";

const students = [
  { id: 1, name: "Stevanus Gabriel" },
  { id: 2, name: "Michael" },
  { id: 3, name: "Angela" },
];

export default function StudentsPage() {
  return (
    <div style={{ padding: 24 }}>
      
      <Breadcrumb
        style={{ marginBottom: 16 }}
        items={[
          { title: <Link href="/">Home</Link> },
          { title: "Students" },
        ]}
      />

      <Typography.Title level={2}>Students List</Typography.Title>

      <List
        bordered
        dataSource={students}
        renderItem={(student) => (
          <List.Item>
            <Link href={`/students/${student.id}`} style={{ width: "100%" }}>
              <StudentCard name={student.name} id={student.id} />
            </Link>
          </List.Item>
        )}
      />
    </div>
  );
}
