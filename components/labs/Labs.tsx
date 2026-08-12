"use client";

import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { labs } from "@/data/labs";
import LabCard from "./LabCard";

export default function Labs() {
  return (
    <section
      id="labs"
      className="
        relative
        overflow-hidden
        bg-black
        py-20

        sm:py-24

        lg:py-28
      "
    >
      {/* =========================
          BACKGROUND GRID
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* =========================
          GLOW
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#7B4F35]/15
          blur-[160px]

          sm:h-[700px]
          sm:w-[700px]

          lg:h-[900px]
          lg:w-[900px]
          lg:blur-[220px]
        "
      />

      {/* =========================
          CONTENT
      ========================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-4

          sm:px-6

          lg:px-8
        "
      >
        {/* =========================
            HEADER
        ========================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="
            mb-12
            text-center

            sm:mb-16

            lg:mb-20
          "
        >
          <span
            className="
              text-xs
              uppercase
              tracking-[4px]
              text-[#C89B7B]

              sm:text-sm
              sm:tracking-[6px]
            "
          >
            Laboratory Projects
          </span>

          <h2
            className="
              mt-5
              text-3xl
              font-bold
              leading-tight
              text-white

              sm:mt-6
              sm:text-4xl

              lg:text-5xl
            "
          >
            Networking & Telecommunications Labs
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-sm
              leading-7
              text-gray-400

              sm:mt-8
              sm:text-base
              sm:leading-8

              lg:text-lg
            "
          >
            Practical laboratory projects completed during my Master's degree
            in Network Engineering and Telecommunications.
          </p>
        </motion.div>

        {/* =========================
            SWIPER
        ========================= */}

        <Swiper
          modules={[
            Autoplay,
            Pagination,
          ]}
          loop={labs.length > 1}
          watchOverflow={true}
          grabCursor={true}
          centeredSlides={false}
          speed={800}
          spaceBetween={16}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 16,
            },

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
          className="labsSwiper"
        >
          {labs.map((lab) => (
            <SwiperSlide
              key={lab.id}
              className="h-auto"
            >
              <LabCard lab={lab} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}