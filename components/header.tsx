"use client"

import Link from "next/link"
import Image from "next/image"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/about-us", label: "About Us" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact Us" },
]

function WorkshopLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/new-workshop-logo.png"
      alt="Workshop School Logo"
      width={120}
      height={48}
      className={`${className} object-contain`}
      priority
    />
  )
}

export function Header() {
  return (
    <header className="bg-[#8cbfc6] py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex-shrink-0 group">
          <WorkshopLogo className="h-12 w-auto transition-transform duration-200 group-hover:scale-105" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white font-medium hover:text-white/80 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
