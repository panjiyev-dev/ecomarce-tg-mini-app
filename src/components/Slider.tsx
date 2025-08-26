"use client";

import { useEffect, useState } from "react";
import products from "@/data/products.json";
import Link from "next/link";

export default function Slider() {
  const [slides, setSlides] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // random 3 ta product tanlaymiz
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setSlides(shuffled.slice(0, 3));
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides]);

  if (slides.length === 0) return null;

  return (
    <div className="relative w-full h-40 overflow-hidden rounded-xl shadow-md">
      {slides.map((item, index) => (
        <Link
          href={`/products/${item.id}`}
          key={item.id}
          className={`absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-white transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-black/50 px-3 py-1 rounded-md text-sm font-semibold">
            {item.name}
          </div>
        </Link>
      ))}

      {/* indikator nuqtalar */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
