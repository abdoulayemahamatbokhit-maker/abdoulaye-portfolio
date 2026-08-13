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
        relative
        scroll-mt-24
        bg-[#0B0B0B]
        pt-28
        pb-20
        text-white

        sm:pt-32
        sm:pb-24

        lg:pt-36
        lg:pb-28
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
            TITRE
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
          Projets réalisés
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
          Une sélection de projets d'ingénierie axés sur les réseaux,
          la cybersécurité et les infrastructures informatiques.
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