import React from 'react'
import HeroSlider from '../Components/HeroSlider'
import '../Styles/nav.css'
import { FaSchool } from "react-icons/fa";
import { MdOutlineTimeline } from "react-icons/md";
import { PiStudentBold } from "react-icons/pi";
import { FaAward } from "react-icons/fa";
import HomeImageSlider from '../Components/HomeImageSlider';
import Excellence from '../Components/Exellence';

const stats = [
  { number: 3, icon:<FaSchool />, label: "School" },
  { number: 20, icon:<MdOutlineTimeline />,label: "Years Experience" },
  { number: 1500,icon:<PiStudentBold />, label: "Students" },
  { number: 15,icon:<FaAward />, label: "Awards Won" },
];

const services = [
  {
    // icon: <Rocket className="w-10 h-10 text-purple-600" />,
    title: "Brand Strategy",
    desc: "We craft brand strategies that drive growth and establish your business as an industry leader."
  },
  {
    // icon: <TrendingUp className="w-10 h-10 text-purple-600" />,
    title: "Performance Marketing",
    desc: "Data-driven campaigns to maximize your ROI and help you reach new audiences effectively."
  },
  {
    // icon: <PenTool className="w-10 h-10 text-purple-600" />,
    title: "Content Creation",
    desc: "Engaging content that connects with your audience across all digital platforms."
  },
  {
    // icon: <Camera className="w-10 h-10 text-purple-600" />,
    title: "Photography & Video",
    desc: "Professional visuals to tell your brand story and elevate your online presence."
  },
  {
    // icon: <Globe className="w-10 h-10 text-purple-600" />,
    title: "Web Development",
    desc: "Modern, scalable, and user-friendly websites built to impress and perform."
  },
  {
    // icon: <BarChart className="w-10 h-10 text-purple-600" />,
    title: "Analytics & Insights",
    desc: "In-depth analytics to track performance and refine strategies for better results."
  },
];
const Counter = ({ value }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1500; // 1.5 seconds
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(counter);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
  }, [value]);

  return <span>{count}</span>;
};
const Home = () => {

  
  return (
    <div className='md:mt-35 mt-20'>
        <HeroSlider/>
        <div className='bg-red-400 font-bold md:py-2'>
        <marquee behavior="" direction="">  <p className="flex space-x-1.5 md:text-sm text-xs font-bold"> <img className="w-10" src="/admissionopen.gif" alt="" />Admission Open For 2025-2026 Batch   ||  <img className="w-10" src="/admissionopen.gif" alt="" /> Education is the Most Powerful Weapon which you can use to change the world – Nelson Mandela || <img className="w-10" src="/admissionopen.gif" alt="" /> Admission Open For 2025-2026 Batch </p></marquee>
        </div>
        <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        
        {/* Image Box */}
        <div className="w-full  md:h-[80vh] h-[100vh] overflow-hidden md:w-1/2">
          <div className='md:p-4 h-full'>
           <div className='p-4'>
             <h1 className='font-bold m-2 md:text-2xl text-sm' >Annoucements/Updates</h1>
            <p className='text-xs font-bold text-red-600 md:text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus magnam nam ut obcaecati corporis repellendus dolorem voluptatum eaque pariatur ducimus, numquam atque doloremque debitis iste maxime amet sapiente quod nulla?</p>
           </div>
           <div className='h-[100vh] border-gray-300 border md:h-[50vh] w-[90%] rounded-sm mx-auto overflow-hidden overflow-y-scroll p-5'>
            <ul className='list-disc  text-xs font-semibold space-y-2 md:text-sm  '>
              <li>
                <p className='text-[#1476A3]'> <span  className='text-red-700'> Online admissionopen :</span> Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quod ex officiis illo odio omnis, tempora culpa atque, modi sapiente sed inventore assumenda ipsum. Expedita quae ad quam ullam iure!</p>
              </li>
               <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore impedit repellendus ducimus quisquam, quod tempore enim amet. Architecto quis sapiente illo odit voluptates? Similique laborum dignissimos eveniet, maiores accusamus unde?</li>
                <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore impedit repellendus ducimus quisquam, quod tempore enim amet. Architecto quis sapiente illo odit voluptates? Similique laborum dignissimos eveniet, maiores accusamus unde?</li>
                 <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore impedit repellendus ducimus quisquam, quod tempore enim amet. Architecto quis sapiente illo odit voluptates? Similique laborum dignissimos eveniet, maiores accusamus unde?</li>
                  <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore impedit repellendus ducimus quisquam, quod tempore enim amet. Architecto quis sapiente illo odit voluptates? Similique laborum dignissimos eveniet, maiores accusamus unde?</li>
                   <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore impedit repellendus ducimus quisquam, quod tempore enim amet. Architecto quis sapiente illo odit voluptates? Similique laborum dignissimos eveniet, maiores accusamus unde?</li>
            </ul>
            </div>
          </div>
        </div>

        {/* Content Box */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Empowering Education
          </h2>
          <p className="text-gray-600 mb-4">
            At our school, we believe in fostering creativity, critical thinking,
            and curiosity. Our mission is to provide quality education that shapes
            the leaders of tomorrow.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>

      </div>
    </section>

    <HomeImageSlider/>

     <section className="px-6 md:px-20 py-16 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="p-2 flex flex-col items-center bg-gray-200 rounded-3xl"
              >
               <div className='md:text-5xl p-5 m-2 rounded-full text-blue-500 bg-amber-300 '>{stat.icon}</div> 
                <h3 className="text-4xl md:text-5xl font-extrabold ">
                  <Counter value={stat.number} />+
                </h3>
                <p className="mt-2 text-gray-600 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
   <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        
        {/* Image Box */}
        <div className="w-full md:w-1/2">
          <img
            src="https://igntu.ac.in/demos/BTripathi-VCSir-new.jpg"
            alt="Example"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Content Box */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Empowering Education
          </h2>
          <p className="text-gray-600 mb-4">
            At our school, we believe in fostering creativity, critical thinking,
            and curiosity. Our mission is to provide quality education that shapes
            the leaders of tomorrow.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>

      </div>
    </section>
<Excellence/>
    </div>
  )
}

export default Home