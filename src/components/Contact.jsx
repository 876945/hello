import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="
        relative overflow-hidden
        py-24 px-6
        bg-linear-to-br
        from-emerald-200 via-teal-200 to-cyan-200
        dark:from-gray-900 dark:via-gray-800 dark:to-black
        transition-colors duration-500
      "
    >
      {/* Background glow blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-teal-400 dark:bg-emerald-700 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-cyan-400 dark:bg-blue-700 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div
          className="
            bg-white/70 dark:bg-gray-800/70
            backdrop-blur-xl
            rounded-3xl
            p-10 md:p-14
            shadow-2xl
            border border-white/40 dark:border-gray-700
          "
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center text-black dark:text-white">
            Contact Us
          </h2>

          <form className="space-y-6">
            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="
                    w-full px-4 py-3 rounded-xl
                    bg-white/80 dark:bg-gray-900/70
                    border border-gray-300 dark:border-gray-700
                    text-black dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-teal-400
                  "
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="
                    w-full px-4 py-3 rounded-xl
                    bg-white/80 dark:bg-gray-900/70
                    border border-gray-300 dark:border-gray-700
                    text-black dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-teal-400
                  "
                />
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <label className="block mb-2 text-gray-700 dark:text-gray-300">
                Subject
              </label>
              <input
                type="text"
                placeholder="Project / Inquiry"
                className="
                  w-full px-4 py-3 rounded-xl
                  bg-white/80 dark:bg-gray-900/70
                  border border-gray-300 dark:border-gray-700
                  text-black dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-teal-400
                "
              />
            </div>

            {/* Row 3 */}
            <div>
              <label className="block mb-2 text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell us about your project..."
                className="
                  w-full px-4 py-3 rounded-xl
                  bg-white/80 dark:bg-gray-900/70
                  border border-gray-300 dark:border-gray-700
                  text-black dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-teal-400
                "
              ></textarea>
            </div>

            {/* Button */}
            <div className="text-center pt-6">
              <button
                type="submit"
                className="
                  px-10 py-3 rounded-full
                  bg-teal-500 hover:bg-teal-600
                  text-white font-semibold
                  shadow-lg
                  transition
                "
              >
                Send Message 🚀
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
