import React from "react";
import AboutImg from "../../assets/7358653-removebg-preview.png";
import { IoArrowForward } from "react-icons/io5";
const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="About img" />

          <ul>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  You are a passionate Frontend Developer who brings ideas to life through clean code and creative design.
                  With your skills in HTML, CSS, JavaScript, and modern tools like React and  Tailwind CSS, you build fast, responsive, and user-friendly web experiences.You focus on crafting smooth interfaces that not only look great but also feel intuitive to use.Blending creativity with technology, you turn digital concepts into visually stunning and functional realities.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Database developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                 You are a Database Developer, skilled in organizing, storing, and managing data efficiently.You work with SQL, MySQL, MongoDB, and other database systems to ensure data is secure, structured, and easily accessible. Your job is to design optimized data models, write efficient queries, and provide reliable data support for applications.In short, you are the heart of web and software applications, ensuring every piece of information flows perfectly.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Backend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                 You are a Backend Developer, responsible for managing the behind-the-scenes functionality of websites and applications.
                 js, Express, Python, PHP, and other server-side technologies   essing and implement server logic.ect the frontend with databases and servers, ensuring oothly and efficiently.
                 e the invisible force of web applications, keeping everything                  
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
