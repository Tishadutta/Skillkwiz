"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface CarouselSlide {
  title: string;
  description: string;
  backgroundImage: string;
  eyebrow: string;
}

const slides: CarouselSlide[] = [
  { eyebrow: "SKILL ASSESSMENT", title: "Skill Assessment", description: "Evaluate your knowledge with our comprehensive skill tests.", backgroundImage: "/images/homepage/Carousel/Drivers License.jpg" },
  { eyebrow: "QUIZ EXCELLENCE", title: "Quiz Excellence", description: "Interactive quizzes designed by industry experts.", backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg" },
  { eyebrow: "LEARNING JOURNEY", title: "Learning Journey", description: "Continuous improvement through personalized feedback.", backgroundImage: "/images/homepage/Carousel/Secure Center.jpg" },
  { eyebrow: "HIRING SIMPLIFIED", title: "Hiring Simplified", description: "Connect verified skills with the right opportunities.", backgroundImage: "/images/homepage/Carousel/Skill Library.jpg" },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => setCurrentSlide((index) => (index + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goTo = (direction: number) => setCurrentSlide((index) => (index + direction + slides.length) % slides.length);

  return (
    <section aria-label="SkillKwiz highlights" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative isolate min-h-[360px] overflow-hidden rounded-2xl bg-[#082b58] shadow-xl sm:min-h-[430px] lg:min-h-[470px]" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false); }}>
        {slides.map((slide, index) => (
          <div key={slide.title} aria-hidden={index !== currentSlide} className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? "z-10 opacity-100" : "z-0 opacity-0"}`}>
            <Image src={slide.backgroundImage} alt={`${slide.title} banner`} fill priority={index === 0} sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041b3d]/90 via-[#062b55]/65 to-[#062b55]/15" />
          </div>
        ))}
        <div className="relative z-20 flex min-h-[360px] items-center px-8 py-14 sm:min-h-[430px] sm:px-14 lg:min-h-[470px] lg:px-20">
          <div className="max-w-2xl text-white" key={currentSlide}>
            <p className="mb-4 text-xs font-bold tracking-[0.24em] text-[#f6c648] sm:text-sm">{slides[currentSlide].eyebrow}</p>
            <h1 className="mb-5 max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{slides[currentSlide].title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">{slides[currentSlide].description}</p>
            <a href="/services" className="mt-8 inline-flex rounded-full bg-[#f73e5d] px-8 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#df2e4d]">Get Started</a>
          </div>
        </div>
        <button type="button" onClick={() => goTo(-1)} aria-label="Previous banner" className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#00418d] shadow-lg transition hover:bg-white sm:left-5"><ChevronLeft className="h-6 w-6" /></button>
        <button type="button" onClick={() => goTo(1)} aria-label="Next banner" className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#00418d] shadow-lg transition hover:bg-white sm:right-5"><ChevronRight className="h-6 w-6" /></button>
        <div className="absolute bottom-5 left-0 right-0 z-30 flex items-center justify-center gap-3">
          {slides.map((slide, index) => <button key={slide.title} type="button" onClick={() => setCurrentSlide(index)} aria-label={`Show banner ${index + 1}`} aria-current={index === currentSlide} className={`h-2.5 rounded-full transition-all ${index === currentSlide ? "w-9 bg-[#f6c648]" : "w-2.5 bg-white/75 hover:bg-white"}`} />)}
          <button type="button" onClick={() => setIsPaused((paused) => !paused)} aria-label={isPaused ? "Play banner rotation" : "Pause banner rotation"} className="ml-2 rounded-full bg-white/20 p-2 text-white hover:bg-white/30">{isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
        </div>
      </div>
    </section>
  );
}
