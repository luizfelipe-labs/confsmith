import { ArrowUpRight, Check, Circle } from "lucide-react";
import Link from "next/link";
import About from "./About";
import Nav from "./Nav";
import RotatingWord from "./RotatingWord";
import TerminalWindow from "./TerminalWindow";

const REPO_URL = "https://github.com/luizfelipe-labs/confsmith";

const beneficios = [
     "Feito para rodar 100% no navegador",
     "Sem cadastro, sem servidor",
     "Tudo local, nada é enviado",
];

export default function Hero() {
     return (
          <section className="relative bg-linear-to-bl from-background via-background to-violet-800/10">
               <Nav />

               <div className="mt-3 mb-10 lg:px-30 xl:flex xl:justify-between">
                    <div className="flex flex-col gap-5 px-5 py-5 lg:px-0">
                         <div className="flex flex-wrap items-center gap-2">
                              <Circle className="size-2 fill-primary stroke-0" />
                              <p className="text-xs font-medium uppercase">
                                   Gerador de configurações
                              </p>
                              <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                   Em desenvolvimento
                              </span>
                         </div>

                         <div className="flex flex-col gap-5">
                              <div className="w-full lg:max-w-4xl">
                                   <h1 className="text-3xl font-semibold font-stretch-125% md:text-6xl">
                                        Da ideia à configuração, sem decorar{" "}
                                        <RotatingWord className="text-secondary" />
                                   </h1>
                              </div>

                              <div className="text-sm text-balance md:text-lg lg:max-w-4xl">
                                   <ul className="flex flex-col gap-2">
                                        {beneficios.map((texto) => (
                                             <li
                                                  key={texto}
                                                  className="flex items-center gap-2"
                                             >
                                                  <Check className="size-4.5 rounded-full bg-pink-100 stroke-6 p-1 text-secondary md:size-6 dark:bg-slate-700" />
                                                  {texto}
                                             </li>
                                        ))}
                                   </ul>

                                   <div className="mt-5 flex flex-col items-start gap-4 md:mt-10 md:mb-5 md:flex-row md:items-center">
                                        <a
                                             href={REPO_URL}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             className="flex w-fit items-center rounded-lg bg-linear-to-l from-secondary via-100% via-foreground dark:via-background to-foreground dark:to-background p-2 text-base font-semibold text-slate-50 transition-transform hover:scale-[0.98] md:text-3xl"
                                        >
                                             Acompanhar no GitHub
                                             <ArrowUpRight />
                                        </a>
                                        <Link
                                             href="#how-it-works"
                                             className="relative border-b-2 border-zinc-400 p-1 text-sm transition-all duration-1000 hover:scale-97 after:absolute after:-bottom-0.5 after:left-0 after:z-50 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-500 hover:after:w-full"
                                        >
                                             {"</> Ver como vai funcionar"}
                                        </Link>
                                   </div>
                              </div>
                         </div>
                    </div>

                    <TerminalWindow />
               </div>

               <div className="mt-20">
                    <About />
               </div>

               <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-background"
               />
          </section>
     );
}