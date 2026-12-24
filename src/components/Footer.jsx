import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";

const REPO_URL = "https://github.com/luizfelipe-labs/confsmith";
const GITHUB_URL = "https://github.com/luizfelipe-labs";
const LINKEDIN_URL = "https://www.linkedin.com/in/";

const columns = [
     {
          title: "Projeto",
          links: [
               { label: "Como funciona", href: "#how-it-works" },
               { label: "Ferramentas", href: "#recursos" },
               { label: "Código do projeto", href: REPO_URL, external: true },
          ],
     },
     {
          title: "Ferramentas",
          hideOnMobile: true,
          links: [
               { label: "Docker", href: "https://www.docker.com", external: true },
               { label: "Podman", href: "https://podman.io", external: true },
               { label: "QEMU/KVM", href: "https://www.qemu.org", external: true },
               { label: "Gentoo", href: "https://www.gentoo.org", external: true },
          ],
     },
];

const socials = [
     { label: "GitHub", href: GITHUB_URL, icon: "/icons/github.svg" },
     { label: "LinkedIn", href: LINKEDIN_URL, icon: "/icons/linkedin.svg" },
];

const linkClass =
     "rounded-sm text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const iconLinkClass =
     "block rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function Footer() {
     return (
          <footer className="border-t border-foreground/10 bg-zinc-100 px-5 pt-8 pb-6 md:pt-12 md:pb-8 lg:px-30 dark:bg-black/40">
               <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-10">
                    <div className="col-span-2 flex max-w-sm flex-col gap-3 md:col-span-1 md:gap-4">
                         <Logo
                              className="h-4 w-auto md:h-5"
                              cursorClassName="fill-foreground"
                              animated={false}
                         />
                         <p className="text-sm text-foreground/70">
                              Gerador de configurações para Docker, Podman,
                              QEMU/KVM e make.conf. Roda no navegador, sem
                              enviar nada para servidor.
                         </p>
                         <span className="w-fit rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-pink-700 dark:text-primary">
                              Em desenvolvimento
                         </span>
                    </div>

                    {columns.map((column) => (
                         <nav
                              key={column.title}
                              aria-label={column.title}
                              className={
                                   column.hideOnMobile ? "hidden md:block" : ""
                              }
                         >
                              <h2 className="mb-3 font-mono text-xs tracking-wide text-foreground/60 uppercase md:mb-4">
                                   {column.title}
                              </h2>
                              <ul className="flex flex-col gap-2 md:gap-3">
                                   {column.links.map((link) => (
                                        <li key={link.label}>
                                             {link.external ? (
                                                  <a
                                                       href={link.href}
                                                       target="_blank"
                                                       rel="noopener noreferrer"
                                                       className={linkClass}
                                                  >
                                                       {link.label}
                                                  </a>
                                             ) : (
                                                  <Link
                                                       href={link.href}
                                                       className={linkClass}
                                                  >
                                                       {link.label}
                                                  </Link>
                                             )}
                                        </li>
                                   ))}
                              </ul>
                         </nav>
                    ))}

                    <nav aria-label="Contato">
                         <h2 className="mb-3 font-mono text-xs tracking-wide text-foreground/60 uppercase md:mb-4">
                              Contato
                         </h2>
                         <ul className="flex items-center gap-4">
                              {socials.map((social) => (
                                   <li key={social.label}>
                                        <a
                                             href={social.href}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             aria-label={social.label}
                                             className={iconLinkClass}
                                        >
                                             <Image
                                                  src={social.icon}
                                                  alt=""
                                                  width={20}
                                                  height={20}
                                                  className="size-5 dark:invert"
                                             />
                                        </a>
                                   </li>
                              ))}
                         </ul>
                    </nav>
               </div>

               <div className="mt-8 flex flex-col gap-1 border-t border-foreground/10 pt-5 text-xs text-foreground/60 md:mt-10 md:flex-row md:items-center md:justify-between md:pt-6">
                    <span>© {new Date().getFullYear()} ConfSmith</span>
                    <span className="font-mono">
                         {"// feito com Next.js e Tailwind"}
                    </span>
               </div>
          </footer>
     );
}