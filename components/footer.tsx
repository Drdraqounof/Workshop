import Link from "next/link"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/about-us", label: "About Us" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact Us" },
]

export function Footer() {
  return (
    <footer className="bg-[#8cbfc6] py-8 px-4 border-t-4 border-[#2d7a8c]">
      <div className="container mx-auto">
        <nav className="flex items-center justify-center gap-8 flex-wrap">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-800 font-medium hover:text-[#2d7a8c] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
