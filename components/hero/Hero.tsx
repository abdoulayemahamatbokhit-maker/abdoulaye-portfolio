"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        text-white
        flex
        items-center
      "
    >
      {/* Grid Background */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),
          linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* Main Glow */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[1200px]
          h-[1200px]
          rounded-full
          bg-[#7B4F35]/20
          blur-[200px]
          animate-float-glow
        "
      />

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          grid
          lg:grid-cols-2
          gap-16
          items-center
          pt-24
        "
      >
        {/* LEFT */}

        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          {/* Badge */}

          <div
            className="
              w-fit
              px-5
              py-2
              rounded-full
              border
              border-[#7B4F35]
              bg-[#7B4F35]/10
              text-[#C89B7B]
              mb-8
            "
          >
            AVAILABLE FOR OPPORTUNITIES
          </div>

          {/* Hello */}

          <p
            className="
              text-gray-400
              text-xl
              mb-5
            "
          >
            Hello, I'm
          </p>

          {/* Name */}

          <h1
            className="
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              leading-[1.05]
            "
          >
            ABDOULAYE
            <br />

            <span className="text-[#C89B7B]">
              MAHAMAT
            </span>

            <br />

            <span className="text-[#C89B7B]">
              BOKHIT
            </span>
          </h1>

          {/* Subtitle */}

          <p
            className="
              mt-6
              uppercase
              tracking-[5px]
              text-[#C89B7B]
              text-sm
            "
          >
            Network • Systems • Cybersecurity
          </p>

          {/* Typing */}

          <div
            className="
              mt-8
              text-2xl
              font-semibold
              text-white
              h-16
            "
          >
            <TypeAnimation
              sequence={[
                "Network Engineer",
                2000,
                "Cybersecurity Engineer",
                2000,
                "ZTNA Specialist",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Description */}

          <p
            className="
              mt-8
              text-gray-400
              text-lg
              leading-9
              max-w-2xl
            "
          >
            I design secure, scalable and modern IT
            infrastructures with a focus on networking,
            cybersecurity, virtualization and Zero Trust
            Architecture.
          </p>

          {/* Buttons */}

          <div
            className="
              flex
              flex-wrap
              gap-5
              mt-10
            "
          >
            <a
              href="/pdf/cv.pdf"
              className="
                flex
                items-center
                gap-3
                px-8
                py-4
                rounded-2xl
                bg-[#7B4F35]
                hover:bg-[#956142]
                transition-all
                duration-500
                hover:scale-105
                hover:shadow-[0_15px_50px_rgba(123,79,53,0.4)]
              "
            >
              <FaDownload />

              Download CV
            </a>

            <a
              href="#projects"
              className="
                flex
                items-center
                gap-3
                px-8
                py-4
                rounded-2xl
                border
                border-[#7B4F35]
                hover:bg-[#7B4F35]/10
                transition-all
                duration-500
                hover:scale-105
              "
            >
              View Projects

              <FaArrowRight />
            </a>
          </div>

          {/* Stats */}

          <div
            className="
              flex
              flex-wrap
              gap-12
              mt-16
            "
          >
            <div>
              <h3
                className="
                  text-4xl
                  font-bold
                  text-white
                "
              >
                5+
              </h3>

              <p className="text-gray-500">
                Projects
              </p>
            </div>

            <div>
              <h3
                className="
                  text-4xl
                  font-bold
                  text-white
                "
              >
                20+
              </h3>

              <p className="text-gray-500">
                Technologies
              </p>
            </div>

            <div>
              <h3
                className="
                  text-4xl
                  font-bold
                  text-white
                "
              >
                ZTNA
              </h3>

              <p className="text-gray-500">
                Specialist
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            flex
            justify-center
          "
        >
          <div className="relative animate-floating">
            {/* Glow */}

            <div
              className="
                absolute
                -inset-10
                rounded-full
                bg-[#7B4F35]/20
                blur-3xl
              "
            />

            {/* Circle Border */}

            <div
              className="
                absolute
                inset-0
                rounded-full
                border
                border-[#7B4F35]/40
                animate-pulse
              "
            />

            {/* Photo */}

            <div
              className="
                relative
                w-[380px]
                h-[380px]
                lg:w-[430px]
                lg:h-[430px]
                rounded-full
                overflow-hidden
                border-2
                border-[#7B4F35]
                shadow-[0_30px_120px_rgba(123,79,53,0.35)]
              "
            >
              <Image
  src="/images/profile.jpeg"
  alt="Abdoulaye Mahamat Bokhit"
  fill
  priority
  className="
    object-cover
    object-[center_35%]
    transition-all
    duration-700
    hover:scale-105
  "
/>
              
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}