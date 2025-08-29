import React, { useState } from "react";

// ——————————————————————————————————————————
// In-memory storage (replacing IndexedDB for Claude.ai)
// ——————————————————————————————————————————
let leadsStorage = [];

async function addLead(lead) {
  // Check if email already exists
  const existingLead = leadsStorage.find(l => l.email === lead.email);
  if (existingLead) {
    throw new Error("This email is already registered.");
  }
  
  // Add the lead
  leadsStorage.push(lead);
  return true;
}

// ——————————————————————————————————————————
// UI Components
// ——————————————————————————————————————————
function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b dark:border-gray-700 shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-blue-400 shadow-md" />
          <span className="font-bold text-2xl tracking-tight text-gray-800 dark:text-gray-100">
            BrightPath Consulting
          </span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#benefits" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Benefits</a>
            <a href="#testimonials" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Testimonials</a>
            <a href="#lead-form" className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition shadow">
              Get Free Guide
            </a>
          </nav>
          <button
            onClick={toggleDarkMode}
            className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:scale-105 transition"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      <div className="mx-auto max-w-7xl px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 text-xs font-semibold mb-4">
            Free E-book + Webinar Replay
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white">
            Unlock Your <span className="text-indigo-600 dark:text-indigo-400">Growth Strategy</span>
          </h1>
          <p className="mt-6 text-gray-600 dark:text-gray-300 md:text-lg leading-relaxed">
            Learn the proven methods consultants use to scale their businesses and close more deals. Join the free webinar or download the guide today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#lead-form" className="px-6 py-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-lg">
              Get Free Guide
            </a>
            <a href="#benefits" className="px-6 py-3 rounded-full border border-indigo-200 dark:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-gray-800 transition">
              Learn More
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl border dark:border-gray-700 shadow-xl bg-white dark:bg-gray-800 overflow-hidden flex items-center justify-center">
            <img src="https://tinyurl.com/bdmzn4pv" alt="Consulting" className="object-cover w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { title: "Actionable Frameworks", desc: "Practical steps you can apply immediately—no fluff.", icon: "💡" },
    { title: "Proven Templates", desc: "Proposals, emails, and dashboards used by top consultants.", icon: "📑" },
    { title: "Expert Support", desc: "Get access to our consultants' office hours for Q&A.", icon: "🤝" },
  ];
  return (
    <section id="benefits" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-4xl font-extrabold text-center tracking-tight text-gray-900 dark:text-white">Why This Works</h2>
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-center">Strategies and tools built from real client successes.</p>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title} className="rounded-3xl border dark:border-gray-700 p-8 hover:shadow-xl transition bg-white dark:bg-gray-800">
            <div className="text-4xl mb-4">{it.icon}</div>
            <h3 className="font-semibold text-xl text-gray-800 dark:text-gray-100">{it.title}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { name: "Adaobi O.", role: "Founder, Pivot Labs", text: "We added ₦12m in pipeline in 6 weeks. The templates alone paid for the program." },
    { name: "Kunle A.", role: "Operations Consultant", text: "Practical and confidence-boosting. I closed 2 deals using the pricing calculator." },
    { name: "Maya B.", role: "Career Coach", text: "The webinar gave me a repeatable system. Highly recommend." },
  ];
  return (
    <section id="testimonials" className="bg-gradient-to-br from-indigo-50 via-white to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white">What Our Clients Say</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {quotes.map((q) => (
            <div key={q.name} className="rounded-3xl border dark:border-gray-700 p-8 bg-white dark:bg-gray-800 shadow-md">
              <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed">"{q.text}"</blockquote>
              <div className="mt-6 text-sm text-gray-500 dark:text-gray-400 font-medium">{q.name} · {q.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("ebook");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Saving..." });
    try {
      await addLead({ name: name.trim(), email: email.trim().toLowerCase(), interest, createdAt: new Date().toISOString() });
      setStatus({ type: "success", message: "You're in! Check your inbox for next steps." });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", message: err?.message || "Something went wrong. Try again." });
    }
  };

  return (
    <section id="lead-form" className="mx-auto max-w-3xl px-6 py-20">
      <div className="rounded-3xl border dark:border-gray-700 p-10 bg-white dark:bg-gray-800 shadow-xl">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Get Your Free Resources</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Sign up to access the guide, webinar replay, and consultation offers.</p>

        <div className="mt-8 grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full name</label>
              <input 
                type="text" 
                required 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Blessing Ogobor" 
                className="mt-1 w-full rounded-xl border dark:border-gray-600 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email address</label>
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="you@example.com" 
                className="mt-1 w-full rounded-xl border dark:border-gray-600 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">I'm most interested in</label>
            <select 
              value={interest} 
              onChange={(e) => setInterest(e.target.value)} 
              className="mt-1 w-full rounded-xl border dark:border-gray-600 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ebook">Free E-book</option>
              <option value="webinar">Next Webinar</option>
              <option value="package">Consultation Package</option>
            </select>
          </div>

          <button 
            type="submit" 
            onClick={handleSubmit}
            disabled={status.type === "loading"} 
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60 shadow-md transition"
          >
            {status.type === "loading" ? "Saving..." : "Get Access"}
          </button>

          {status.type !== "idle" && (
            <p className={`text-sm mt-2 ${status.type === "success" ? "text-green-600" : status.type === "error" ? "text-red-600" : "text-gray-600"}`}>
              {status.message}
            </p>
          )}

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">By submitting, you agree to receive updates. Data is stored in memory for this session.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 dark:bg-black dark:text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p>© {new Date().getFullYear()} BrightPath Consulting. All rights reserved.</p>
        <div className="flex items-center gap-6 text-sm">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#lead-form" className="px-4 py-2 rounded-full border border-gray-600 hover:bg-gray-800 transition">Get the Guide</a>
        </div>
      </div>
    </footer>
  );
}

// ——————————————————————————————————————————
// Page Component with Dark Mode
// ——————————————————————————————————————————
export default function ConsultantLandingPage() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <Hero />
        <Benefits />
        <Testimonials />
        <LeadForm />
        <Footer />
      </div>
    </div>
  );
}