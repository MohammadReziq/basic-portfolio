import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// استيراد الصور
import temp1 from "../images-project/temp1.png";
import temp2 from "../images-project/temp2.png";
import todo from "../images-project/todo.png";
import prayer from "../images-project/prayer.png";
import marketplace from "../images-project/marketplace.png";
import weather from "../images-project/weather.png";
import ju from "../images-project/ju.png";

const projects = [
  {
    id: 1,
    name: "Sprinkles",
    href: "https://template-2-mohammad-reziq.netlify.app",
    imageSrc: temp1,
    used: "HTML , CSS",
    description: "A Basic website template.",
  },
  {
    id: 2,
    name: "Paper Bag",
    href: "https://template-one-mohammad-reziq.netlify.app",
    imageSrc: temp2,
    used: "HTML , CSS",
    description: "Another Basic website template.",
  },
  {
    id: 3,
    name: "My Blogs",
    href: "https://prayer-times-moereziq.netlify.app/",
    imageSrc: prayer,
    used: "ReactJS, TailwindCSS",
    description: "A Prayer Times website.",
  },
  {
    id: 4,
    name: "JU Helper",
    href: "https://mohammad-reziq-ju-helper.netlify.app",
    imageSrc: ju,
    used: "ReactJS, TailwindCSS",
    description: "JU Helper website.",
  },
  {
    id: 5,
    name: "Weather App",
    href: "https://mohammad-reziq-jo-weather-app.netlify.app",
    imageSrc: weather,
    used: "ReactJS, TailwindCSS",
    description: "Weather App website.",
  },
  {
    id: 6,
    name: "To-do List",
    href: "https://mohammadreziq.netlify.app",
    imageSrc: todo,
    used: "ReactJS",
    description: "To-do list app",
  },
  {
    id: 7,
    name: "Marketplace",
    href: "https://mareketplace.vercel.app/",
    imageSrc: marketplace,
    used: "ReactJS",
    description: "Marketplace app",
  },
];

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  return (
    <div id="projects">
      <div className="mx-auto max-w-2xl px-6 py-24 sm:px-6 sm:py-32 lg:max-w-7xl lg:px-8">
        <h2 className="text-lg leading-7">Browse my recent</h2>
        <p className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
          Projects
        </p>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative ring-2 ring-base-300 bg-base-200 rounded-2xl shadow-xl"
              data-aos="flip-left"
            >
              <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md lg:aspect-none group-hover:brightness-75 duration-300 delay-100 lg:h-80 rounded-t-2xl">
                <img
                  src={project.imageSrc}
                  alt={project.name}
                  className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                />
              </div>
              <div className="mt-4 flex justify-between p-4">
                <div className="p-4">
                  <h3 className="text-lg font-bold">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span aria-hidden="true" className="absolute inset-0" />
                      {project.name}
                    </a>
                  </h3>
                  <p className="mt-1 mb-5 text-sm">{project.description}</p>
                  <p className="text-sm font-medium">{project.used}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <button className="btn btn-outline">View More</button>
        </div>
      </div>
    </div>
  );
}
