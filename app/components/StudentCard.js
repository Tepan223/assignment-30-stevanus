"use client";

import { Card } from "antd";

export default function StudentCard({ name, id }) {
  return (
    <Card
      hoverable
      style={{ width: "100%" }}
      title={name}
    >
      <p><strong>ID:</strong> {id}</p>
    </Card>
  );
}
