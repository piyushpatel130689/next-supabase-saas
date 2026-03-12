"use client";

export default function Navbar({ title }: { title: string }) {
  return (
    <nav className="border-b border-gray-200 bg-white px-6 py-4">
      <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
    </nav>
  );
}
