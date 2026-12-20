"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

import Image2 from "@/public/Image6.png";
import Image3 from "@/public/Image3.png";

const slides = [
  { src: Image2, alt: "Frete grátis para todo o Brasil" },
  { src: Image3, alt: "Compre mais e economize no frete" },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // reinicia o timer a cada troca, assim o clique do usuário não é atropelado
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [current]);

  function nextSlide() {
    setCurrent((prev) => (prev + 1) % slides.length);
  }

  function prevSlide() {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Promoções"
      className="group relative w-full overflow-hidden bg-[#ffde59] aspect-[2/1] sm:aspect-[3/1] max-h-[560px]"
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative h-full min-w-full"
            aria-hidden={index !== current}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-contain object-center sm:object-cover"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition hover:bg-black group-hover:opacity-100 focus-visible:opacity-100 md:flex"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Próximo slide"
        className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition hover:bg-black group-hover:opacity-100 focus-visible:opacity-100 md:flex"
      >
        <FontAwesomeIcon icon={faChevronRight} className="h-4 w-4" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur-sm">
        {slides.map((slide, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Ir para o slide ${index + 1}`}
            aria-current={index === current}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
