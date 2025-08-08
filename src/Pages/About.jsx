import React, { useEffect, useState } from "react";

const About = () => {
  const [visibleSections, setVisibleSections] = useState({});

  // Intersection Observer for animations
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="font-sans text-gray-800 md:mt-35 mt-20">
      {/* Hero Section */}
      <section
        id="hero"
        style={{backgroundImage:'url("https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/assets/uploads/banner-our-business-corporate-1.jpg")', backgroundPosition:'center', backgroundSize:'cover'}}
        className={`fade-section bg-gray-100 text-center py-20 px-6 transition-all duration-1000 ${
          visibleSections["hero"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h1 className="text-4xl text-white md:text-5xl font-bold">
          About <span className="">Us</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
          A team of passionate digital marketers dedicated to creating brand magic.
        </p>
      </section>

      {/* Our Journey Section */}
      <section
        id="journey"
        className={`fade-section flex flex-col md:flex-row items-center justify-between gap-10 max-w-6xl mx-auto px-6 py-16 transition-all duration-1000 ${
          visibleSections["journey"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex-1">
          <p className="text-purple-600 font-semibold uppercase tracking-wide">Director</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
           Mr.Vijay Kaushal
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            BBuzz was born in 2025 from a simple yet powerful idea: to transform how brands
            connect with their audiences in the digital space. We saw a world of marketing and
            dreamt of a world of magic—where data-driven strategies meet creative storytelling to
            build unforgettable brand experiences.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Our journey is fueled by a passion for innovation and a relentless commitment to our
            clients' success. We're not just a service provider; we're an extension of your team,
            dedicated to navigating the ever-evolving digital landscape together.
          </p>
        </div>
        <div className="flex-1">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaykipaTKWW2pZDlMVNVzMdXNxz4rRrYyIgg&s" // Replace with actual path
            alt="Team Collaboration"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section
        id="mission-vision"
        className={`fade-section grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-6 py-16 transition-all duration-1000 ${
          visibleSections["mission-vision"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg text-center">
          <div className="text-purple-600 text-5xl mb-4">🎯</div>
          <h3 className="text-xl font-bold">Our Mission</h3>
          <p className="mt-3 text-gray-600">
           To empower every student with knowledge, creativity, and values to become responsible global citizens. Our mission is to provide a nurturing environment that inspires learning, innovation, and excellence.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg text-center">
          <div className="text-purple-600 text-5xl mb-4">🚀</div>
          <h3 className="text-xl font-bold">Our Vision</h3>
          <p className="mt-3 text-gray-600">
            To be a center of excellence in education that nurtures innovation, character, and lifelong learning. To shape future leaders who contribute positively to society through knowledge, ethics, and compassion.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section
        id="core-values"
        className={`fade-section bg-gray-50 py-20 px-6 transition-all duration-1000 ${
          visibleSections["core-values"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Our <span className="text-purple-600">Core Values</span>
        </h2>
        <p className="text-gray-600 text-center mt-4">
          The principles that guide everything we do
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 max-w-6xl mx-auto">
          {[
            { icon: "🎯", title: "Results-Driven", text: "We focus on delivering measurable results that impact your bottom line." },
            { icon: "👥", title: "Client-Centric", text: "Your success is our success. We work as an extension of your team." },
            { icon: "🏅", title: "Excellence", text: "We strive for excellence in every project and campaign we execute." },
            { icon: "❤️", title: "Passion", text: "We are passionate about digital marketing and helping businesses grow." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg text-center">
              <div className="text-purple-600 text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
};

export default About;
