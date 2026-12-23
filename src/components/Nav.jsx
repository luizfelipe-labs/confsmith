import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";

const links = [
     { href: "#recursos", label: "Ferramentas" },
     { href: "#how-it-works", label: "Como funciona" },
];

export default function Nav() {
     return (
          <nav
               aria-label="Principal"
               className="sticky top-0 z-50 flex items-center justify-between border-b border-foreground/10 bg-background/80 p-5 backdrop-blur-md md:px-10 md:text-2xl"
          >
               <div className="flex items-center gap-15 text-base">
                    <Logo className="h-auto md:w-40" />
                    <ul className="hidden gap-6 font-medium lg:flex">
                         {links.map((link) => (
                              <li key={link.href}>
                                   <Link
                                        href={link.href}
                                        className="relative block py-1 transition-colors hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
                                   >
                                        {link.label}
                                   </Link>
                              </li>
                         ))}
                    </ul>
               </div>

               <div className="flex gap-2 md:gap-7">
                    <Link
                         href="/"
                         className="group flex items-center rounded-lg border bg-zinc-900 px-2 text-violet-50 transition-colors duration-300 hover:bg-zinc-400 md:px-3 md:py-1 dark:bg-slate-200 dark:text-background"
                    >
                         <span className="text-sm font-semibold md:text-2xl">
                              Editor
                         </span>
                         <ChevronRight className="size-4 stroke-4 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                    <a
                         href="https://github.com/luizfelipe-labs/confsmith"
                         target="_blank"
                         rel="noreferrer noopener"
                    >
                         <Image
                              src="/icons/github.svg"
                              width={35}
                              height={35}
                              alt=""
                              className="rounded-full p-1 transition-colors duration-350 hover:bg-violet-200 dark:invert dark:hover:bg-white"
                         />
                         <span className="sr-only">
                              Repositório do ConfSmith no GitHub (abre em nova
                              aba)
                         </span>
                    </a>
               </div>
          </nav>
     );
}