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
      className="
        bg-[#0B0B0B]
        py-20
        text-white

        sm:py-24

        lg:py-28
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-4

          sm:px-6

          lg:px-8
        "
      >
        {/* =========================
            TITLE
        ========================= */}

        <h2
          className="
            text-center
            text-3xl
            font-bold
            leading-tight

            sm:text-4xl

            md:text-5xl
          "
        >
          Featured Projects
        </h2>

        {/* =========================
            DESCRIPTION
        ========================= */}

        <p
          className="
            mx-auto
            mt-4
            max-w-2xl
            px-2
            text-center
            text-sm
            leading-7
            text-gray-400

            sm:text-base
            sm:leading-8
          "
        >
          A selection of engineering projects focused on networking,
          cybersecurity and infrastructure.
        </p>

        {/* =========================
            PROJECT SLIDER
        ========================= */}

        <div
          className="
            mt-12

            sm:mt-16

            lg:mt-20
          "
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={16}
            grabCursor={true}
            watchOverflow={true}
            loop={projects.length > 1}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },

              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },

              1200: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
          >
            {projects.map((project) => (
              <SwiperSlide
                key={project.id}
                className="h-auto"
              >
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}