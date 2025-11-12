import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          img="https://i0.wp.com/magzoid.com/wp-content/uploads/2025/05/amazon-rebrand-2025_dezeen_2364_col_1-1.webp?fit=2364%2C1330&ssl=1"
          title="Amazon-project"
          main="this is a bloggin website created in next js and used some component library used some component library"
          demo="https://amazon-projectl.netlify.app/"
          sourceCode="https://github.com/redoy1912/Amazon-project"
        

        />
        
        <ProjectCard
          img="https://i.ytimg.com/vi/x2hdO15luS0/sddefault.jpg"
          title="Navbar Clone"
          main="this is a bloggin website created in next js and used some component library used some component library"
          demo="https://navbarl.netlify.app/"
          sourceCode="https://github.com/redoy1912/Navbar-project"
        />
        <ProjectCard
          img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3HjSTvEn3nvxT_JcoHOmuaDGrVHuQY7cCQ&s"
          title="Jerin-parlour-project"
          main="this is a blogging website created this ijsdjf l in next js and used some component library used some component library"
          demo="https://jerin-parlourl.netlify.app/"
          sourceCode="https://github.com/redoy1912/Jerin-s-parlour-project"
        />
      </div>
    </div>
  );
};

export default Projects;
