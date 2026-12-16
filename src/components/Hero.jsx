import { Check, ChevronRight, Circle } from "lucide-react";
import Nav from "./Nav";
import RotatingWord from "./RotatingWord";
import TerminalWindow from "./TerminalWindow";
import Link from "next/link";
import About from "./About";

export default function Hero() {
     return (
          <section className="bg-linear-to-bl from-background via-background to-violet-800/10">
               <Nav />
               <div className="xl:flex lg:justify-between lg:px-30 my-3 mb-10">
                    <div className="flex flex-col py-5 gap-5 px-5 lg:px-0">
                         <div className="flex items-center gap-2">
                              <Circle className="fill-primary stroke-0 size-2" />
                              <p className="text-xs font-medium">
                                   GERADOR DE CONFIGURAÇÕES
                              </p>
                         </div>
                         <div className="gap-5 flex flex-col">
                              <div className="w-full lg:max-w-4xl">
                                   <h1 className="text-3xl font-stretch-125% font-semibold md:text-6xl">
                                        Da ideia à configuração, sem decorar{" "}
                                        <RotatingWord className="text-primary" />
                                   </h1>
                              </div>
                              <div className="text-sm md:text-lg text-balance md:max-w-4xl">
                                   <ul className="flex flex-col gap-2">
                                        <li className="flex gap-2 items-center">
                                             <Check className="size-4.5 md:size-6 text-secondary stroke-6 bg-pink-100 dark:bg-slate-700 rounded-full p-1" />{" "}
                                             Roda 100% no navegador
                                        </li>
                                        <li className="flex gap-2 items-center">
                                             <Check className="size-4.5 md:size-6 text-secondary stroke-6 bg-pink-100 dark:bg-slate-700 rounded-full p-1" />{" "}
                                             Sem cadastro, sem servidor
                                        </li>
                                        <li className="flex gap-2 items-center">
                                             <Check className="size-4.5 md:size-6 text-secondary stroke-6 bg-pink-100 dark:bg-slate-700 rounded-full p-1" />{" "}
                                             Tudo local, nada é enviado
                                        </li>
                                   </ul>
                                   <div className="hidden md:flex flex-row mb-5 items-center gap-4 my-10">
                                        <Link
                                             href="/"
                                             className="md:text-3xl bg-linear-to-l from-secondary via-50%  to-primary flex w-fit p-2 items-center text-slate-50 rounded-lg font-semibold hover:scale-95 hover:bg-red-800 transition-transform"
                                        >
                                             Experimentar agora
                                             <ChevronRight />
                                        </Link>
                                        <Link
                                             href="/"
                                             className="text-sm border-b-2 border-zinc-400 p-1 relative after:w-0 after:h-0.5 after:left-0 after:-bottom-0.5 after:absolute after:transition-all after:z-50 after:bg-primary hover:after:w-full hover:scale-97 transition-all duration-1000 after:duration-500"
                                        >
                                             {"</> Ver como funciona"}
                                        </Link>
                                   </div>
                              </div>
                         </div>
                    </div>
                    <div className="flex flex-col mb-5 w-fit justify-center gap-4 mx-5 md:hidden">
                         <Link
                              href="/"
                              className="md:text-3xl bg-linear-to-l from-secondary via-50%  to-primary flex w-fit p-2 items-center text-slate-50 rounded-lg font-semibold hover:scale-95 hover:bg-red-800 transition-transform"
                         >
                              Experimentar agora
                              <ChevronRight />
                         </Link>
                         <Link href="/" className="text-sm">
                              {"</> Ver como funciona"}
                         </Link>
                    </div>
                    <TerminalWindow />
               </div>
               <div className="gap-5 mt-20 font-stretch-125% flex flex-col">
                    <About/> 
               </div>
          </section>
     );
}
