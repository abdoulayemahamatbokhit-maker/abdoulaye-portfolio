"use client";

import projects from "@/data/Projects";
import ProjectCard from "./ProjectsCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0B0B0B] text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Featured Projects
        </h2>

        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
          A selection of engineering projects focused on networking,
          cybersecurity and infrastructure.
        </p>

        <div className="mt-16">

          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

      </div>
    </section>
  );
}