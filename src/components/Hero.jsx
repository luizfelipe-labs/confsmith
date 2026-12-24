import { ArrowUpRight, Check, Circle } from "lucide-react";
import Link from "next/link";
import RotatingWord from "./RotatingWord";
import TerminalWindow from "./TerminalWindow";

const REPO_URL = "https://github.com/luizfelipe-labs/confsmith";

const beneficios = [
     "Feito para rodar 100% no navegador",
     "Sem cadastro, sem servidor",
     "Tudo local, nada é enviado",
];

const focusRing =
     "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function Hero() {
     return (
          <section className="relative bg-linear-to-bl from-background via-background to-primary/10 pt-3 pb-20">
               <div className="lg:px-30 xl:flex xl:justify-between">
                    <div className="flex flex-col gap-5 px-5 py-5 lg:px-0">
                         <div className="flex flex-wrap items-center gap-2">
                              <Circle
                                   aria-hidden="true"
                                   className="size-2 fill-primary stroke-0"
                              />
                              <p className="text-xs font-medium uppercase">
                                   Gerador de configurações
                              </p>
                              <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-pink-700 dark:text-primary">
                                   Em desenvolvimento
                              </span>
                         </div>

                         <div className="flex flex-col gap-5">
                              <div className="w-full lg:max-w-4xl">
                                   <h1 className="text-3xl font-semibold font-stretch-125% md:text-6xl">
                                        Da ideia à configuração, sem decorar{" "}
                                        <RotatingWord className="text-primary" />
                                   </h1>
                              </div>

                              <div className="text-sm text-balance md:text-lg lg:max-w-4xl">
                                   <ul className="flex flex-col gap-2">
                                        {beneficios.map((texto) => (
                                             <li
                                                  key={texto}
                                                  className="flex items-center gap-2"
                                             >
                                                  <Check
                                                       aria-hidden="true"
                                                       className="size-4.5 shrink-0 rounded-full bg-primary/15 stroke-6 p-1 text-primary md:size-6"
                                                  />
                                                  {texto}
                                             </li>
                                        ))}
                                   </ul>

                                   <div className="mt-5 flex flex-col items-start gap-4 md:mt-10 md:mb-5 md:flex-row md:items-center">
                                        <a
                                             href={REPO_URL}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             className={`flex w-fit items-center gap-1 rounded-lg bg-linear-to-t from-primary to-foreground to-20% px-3 py-2 text-sm font-medium text-background transition-transform hover:scale-[0.98] md:px-4 md:py-3 md:text-2xl ${focusRing}`}
                                        >
                                             Acompanhar no GitHub
                                             <ArrowUpRight
                                                  aria-hidden="true"
                                                  className="size-4 md:size-6"
                                             />
                                             <span className="sr-only">
                                                  (abre em nova aba)
                                             </span>
                                        </a>
                                        <Link
                                             href="#how-it-works"
                                             className={`relative block border-b-2 border-zinc-400 px-1 py-2 text-sm transition-colors duration-300 hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100 ${focusRing}`}
                                        >
                                             {"</> Ver como vai funcionar"}
                                        </Link>
                                   </div>
                              </div>
                         </div>
                    </div>

                    <TerminalWindow />
               </div>

               <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-background"
               />
          </section>
     );
}