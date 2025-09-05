"use client"; 
import { useState, useEffect } from "react";

const imagens = [
  "madalin.jpg",
  "/imagens/jogo2.jpg",
  "/imagens/jogo3.jpg",
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <img
        src={imagens[index]}
        alt={`Slide ${index + 1}`}
        className="rounded-lg shadow-lg transition-all duration-500 w-[800px] h-[300px] object-cover"
      />
    </div>
  );
}
