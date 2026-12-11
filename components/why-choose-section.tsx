import Link from "next/link";
import Image from "next/image";

const features = [
  { title: "Skill Library", image: "/images/homepage/books.gif", description: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation." },
  { title: "Secure Testing", image: "/images/homepage/guard.gif", description: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification." },
  { title: "Flexible Pricing", image: "/images/homepage/dollar.gif", description: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system." },
];

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#06417f] py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute inset-0 opacity-20"><Image src="/images/homepage/why_choose_banner_2.png" alt="" fill className="object-cover" /></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Why Choose <span className="text-[#f6c648]">SkillKwiz</span>?</h2>
        <p className="mx-auto mb-9 mt-3 max-w-3xl text-center text-sm leading-6 text-white/90 sm:text-base">Discover our unique value propositions designed to enhance your recruitment strategy. Experience the difference SkillKwiz can make in your organization.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="group rounded-2xl bg-white p-7 text-center text-[#272727] shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#eaf4ff] p-2">
                <Image src={feature.image} alt="" width={96} height={96} unoptimized className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#00418d]">{feature.title}</h3>
              <p className="text-sm leading-6 text-gray-600">{feature.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <h3 className="text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-6 mt-2 max-w-2xl text-sm leading-6 text-white/90">Take the first step towards transforming your hiring process. Make selections in line with our tried and tested platform.</p>
          <Link href="/services" className="inline-flex rounded-full bg-[#f6c648] px-8 py-3 font-semibold text-[#003b75] transition hover:bg-white">Get Started</Link>
        </div>
      </div>
    </section>
  );
}
