// ...existing code...
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e9e9e9] font-sans text-[#111] relative overflow-x-hidden">
      {/* subtle top border like the design */}
      <div className="absolute left-0 right-0 top-0 h-[6px] bg-[#222] opacity-5" />

  {/* HERO */}
  <header className="relative">
  <div className="max-w-6xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#ffb400] shadow-md" />
            
            </div>

            <h1 className="text-[96px] leading-[0.85] font-extrabold tracking-tight text-[#222]">
              <span className="inline-block mr-6">PORT</span>
              <span className="block ml-20">FOLIO<span className="text-[#ffb400]">.</span></span>
            </h1>

            

            <div className="mt-8 text-zinc-500 text-sm flex items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center text-xs">01</div>
                <div className="font-medium">Athul Vishnu</div>
              </div>
              <div className="text-xs text-zinc-400">UI UX Designer · Digital Marketing</div>
            </div>
          </div>

          <div className="md:col-span-5 relative flex md:justify-end justify-center">
            <div className="relative md:w-[340px] md:h-[340px] w-full h-auto rounded-xl overflow-visible">
              {/* big circular outline */}
              <div className="absolute -left-24 -top-16 w-[420px] h-[420px] rounded-full border-4 border-zinc-300/30" />

              {/* image placed directly (no extra wrapper div) */}
              <img src="/images/img1.png" alt="profile" className="md:absolute md:right-6 md:top-14 md:w-[400px] md:h-[360px] w-full h-auto object-cover rounded-[36px] " />
            </div>
          </div>
        </div>

        {/* small yellow dot */}
        <div className="absolute left-6 top-6 w-3 h-3 rounded-full bg-[#ffb400]" />

        {/* right vertical rotated text */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center pr-2">
          <div className="rotate-90 origin-right text-zinc-500 text-xs tracking-[6px]"></div>
        </div>
      </header>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-8 py-12 relative">
        {/* background watermark numbers */}
        <div className="absolute left-0 top-6 text-[220px] font-extrabold text-zinc-200 opacity-20 select-none pointer-events-none">01</div>

        <div className="bg-white rounded-xl shadow-sm p-8 grid grid-cols-12 gap-8 items-start relative z-10">
          <div className="col-span-4">
            <div className="bg-[#ffb400] rounded-lg p-4 inline-block shadow-md">
              <img src="/images/img2.png" alt="small" className="rounded-md object-cover w-[240px] h-[240px]" />
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold">Let's Work Together :</h3>
              <div className="mt-3 flex gap-4 items-start">
                <div className="w-24">
                  <img src="/icons/qr.svg" alt="qr" className="w-20 h-20 bg-white p-1 rounded-md shadow-inner" />
                </div>
                <ul className="text-sm text-zinc-700 mt-0 space-y-1">
                  <li>Athulvishnu4601@gmail.com</li>
                  <li>+91 6238727259</li>
                  <li></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-extrabold">"" HELLO.</h2>
              <div className="text-sm text-zinc-500">About</div>
            </div>

            <p className="mt-4 text-zinc-700">I’m Athul Vishnu K V, a self-taught UI/UX Designer from Kerala with hands-on experience across UI/UX design, digital marketing, SEO, content creation, and cross-functional collaboration.

I design clear, intuitive, and scalable digital experiences that balance user needs, business goals, and technical feasibility. My work goes beyond visuals — I focus on problem-solving, usability, and growth-driven design decisions.

From research and wireframes to high-fidelity UI and developer handoff, I enjoy owning the entire design lifecycle and turning ideas into impactful digital products.
</p>

            <div className="mt-6 grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold">Education</h4>
                <div className="text-sm text-zinc-600 mt-2 space-y-3">
                  <div>
                    <div className="font-medium">AMTTI, Varkala, Kerala</div>
                    <div className="text-xs text-zinc-600">Teacher Training Course | 2019 – 2021</div>
                  </div>

                  <div>
                    <div className="font-medium">College of Engineering Trikaripur, Kasaragod</div>
                    <div className="text-xs text-zinc-600">Bachelor of Technology in Information Technology | 2017 – 2019</div>
                  </div>

                  <div>
                    <div className="font-medium">G.H.S.S. Vellur, Kerala</div>
                    <div className="text-xs text-zinc-600">Higher Secondary | 2015 – 2017</div>
                  </div>

                  <div>
                    <div className="font-medium">G.H.S.S. Vellur, Kerala</div>
                    <div className="text-xs text-zinc-600">Secondary School Leaving Certificate | 2015</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold">Software Skill</h4>
                <div className="flex gap-2 mt-2">
                  {['figma','illustrator','photoshop','ai','canva','vn','cursor'].map((icon) => (
                    <div key={icon} className="w-9 h-9 bg-white rounded-md flex items-center justify-center shadow-sm">
                      <img src={`/icons/${icon}.svg`} alt={icon} className="w-5 h-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold">Working Experience</h4>
              <ul className="text-sm text-zinc-700 mt-3 space-y-2">
                <li>ZioVy- UI UX Designer & Digital Marketing (2025 - Present)</li>
                <li>UI UX Designer — Freelance (2024- 2025)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TABLE OF CONTENT */}
      <section className="max-w-6xl mx-auto px-8 py-12 relative">
        <div className="absolute left-0 top-0 text-[220px] font-extrabold text-zinc-200 opacity-16 select-none pointer-events-none">02</div>

        <div className="text-center mb-8 relative z-10">
          <h3 className="text-4xl font-extrabold">TABLE <span className="bg-[#ffb400] px-2 rounded-sm text-black">OF</span> CONTENT</h3>
        </div>

        <div className="grid grid-cols-4 gap-6 relative z-10">
          {[
            { title: "Graphic Design", icon: "/icons/graphic.svg" },
            { title: "Photographer", icon: "/icons/camera.svg" },
            { title: "Videographer", icon: "/icons/video.svg" },
            { title: "Video & Photo Editor", icon: "/icons/edit.svg" },
          ].map((item) => (
            <div key={item.title} className="bg-[#ffb400] rounded-3xl p-6 flex flex-col items-center gap-4 shadow-md">
              <div className="w-28 h-20 bg-white/95 rounded-lg flex items-center justify-center shadow-inner">
                <img src={item.icon} alt={item.title} width={48} height={48} />
              </div>
              <div className="text-sm font-semibold">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-8 py-12 relative">
        <div className="absolute left-0 top-0 text-[220px] font-extrabold text-zinc-200 opacity-12 select-none pointer-events-none">03</div>

        <div className="text-center mb-8 relative z-10">
          <h3 className="text-4xl font-extrabold">PROJECTS</h3>
          <p className="text-zinc-500 mt-2">Selected works — click to preview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {[
            { title: 'Inlined Outfits — E-commerce Platform (UI/UX Design)', img: '/projects/placeholder.svg' },
            { title: 'English Learning App — Mobile App UI', img: '/projects/placeholder.svg' },
            { title: 'Learn Buddy — Landing Page Design', img: '/projects/placeholder.svg' },
            { title: 'EdSpir AI — Product Landing Page', img: '/projects/placeholder.svg' },
            { title: 'EdSpir Grow — Consultancy Website', img: '/projects/placeholder.svg' },
            { title: 'Ziovy — AI-Based Loyalty Platform', img: '/projects/placeholder.svg' },
            { title: 'Ziovy Studio — AI Prompt Generation Tool', img: '/projects/placeholder.svg' },
            { title: 'Ziovy Loyalty Widget — Shopify Application', img: '/projects/placeholder.svg' },
            { title: 'German Learning App — Mobile App & Landing Page UI', img: '/projects/placeholder.svg' },
            { title: 'ChainArch — Smart Contract Automation Platform', img: '/projects/placeholder.svg' },
          ].map((p) => (
            <article key={p.title} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <a href="#" className="block">
                <div className="w-full h-48 bg-zinc-100 overflow-hidden flex items-center justify-center">
                  <img src={p.img} alt={p.title} className="object-cover w-full h-full" />
                </div>

                <div className="p-4">
                  <h4 className="text-sm font-semibold text-zinc-800 group-hover:text-[#ffb400]">{p.title}</h4>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* global styles are in app/globals.css; avoid styled-jsx in Server Components */}
    </div>
  );
}