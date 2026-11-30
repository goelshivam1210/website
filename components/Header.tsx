"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Moon, SunMedium } from "lucide-react";
import { Button } from "@/components/ui/button";

function NavItem({
  href,
  children,
  isActive,
}: {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}) {
  const className = `px-3 py-2 rounded-xl transition ${
    isActive
      ? "bg-[#E5E1EE] dark:bg-[#E5E1EE]/30 text-zinc-900 dark:text-zinc-100 font-medium"
      : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
  }`;

  // In-page anchors stay as <a>; app routes use Next Link.
  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function Header({ dark, setDark, mounted }: { dark: boolean; setDark: (v: boolean) => void; mounted: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isProjects = pathname === "/projects" || pathname?.startsWith("/projects/");

  const links = (
    <>
      <NavItem href="/#top">About</NavItem>
      <NavItem href="/#news">News</NavItem>
      <NavItem href="/#research">Research</NavItem>
      <NavItem href="/projects" isActive={isProjects}>Projects</NavItem>
      <NavItem href="/#publications">Publications</NavItem>
      <NavItem href="/#teaching">Teaching</NavItem>
      <NavItem href="/#contact">Contact</NavItem>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#E0E1E9] dark:bg-[#2A3D42] border-b dark:border-zinc-700/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-semibold tracking-tight text-lg">
            Shivam Goel
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {links}
          </nav>
          <div className="flex items-center gap-2">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  const next = !dark;
                  setDark(next);
                  document.documentElement.classList.toggle("dark", next);
                  try {
                    localStorage.setItem("theme", next ? "dark" : "light");
                  } catch {}
                }}
                aria-label="Toggle theme"
              >
                {dark ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            )}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
        {open && (
          <div className="md:hidden pb-3 flex flex-col gap-1 text-sm" onClick={() => setOpen(false)}>
            {links}
          </div>
        )}
      </div>
    </header>
  );
}
