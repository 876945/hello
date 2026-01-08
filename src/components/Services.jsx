import React from "react";
import reactLogo from "../assets/react.png";
import mongoLogo from "../assets/mongodb.png";
import nodeLogo from "../assets/nodejs.png";

const services = [
  {
    title: "React Development",
    desc: "Modern, fast and interactive frontend using React.",
    img: reactLogo,
  },
  {
    title: "Node.js Backend",
    desc: "Scalable and secure backend APIs with Node.js.",
    img: nodeLogo,
  },
  {
    title: "MongoDB Database",
    desc: "Flexible and powerful NoSQL database solutions.",
    img: mongoLogo,
  },
];

const Services = () => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 10;
    const rotateY = (x - centerX) / 10;

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateZ(20px)
    `;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <section
      id="services"
      className="
        relative overflow-hidden
        bg-linear-to-br from-amber-200 via-orange-200 to-pink-200
        py-20 px-6
      "
    >
      {/* Decorative background blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-pink-300 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-amber-400 rounded-full blur-3xl opacity-30"></div>

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-14 relative z-10">
        We Provide Services Of
      </h2>

      <div className="grid gap-10 md:grid-cols-3 max-w-6xl mx-auto relative z-10">
        {services.map((service, index) => (
          <div
            key={index}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="
              bg-white/70 backdrop-blur-xl
              rounded-3xl p-8
              shadow-2xl
              transition-transform duration-200 ease-out
              cursor-pointer
              border border-white/40
            "
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-24 h-24 mx-auto mb-6 drop-shadow-xl rounded-3xl"
            />

            <h3 className="text-xl font-semibold text-center mb-3">
              {service.title}
            </h3>

            <p className="text-gray-700 text-center">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
