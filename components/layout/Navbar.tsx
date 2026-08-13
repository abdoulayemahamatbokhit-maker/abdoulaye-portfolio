"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    {
      name: "Accueil",
      href: "/#home",
    },
    {
      name: "À propos",
      href: "/about",
    },
    {
      name: "Projets",
      href: "/#projects",
    },
    {
      name: "Contact",
      href: "/#contact",
    },
  ];

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        z-50
        w-full
        transition-all
        duration-500

        ${
          scrolled
            ? `
              border-b
              border-white/10
              bg-black/70
              backdrop-blur-xl
            `
            : `
              bg-transparent
            `
        }
      `}
    >
      <div
        className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-4

          sm:px-6
        "
      >
        {/* LOGO */}

        <Link
          href="/#home"
          onClick={() => setOpen(false)}
          className="
            text-2xl
            font-black
            text-[#C89B7B]
            transition-all
            duration-300
            hover:scale-105

            sm:text-3xl
          "
        >
          AMB
        </Link>

        {/* MENU DESKTOP */}

        <div
          className="
            hidden
            items-center
            gap-10

            md:flex
          "
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="
                relative
                text-gray-300
                transition-all
                duration-300
                hover:text-[#C89B7B]

                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#C89B7B]
                after:transition-all
                after:duration-300

                hover:after:w-full
              "
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* BOUTON MOBILE */}

        <button
          type="button"
          aria-label={
            open
              ? "Fermer le menu"
              : "Ouvrir le menu"
          }
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            text-3xl
            text-[#C89B7B]
            transition-all
            duration-300
            hover:bg-[#7B4F35]/10

            md:hidden
          "
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* MENU MOBILE */}

      <div
        className={`
          overflow-hidden
          transition-all
          duration-500

          md:hidden

          ${open ? "max-h-96" : "max-h-0"}
        `}
      >
        <div
          className="
            flex
            flex-col
            border-t
            border-white/5
            bg-black/95
            py-4
            backdrop-blur-xl
          "
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                px-6
                py-4
                text-gray-300
                transition-all
                duration-300
                hover:bg-[#7B4F35]/10
                hover:text-[#C89B7B]

                sm:px-8
              "
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}