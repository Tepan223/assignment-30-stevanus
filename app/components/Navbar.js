"use client";

import Link from "next/link";
import { Menu } from "antd";

export default function Navbar() {
  return (
    <Menu mode="horizontal" theme="light">
      <Menu.Item key="home">
        <Link href="/">Home</Link>
      </Menu.Item>

      <Menu.Item key="students">
        <Link href="/students">Students</Link>
      </Menu.Item>
    </Menu>
  );
}
