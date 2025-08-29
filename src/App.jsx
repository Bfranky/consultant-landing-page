import React, { useEffect, useState } from "react";

// ——————————————————————————————————————————
// IndexedDB helpers (vanilla, no extra deps)
// ——————————————————————————————————————————
const DB_NAME = "consultantLanding";
const DB_VERSION = 1;
const STORE = "leads";

function openDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB not supported in this browser."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "email" });
        store.createIndex("by_name", "name", { unique: false });
        store.createIndex("by_interest", "interest", { unique: false });
        store.createIndex("by_createdAt", "createdAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function addLead(lead) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);

    const getReq = store.get(lead.email);
    getReq.onsuccess = () => {
      if (getReq.result) {
        reject(new Error("This email is already registered."));
      } else {
        const addReq = store.add(lead);
        addReq.onsuccess = () => resolve(true);
        addReq.onerror = () => reject(addReq.error);
      }
    };
    getReq.onerror = () => reject(getReq.error);
    tx.oncomplete = () => db.close();
  });
}

async function getAllLeads() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

// ——————————————————————————————————————————
// UI Components
// ——————————————————————————————————————————
function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-400" />
          <span className="font-semibold text-xl">BrightPath Consulting</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#benefits" className="hover:text-indigo-600">Benefits</a>
          <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
          <a href="#lead-form" className="px-4 py-2 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition">Get the Free E‑book</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold mb-4">
            Free guide inside · Limited time
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Grow your <span className="text-indigo-600">business</span> with a clear strategy.
          </h1>
          <p className="mt-4 text-gray-600 md:text-lg">
            Join our next webinar or grab the 30‑page e‑book to learn the exact framework our clients use to increase revenue in 90 days.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#lead-form" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition">
              Get the Free E‑book
            </a>
            <a href="#benefits" className="px-5 py-3 rounded-2xl border hover:bg-gray-50 transition">
              See what you’ll learn
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
            <div className="flex -space-x-2">
              <span className="size-8 rounded-full bg-gray-200 border" />
              <span className="size-8 rounded-full bg-gray-300 border" />
              <span className="size-8 rounded-full bg-gray-400 border" />
            </div>
            <span>3k+ entrepreneurs subscribed</span>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl border shadow-xl bg-white overflow-hidden">
            <div className="h-full w-full grid place-items-center">
              <div className="text-center">
                <div className="mx-auto size-20 rounded-2xl bg-indigo-100 grid place-items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 24 24" fill="currentColor"><path d="M19 2H8a2 2 0 0 0-2 2v3H5a2 2 0 0 0-2 2v9h2v2h2v-2h10v2h2v-2h2V7a5 5 0 0 0-5-5Zm3 14H5V9h17v7ZM7 5a1 1 0 0 1 1-1h11a3 3 0 0 1 3 3H7V5Z"/></svg>
                </div>
                <p className="mt-4 font-medium">“90‑Day Revenue Sprint”</p>
                <p className="text-sm text-gray-500">Free e‑book & live webinar replay</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 rotate-[-6deg] rounded-2xl border bg-white shadow p-4">
            <p className="text-sm font-semibold">What you’ll get</p>
            <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
              <li>Step‑by‑step growth plan</li>
              <li>Pricing calculator</li>
              <li>Email scripts that convert</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { title: "Actionable Frameworks", desc: "Clear steps you can apply immediately—no fluff.", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="currentColor"><path d="M10 2h4v2h-4zM4 14h16v2H4zm0 4h16v2H4zM4 10h16v2H4z"/></svg>
    ) },
    { title: "Proven Templates", desc: "Proposals, emails, and dashboards used by top consultants.", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6zM14 2v6h6"/></svg>
    ) },
    { title: "Office‑Hours Access", desc: "Optional Q&A to unblock you fast.", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="size-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3z"/><path d="M11 10h2v6h-2zm0 8h2v2h-2z"/></svg>
    ) },
  ];
  return (
    <section id="benefits" className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why this offer works</h2>
      <p className="mt-2 text-gray-600">Built from real client engagements and outcomes.</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it) => (
          <div key={it.title} className="rounded-3xl border p-6 hover:shadow-lg transition">
            <div className="size-10 rounded-xl bg-indigo-100 grid place-items-center">{it.icon}</div>
            <h3 className="mt-4 font-semibold text-lg">{it.title}</h3>
            <p className="mt-1 text-gray-600 text-sm">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { name: "Adaobi O.", role: "Founder, Pivot Labs", text: "We added ₦12m in new pipeline within 6 weeks. The templates alone paid for the program." },
    { name: "Kunle A.", role: "Operations Consultant", text: "Clear, practical, and confidence‑boosting. I used the pricing calculator to close 2 deals." },
    { name: "Maya B.", role: "Career Coach", text: "The webinar and follow‑ups gave me a repeatable system. Highly recommend." },
  ];
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-3xl border p-8 md:p-12 bg-gradient-to-br from-white via-white to-indigo-50">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Loved by independent consultants</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure key={q.name} className="rounded-2xl border p-6 bg-white">
              <blockquote className="text-gray-700">“{q.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-gray-500">{q.name} · {q.role}</figcaption>
            </figure>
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

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Saving..." });
    try {
      await addLead({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        interest,
        createdAt: new Date().toISOString(),
      });
      setStatus({ type: "success", message: "You're in! Check your inbox for next steps." });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", message: err?.message || "Something went wrong. Try again." });
    }
  };

  return (
    <section id="lead-form" className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-3xl border p-6 md:p-10 bg-white shadow-sm">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Get the free e‑book or join the webinar</h2>
        <p className="mt-2 text-gray-600">Enter your details to receive the materials and occasional updates. You can unsubscribe anytime.</p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Blessing Ogobor"
                className="mt-1 w-full rounded-2xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-2xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">I'm most interested in</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="mt-1 w-full rounded-2xl border px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ebook">Free E‑book</option>
              <option value="webinar">Next Webinar</option>
              <option value="package">Consultation Package</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {status.type === "loading" ? (
              <svg className="size-5 animate-spin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25"/><path d="M22 12a10 10 0 0 1-10 10" fill="none" stroke="currentColor" strokeWidth="4"/></svg>
            ) : null}
            {status.type === "loading" ? "Saving..." : "Get Access"}
          </button>

          {status.type !== "idle" && (
            <p className={`text-sm mt-2 ${status.type === "success" ? "text-green-600" : status.type === "error" ? "text-red-600" : "text-gray-600"}`}>
              {status.message}
            </p>
          )}

          <p className="text-xs text-gray-500">
            By submitting, you agree to receive updates. We store your info locally using IndexedDB for offline access.
          </p>
        </form>

        <DebugLeads />
      </div>
    </section>
  );
}

function DebugLeads() {
  const [open, setOpen] = useState(false);
  const [leads, setLeads] = useState([]);

  const load = async () => {
    try {
      const data = await getAllLeads();
      setLeads(data);
    } catch {}
  };

  useEffect(() => {
    if (open) load();
  }, [open]);

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-xs underline text-gray-500 hover:text-gray-700"
      >
        {open ? "Hide" : "Show"} saved sign‑ups (local)
      </button>
      {open && (
        <div className="mt-3 rounded-2xl border p-4">
          {leads.length === 0 ? (
            <p className="text-sm text-gray-500">No leads yet.</p>
          ) : (
            <ul className="divide-y">
              {leads.map((l) => (
                <li key={l.email} className="py-2 text-sm flex items-center justify-between">
                  <div>
                    <p className="font-medium">{l.name}</p>
                    <p className="text-gray-500">{l.email}</p>
                  </div>
                  <span className="rounded-full border px-2 py-1 text-xs">{l.interest}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} BrightPath Consulting. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-gray-700">Privacy</a>
          <a href="#" className="hover:text-gray-700">Terms</a>
          <a href="#lead-form" className="px-3 py-1 rounded-xl border hover:bg-gray-50">Get the e‑book</a>
        </div>
      </div>
    </footer>
  );
}

export default function ConsultantLandingPage() {
  // Initialize DB on mount; show a banner if unsupported
  const [dbReady, setDbReady] = useState(true);
  useEffect(() => {
    openDB().then(() => setDbReady(true)).catch(() => setDbReady(false));
  }, []);
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      {!dbReady && (
        <div className="bg-yellow-50 border-y border-yellow-200">
          <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-yellow-700">
            Heads up: Your browser doesn’t support IndexedDB. We’ll still collect your info, but it won’t be saved offline.
          </div>
        </div>
      )}
      <Hero />
      <Benefits />
      <Testimonials />
      <LeadForm />
      <Footer />
    </div>
  );
}
