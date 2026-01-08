import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden
        py-24 px-6
        bg-linear-to-br
        from-sky-200 via-indigo-200 to-purple-200
        dark:from-gray-900 dark:via-gray-800 dark:to-black
        transition-colors duration-500
      "
    >
      {/* Background glow blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-400 dark:bg-purple-700 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 -left-32 w-96 h-96 bg-sky-300 dark:bg-blue-700 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black dark:text-white">
            About Us
          </h2>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            We are a passionate development team focused on building
            <span className="font-semibold text-black dark:text-white">
              {" "}modern, scalable, and user-friendly digital products
            </span>.
            Our goal is to turn ideas into powerful applications that help
            businesses grow in the digital world.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
            From clean frontend interfaces to robust backend systems,
            we combine design and technology to deliver solutions
            that are fast, secure, and future-ready.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-gray-900/60 shadow-lg">
              <h3 className="text-3xl font-bold text-black dark:text-white">3+</h3>
              <p className="text-gray-600 dark:text-gray-400">Technologies</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/60 dark:bg-gray-900/60 shadow-lg">
              <h3 className="text-3xl font-bold text-black dark:text-white">10+</h3>
              <p className="text-gray-600 dark:text-gray-400">Projects Built</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/60 dark:bg-gray-900/60 shadow-lg">
              <h3 className="text-3xl font-bold text-black dark:text-white">100%</h3>
              <p className="text-gray-600 dark:text-gray-400">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
