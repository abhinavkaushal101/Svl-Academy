import React,{useState,useEffect} from 'react'
import ImageAlbumEvent from './ImageAlbumEvent';

const Event = () => {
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
    <div className='md:mt-35 mt-20'>      {/* Our Journey Section */}
      <section
        id="journey"
        className={`fade-section flex flex-col md:flex-row items-center justify-between gap-10 max-w-6xl mx-auto px-6 py-16 transition-all duration-1000 ${
          visibleSections["journey"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex-1">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaykipaTKWW2pZDlMVNVzMdXNxz4rRrYyIgg&s" // Replace with actual path
            alt="Team Collaboration"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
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
        
      </section>
      <ImageAlbumEvent/>
      </div>
  )
}

export default Event