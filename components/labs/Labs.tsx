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
      className="relative overflow-hidden bg-black py-28"
    >
      {/* Background */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7B4F35]/15 blur-[220px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="tracking-[6px] uppercase text-[#C89B7B]">
            Laboratory Projects
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Networking & Telecommunications Labs
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            Practical laboratory projects completed during my Master's degree
            in Network Engineering and Telecommunications.
          </p>

        </motion.div>

        {/* Swiper */}

        <Swiper
          modules={[Autoplay, Pagination]}

          loop={true}

          grabCursor={true}

          centeredSlides={false}

          speed={1000}

          spaceBetween={30}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

          pagination={{
            clickable: true,
          }}

          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1200: {
              slidesPerView: 3,
            },
          }}

          className="labsSwiper"
        >
          {labs.map((lab) => (
            <SwiperSlide key={lab.id}>
              <LabCard lab={lab} />
            </SwiperSlide>
          ))}

        </Swiper>

      </div>
    </section>
  );
}