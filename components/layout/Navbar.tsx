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

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const links = [
    {
      name: "Home",
      href: "#home",
    },
    {
  name: "About",
  href: "/about",
},
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-500

        ${
          scrolled
            ? `
              bg-black/70
              backdrop-blur-xl
              border-b
              border-white/10
            `
            : `
              bg-transparent
            `
        }
      `}
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          h-20
          flex
          items-center
          justify-between
        "
      >
        {/* LOGO */}

        <Link
          href="#home"
          className="
            text-3xl
            font-black
            text-[#C89B7B]
          "
        >
          AMB
        </Link>

        {/* DESKTOP */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-10
          "
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="
                relative
                text-gray-300
                hover:text-[#C89B7B]
                transition-all
                duration-300

                after:absolute
                after:left-0
                after:-bottom-2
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

        {/* MOBILE BUTTON */}

        <button
          onClick={() =>
            setOpen(!open)
          }
          className="
            md:hidden
            text-4xl
            text-[#C89B7B]
          "
        >
          {open ? (
            <HiX />
          ) : (
            <HiMenu />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}

      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-500

          ${
            open
              ? "max-h-96"
              : "max-h-0"
          }
        `}
      >
        <div
          className="
            bg-black/90
            backdrop-blur-xl
            border-t
            border-white/5
            flex
            flex-col
            py-6
          "
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() =>
                setOpen(false)
              }
              className="
                px-8
                py-4
                text-gray-300
                hover:text-[#C89B7B]
                transition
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