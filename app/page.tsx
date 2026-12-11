"use client";

import Image from "next/image";
import Link from "next/link";
import LetterCarousel from "@/components/letter-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pb-8 pt-6 sm:pt-8">
        <LetterCarousel />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-14">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#f73e5d]">SkillKwiz</p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#00418d] sm:text-4xl">Authenticate Skills, Simplify Hiring</h2>
          <p className="mb-6 max-w-xl leading-7 text-gray-700">SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.</p>
          <Link href="/services" className="inline-flex rounded-full bg-[#f73e5d] px-7 py-3 font-semibold text-white transition hover:bg-[#df2e4d]">Get Started</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Image src="/images/homepage/skills_1.png" alt="Professional working in a technology environment" width={500} height={650} className="h-56 w-full rounded-2xl object-cover shadow-md sm:h-72" />
          <Image src="/images/homepage/skills_4.png" alt="Professional using a laptop at work" width={500} height={650} className="mt-8 h-56 w-full rounded-2xl object-cover shadow-md sm:h-72" />
        </div>
      </section>

      <section className="bg-[#f4f8fd] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 text-center">
            <h2 className="text-3xl font-extrabold text-[#00418d]">See SkillKwiz in Action</h2>
            <p className="mt-2 text-gray-600">A closer look at the SkillKwiz assessment experience.</p>
          </div>
          <video className="aspect-video w-full rounded-2xl bg-black object-cover shadow-xl" controls playsInline preload="metadata" poster="/images/homepage/banner-video-poster.jpg">
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
