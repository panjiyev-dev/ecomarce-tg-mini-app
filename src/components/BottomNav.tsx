"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, Heart, Star } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Bosh sahifa", icon: Home },
    { href: "/catalog", label: "Katalog", icon: Grid3X3 },
    { href: "/brands", label: "Brendlar", icon: Star },
    { href: "/favorites", label: "Sevimlilar", icon: Heart },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-md flex justify-around py-2 z-50 border-t">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center text-sm transition-colors ${
              active ? "text-pink-600" : "text-gray-500"
            }`}
          >
            <Icon className="h-6 w-6 mb-1" />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
