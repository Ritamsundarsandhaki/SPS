import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Packers and Movers in Nagpur | Charges, Rates & Reviews | Pack & Shift",
  description: "Top-rated Packers and Movers in Nagpur since 1984. Check price chart, local house shifting charges, car/bike transport, and parcel services across 50+ Nagpur localities.",
  keywords: [
    "Packers Movers in Nagpur",
    "Best Packers and Movers Nagpur",
    "House shifting charges Nagpur",
    "Packers and Movers Nagpur rates",
    "Goods Transport Nagpur",
    "Parcel Services Nagpur",
    "Packers Movers Dharampeth",
    "Packers Movers Manish Nagar",
    "Office relocation Nagpur",
  ],
};

const nagpurLocalities = [
  "Nagpur", "Mahal", "Sitabuldi", "Ganesh Peth colony", "Dhantoli", "Trimurti Nagar", 
  "Itwari", "Mominpura", "Dharampeth", "Ramdaspeth", "Bajaj Nagar", "Rajendra Nagar", 
  "Lakadganj", "Shraddhanand Peth", "Sadar", "Civil Lines", "Chinchbhuvan", "Gandhibagh", 
  "Nandanvan", "Kalamna", "Wardhaman Nagar", "Seminary Hills", "Police Line Takli", 
  "Gandhinagar", "Manish Nagar", "Bezanbagh", "Mankapur", "Pachpaoli", "Vayusena Nagar", 
  "Ravi Nagar", "Byramji Town", "Chaoni", "Mangalwari", "Gaddi Godam", "Gitti Khadan", 
  "Pratap Nagar", "Bhandewadi", "Rahate Colony", "New Pawan Shakti Nagar", "Ajni", 
  "Pardi", "Indora", "Maskasath", "Jaitala", "Jaripatka", "Kapil Nagar", "Ashok Nagar", 
  "Gokulpeth", "Giripeth", "Jafar Nagar", "Friends Colony", "Baba Farid Nagar"
];

const faqs = [
  {
    q: "How much do Packers and Movers in Nagpur charge for local house shifting?",
    a: "Local house shifting charges in Nagpur usually start from ₹3,000 for 1 BHK, ₹5,500 for 2 BHK, and ₹8,500+ for 3 BHK homes, depending on distance and total goods."
  },
  {
    q: "How far in advance should I book Packers and Movers in Nagpur?",
    a: "We recommend booking at least 2 to 4 days prior to your shifting date to ensure preferred time slots and smooth packing arrangements."
  },
  {
    q: "Do you offer vehicle (Car/Bike) transport from Nagpur to other cities?",
    a: "Yes, we operate specialized enclosed vehicle carriers for safe car and bike transport from Nagpur to anywhere in India with door-to-door pickup."
  },
  {
    q: "Are my goods insured during relocation?",
    a: "Yes, we provide full transit insurance coverage options to protect your household and commercial items against any unforeseen damage during transit."
  }
];

export default function Home() {
  // Enhanced Schema Markup with MovingCompany + FAQ Schema
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MovingCompany",
        "name": "Packers and Movers Nagpur",
        "description": "Leading packers and movers company in Nagpur providing trusted household shifting, office relocation, parcel, and goods transport services since 1984.",
        "url": "https://packnshift.co.in/",
        "telephone": "+91-9876543210",
        "priceRange": "₹3000 - ₹25000",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Nagpur",
          "addressRegion": "Maharashtra",
          "addressCountry": "IN"
        },
        "areaServed": nagpurLocalities,
        "foundingDate": "1984"
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Top Announcement Bar */}
      <div className="bg-amber-500 py-2 px-4 text-center text-xs sm:text-sm font-semibold text-slate-900">
        Trusted Relocation Partner Since 1984 • 42+ Years of Excellence in Nagpur &amp; Pan India
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-blue-900 tracking-tight">PACK&amp;SHIFT</span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-bold uppercase">Nagpur</span>
          </div>
          <nav className="hidden md:flex gap-6 font-medium text-slate-700 text-sm">
            <a href="#services" className="hover:text-blue-700 transition">Services</a>
            <a href="#pricing" className="hover:text-blue-700 transition">Rates</a>
            <a href="#process" className="hover:text-blue-700 transition">Process</a>
            <a href="#areas" className="hover:text-blue-700 transition">Areas Covered</a>
            <a href="#faq" className="hover:text-blue-700 transition">FAQ</a>
          </nav>
          <a
            href="tel:+919876543210"
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition shadow-md flex items-center gap-2"
          >
            <span>Call Now</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white py-16 lg:py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-block bg-blue-800/80 text-amber-300 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border border-blue-700">
              Ranked #1 Best Packers &amp; Movers in Nagpur
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Hassle-Free Home &amp; Office Shifting in <span className="text-amber-400">Nagpur</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              With 42 years of proven reliability since 1984, we provide 100% damage-free packing, transport, parcel, and goods relocation services across all areas of Nagpur.
            </p>
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-blue-800/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400">42+</div>
                <div className="text-xs text-slate-300">Years Legacy</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400">50,000+</div>
                <div className="text-xs text-slate-300">Happy Moves</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400">100%</div>
                <div className="text-xs text-slate-300">Safe Delivery</div>
              </div>
            </div>
          </div>

          {/* Quick Booking Form */}
          <div className="lg:col-span-5 bg-white text-slate-900 p-6 sm:p-8 rounded-2xl shadow-2xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Get an Instant Free Quote</h2>
            <p className="text-xs text-slate-500 mb-6">Affordable rates • Zero hidden charges</p>
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                <input type="text" placeholder="John Doe" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                <input type="tel" placeholder="+91 9876543210" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Moving From</label>
                  <input type="text" placeholder="e.g. Dharampeth" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Moving To</label>
                  <input type="text" placeholder="e.g. Manish Nagar" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none" required />
                </div>
              </div>
              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg shadow-lg text-sm transition transform active:scale-95">
                Calculate Moving Cost
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* NEW SEO SECTION 1: Local Shifting Price Table */}
      <section id="pricing" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">Transparent Rates</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-3">Estimated Packers and Movers Charges in Nagpur</h2>
          <p className="text-slate-600 text-sm">Clear, upfront rates with no surprise charges. Rates depend on volume of items and packing material quality.</p>
        </div>

        <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-200">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-900 font-bold">
              <tr>
                <th className="p-4">Shifting Type</th>
                <th className="p-4">Packing Charges</th>
                <th className="p-4">Labor Charges</th>
                <th className="p-4">Estimated Total Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-4 font-semibold">1 BHK House Shifting</td>
                <td className="p-4">₹1,500 - ₹2,500</td>
                <td className="p-4">₹1,500 - ₹2,000</td>
                <td className="p-4 font-bold text-blue-800">₹3,000 - ₹5,000</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">2 BHK House Shifting</td>
                <td className="p-4">₹2,500 - ₹4,000</td>
                <td className="p-4">₹2,500 - ₹3,500</td>
                <td className="p-4 font-bold text-blue-800">₹5,500 - ₹8,500</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">3 BHK House Shifting</td>
                <td className="p-4">₹4,000 - ₹6,500</td>
                <td className="p-4">₹3,500 - ₹5,000</td>
                <td className="p-4 font-bold text-blue-800">₹8,500 - ₹14,000</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">Bike Transport (Nagpur Local / Domestic)</td>
                <td className="p-4">₹800 - ₹1,200</td>
                <td className="p-4">₹500 - ₹800</td>
                <td className="p-4 font-bold text-blue-800">₹1,800 - ₹3,500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-slate-100 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Complete Relocation &amp; Logistics Services in Nagpur</h2>
            <p className="text-slate-600 text-sm sm:text-base">Customized, reliable, and insured packing and transport solutions tailored to your moving needs.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Household Shifting", desc: "Multi-layer bubble wrapping, safe loading, and unpacking for seamless home moves." },
              { title: "Office Relocation", desc: "Fast and organized commercial moving with minimal downtime for your business." },
              { title: "Goods & Parcel Transport", desc: "Reliable parcel delivery and heavy goods transport across Nagpur & nationwide." },
              { title: "Car & Bike Carrier", desc: "Enclosed, scratch-free vehicular transport with real-time tracking support." }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center font-bold text-lg mb-4">0{idx+1}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{service.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SEO SECTION 2: 4-Step Process Section */}
      <section id="process" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">Our Simple 4-Step Moving Process</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "Step 01", title: "Request Quote", desc: "Submit your shifting requirements online or call us directly." },
            { step: "Step 02", title: "Free Survey", desc: "Our team assesses your goods volume and provides an exact price." },
            { step: "Step 03", title: "Safe Packing", desc: "On moving day, our professionals pack everything securely." },
            { step: "Step 04", title: "On-Time Delivery", desc: "Safe transport and hassle-free unloading at your destination." },
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 text-center space-y-3">
              <span className="text-xs font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{item.step}</span>
              <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
              <p className="text-xs text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Local SEO Keywords Matrix / Localities Covered Section */}
      <section id="areas" className="py-16 bg-slate-100 border-t border-b border-slate-200 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">Packers Movers Services in All Nagpur Localities</h2>
            <p className="text-slate-600 text-xs sm:text-sm">We provide instant booking and quick doorstep service across every major colony and area in Nagpur.</p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {nagpurLocalities.map((area, index) => (
              <span
                key={index}
                className="bg-white text-slate-700 hover:text-blue-700 hover:border-blue-400 border border-slate-300 text-xs font-medium px-3 py-1.5 rounded-full transition shadow-2xs"
              >
                Packers Movers in {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SEO SECTION 3: Customer Reviews / Testimonials */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">What Our Nagpur Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Rajesh Sharma",
              location: "Shifted Dharampeth to Manish Nagar",
              text: "Extremely professional team. They handled my 3 BHK household items with complete care. All furniture reached scratch-free!"
            },
            {
              name: "Pooja Deshmukh",
              location: "Shifted within Civil Lines",
              text: "The best Packers and Movers in Nagpur! Affordable pricing, polite staff, and completed the entire shifting within 5 hours."
            },
            {
              name: "Amit Kulkarni",
              location: "Bike Transport: Nagpur to Pune",
              text: "Used their vehicle parcel service to send my Royal Enfield to Pune. Perfectly packed and delivered on time without a scratch."
            }
          ].map((review, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <div className="text-amber-400 font-bold">★★★★★</div>
              <p className="text-xs text-slate-600 italic">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-sm text-slate-900">{review.name}</h4>
                <p className="text-[11px] text-slate-500">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW SEO SECTION 4: FAQ Accordion Section */}
      <section id="faq" className="py-20 px-4 bg-slate-100 border-t border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">Got Questions?</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-white p-5 rounded-xl border border-slate-200 group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
                  <span>{faq.q}</span>
                  <span className="ml-2 text-blue-700 font-bold transition group-open:rotate-180">↓</span>
                </summary>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">Serving Since 1984</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-6">Nagpur's Most Trusted Name in Packing &amp; Shifting</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              With a legacy spanning over <strong>42 years</strong>, Packers and Movers in Nagpur has transformed the local and intercity relocation industry. From small parcel transfers to complete industrial and residential shifting, our trained workforce ensures complete safety.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Our commitment to using premium packing materials, dedicated closed-container trucks, and transparent pricing makes us the premier choice across all major Nagpur localities.
            </p>
            <ul className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-800">
              <li className="flex items-center gap-2">✓ Verified Professional Staff</li>
              <li className="flex items-center gap-2">✓ High-Quality Packing Materials</li>
              <li className="flex items-center gap-2">✓ Door-to-Door Delivery</li>
              <li className="flex items-center gap-2">✓ Full Transit Insurance Available</li>
            </ul>
          </div>
          <div className="bg-blue-900 text-white p-8 rounded-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl font-bold text-amber-400">Why Choose Us for Nagpur Moving?</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Whether you are moving within Dharampeth, shifting to a new flat in Manish Nagar, or transferring goods out of Kalamna, our local fleet is available 24/7.
              </p>
              <a href="tel:+919876543210" className="inline-block bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-lg text-sm transition">
                Get Instant Quote Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-8 text-xs">
          <div>
            <div className="text-xl font-black text-white mb-3">PACK&amp;SHIFT NAGPUR</div>
            <p className="leading-relaxed">
              Leading the relocation industry in Nagpur since 1984. Providing trusted packing, moving, goods transport, and parcel services across all 50+ Nagpur localities.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Quick Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white">Our Services</a></li>
              <li><a href="#pricing" className="hover:text-white">Price List</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#areas" className="hover:text-white">Nagpur Areas Covered</a></li>
              <li><a href="https://packnshift.co.in/" className="hover:text-white">Official Website</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Contact Information</h4>
            <p className="mb-2">📍 Main Office: Sitabuldi / Civil Lines, Nagpur, Maharashtra</p>
            <p className="mb-2">📞 Phone: +91 9876543210</p>
            <p>🌐 Website: https://packnshift.co.in/</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Packers &amp; Movers Nagpur. All rights reserved.
        </div>
      </footer>
    </div>
  );
}