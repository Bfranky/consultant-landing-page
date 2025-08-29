import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDarkMode(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      {/* Header */}
      <header className="flex justify-between items-center p-6 shadow-md bg-white dark:bg-gray-800 sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Consultant Landing</h1>

        {/* Dark Mode Animated Toggle */}
        <button
          onClick={toggleDarkMode}
          className="relative w-14 h-7 flex items-center rounded-full bg-gray-300 dark:bg-gray-600 p-1 transition"
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 700, damping: 30 }}
            className="w-6 h-6 rounded-full bg-white dark:bg-black flex items-center justify-center shadow-md"
          >
            <AnimatePresence mode="wait" initial={false}>
              {darkMode ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.3 }}
                  className="text-yellow-300 text-xs"
                >
                  🌙
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.3 }}
                  className="text-yellow-500 text-xs"
                >
                  🌞
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </button>
      </header>

      {/* Hero Section with Background Image */}
      <section
        className="relative text-center py-28 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/70 to-purple-700/70 dark:from-purple-900/70 dark:to-indigo-900/70"></div>

        <div className="relative z-10 text-white">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
            Unlock Your Potential 🚀
          </h2>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto">
            Join our free webinar and get exclusive insights into business growth strategies.
          </p>
          <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full shadow-lg hover:bg-yellow-500 transition">
            Register Now
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <main className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 transition-colors duration-500">
        <section className="py-16 px-6 grid md:grid-cols-3 gap-6">
          {["Expert Advice", "Proven Strategies", "Tailored Guidance"].map(
            (item, index) => (
              <div
                key={index}
                className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold mb-2">{item}</h3>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus,
                  quos.
                </p>
              </div>
            )
          )}
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50 dark:bg-gray-700 px-6 text-center">
          <h3 className="text-2xl font-bold mb-8">What Our Clients Say</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
              <p>“This consultation changed my business forever!”</p>
              <span className="block mt-4 font-semibold">— Alex J.</span>
            </div>
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
              <p>“Practical advice and clear strategies. Highly recommend.”</p>
              <span className="block mt-4 font-semibold">— Maria K.</span>
            </div>
          </div>
        </section>

        {/* Lead Capture Form */}
        <section className="py-16 px-6 text-center">
          <h3 className="text-2xl font-bold mb-6">Sign Up for Free Resources</h3>
          <form className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition">
              Get Your Free E-book
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center bg-white dark:bg-gray-800">
        <p>© 2025 Consultant. All rights reserved.</p>
      </footer>
    </div>
  );
}
