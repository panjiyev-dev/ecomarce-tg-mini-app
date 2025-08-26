// components/BackButton.tsx
"use client";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="mb-4 px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
    >
      &larr; Orqaga
    </button>
  );
}
