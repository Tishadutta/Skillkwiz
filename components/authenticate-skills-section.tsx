import Image from "next/image";

const photos = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working in a technology environment" },
  { src: "/images/homepage/skills_4.png", alt: "Professional working at a laptop" },
  { src: "/images/homepage/skills_5.png", alt: "Professional focused on a digital task" },
  { src: "/images/homepage/skills_6.png", alt: "Professional in a secure assessment environment" },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {photos.map((photo, index) => (
            <div key={photo.src} className={`overflow-hidden rounded-2xl shadow-md transition duration-500 hover:-translate-y-1 hover:shadow-xl ${index % 2 === 1 ? "mt-6" : ""}`}>
              <Image src={photo.src} alt={photo.alt} width={500} height={650} className="h-52 w-full object-cover sm:h-64" />
            </div>
          ))}
        </div>
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#f73e5d]">Trusted Skill Assessment</p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#00418d] sm:text-4xl">Authenticate Skills, Simplify Hiring</h2>
          <p className="leading-7 text-gray-700">SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.</p>
        </div>
      </div>
    </section>
  );
}
