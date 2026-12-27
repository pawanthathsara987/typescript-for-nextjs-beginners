"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Products", href: "/products" },
  { name: "Students", href: "/students" },
  { name: "Contact", href: "/contact" },
  { name: "Login", href: "/login" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-900 text-white p-4">
      <div className="flex flex-wrap gap-6">
        {links.map(link => {
          const isActive = pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(`${link.href}/`));
          return (
            <Link key={link.href} href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"}>
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
