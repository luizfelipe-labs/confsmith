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
               className="sticky top-0 z-50 flex items-center justify-between border-b border-foreground/10 bg-background/80 px-5 py-3 backdrop-blur-md md:px-10 md:py-5 md:text-2xl"
          >
               <div className="flex items-center gap-15 text-base">
                    <Logo className="h-4 w-auto md:h-auto md:w-40" />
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
                              className="size-8 rounded-full p-1 transition-colors duration-350 hover:bg-violet-200 md:size-9 dark:invert dark:hover:bg-white"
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