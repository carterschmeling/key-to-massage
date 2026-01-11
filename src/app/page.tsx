'use client';

export default function Home() {
  return (
    <main className="bg-[#f6f7f4] text-[#1f2937]">
      {/* NAV */}
      <nav className="fixed top-0 w-full bg-[#f6f7f4]/90 backdrop-blur-md border-b border-[#d6d9d1] z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-semibold text-lg tracking-wide text-[#2f4f4f]">
            Key to Massage
          </h1>
          <div className="flex items-center gap-8 text-sm">
            <a href="#services" className="hover:text-[#5f8575] transition">Services</a>
            <a href="#about" className="hover:text-[#5f8575] transition">About</a>
            <a
              href="#contact"
              className="bg-[#5f8575] hover:bg-[#4f7365] text-white px-5 py-2 rounded-full font-medium transition"
            >
              Book Now
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-32 px-6 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#b7cfc4]/40 via-transparent to-[#e8ddd1]/40" />
        <div className="relative max-w-3xl mx-auto">
          <p className="uppercase text-xs tracking-[0.3em] text-[#6b8f7f] mb-4">
            Massage Therapy • Lenexa, KS
          </p>
          <h2 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight text-[#1f2937]">
            Relax. Recover.<br />Restore Your Body.
          </h2>
          <p className="text-[#4b5563] text-lg leading-relaxed mb-10">
            Personalized massage therapy focused on pain relief, relaxation,
            and long‑term wellness.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-[#5f8575] hover:bg-[#4f7365] text-white rounded-xl font-medium transition"
            >
              Schedule a Session
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white border border-[#d6d9d1] hover:bg-[#eef1ed] rounded-xl font-medium transition"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6 bg-[#eef1ed]">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl font-semibold mb-6 text-[#1f2937]">
            Massage Services
          </h3>
          <p className="text-[#4b5563] mb-16">
            Sessions tailored to your body’s needs
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              ['Swedish Massage', 'Gentle, relaxing massage to ease stress and tension.'],
              ['Deep Tissue', 'Focused pressure to relieve chronic pain and muscle tightness.'],
              ['Sports & Recovery', 'Ideal for active lifestyles and injury recovery.'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="bg-white p-8 rounded-2xl border border-[#d6d9d1] hover:shadow-lg transition"
              >
                <h4 className="text-xl font-medium mb-3 text-[#2f4f4f]">{title}</h4>
                <p className="text-[#4b5563] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-semibold mb-6 text-[#1f2937]">
            About Key to Massage
          </h3>
          <p className="text-[#4b5563] text-lg leading-relaxed">
            Key to Massage provides professional massage therapy in Lenexa, Kansas.
            Each session is designed to support healing, reduce pain, and promote
            overall relaxation in a calm, welcoming environment.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 bg-[#eef1ed]">
        <div className="max-w-lg mx-auto text-center">
          <h3 className="text-4xl font-semibold mb-6 text-[#1f2937]">
            Book an Appointment
          </h3>
          <p className="text-[#4b5563] mb-10">
            Interested in online booking? Let’s get you scheduled.
          </p>
          <a
            href="#"
            className="inline-block px-10 py-4 bg-[#5f8575] hover:bg-[#4f7365] text-white rounded-xl font-medium transition"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-[#6b7280] border-t border-[#d6d9d1] bg-[#f6f7f4]">
        © 2025 Key to Massage • Lenexa, KS
      </footer>
    </main>
  );
}
