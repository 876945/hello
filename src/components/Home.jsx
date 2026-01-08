import React from "react";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <section
      id="home"
      className="bg-linear-to-br from-black to-blue-600 w-full h-screen flex items-center justify-center"
    >
      <div className="text-center px-4">
        {/* Greeting with Typing Animation */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Hi, I'm Saugat <br />{" "}
          <span className="text-blue-400">
            <Typewriter
              words={[ " Web Developer", " UI/UX Designer", " Coder"]}
              loop={0} // 0 means infinite loop
              cursor
              cursorStyle="_"
              typeSpeed={90}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-gray-300 text-lg md:text-xl mb-8">
          I build modern, responsive, and professional web applications. <br />I have focushed on both frontend and backend developmet. <br />So you can't needed to gone anywhere else.
        </p>

        {/* Call-to-action Button */}
        <a
          href="#about"
          className="inline-block bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition duration-300"
        >
          Learn More
        </a>
      </div>
    </section>
  );
};

export default Home;