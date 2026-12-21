import CopyButton from "./CopyButton";

const steps = [
     {
          id: 1,
          title: "Escolha a ferramenta",
          text: "Docker, Podman, QEMU/KVM ou make.conf.",
     },
     {
          id: 2,
          title: "Ajuste só o que importa",
          text: "Imagem base, portas, volumes e variáveis de ambiente. O resto já vem com valor padrão.",
     },
     {
          id: 3,
          title: "Copie o arquivo",
          text: "Texto puro, gerado no seu navegador, sem enviar nada.",
     },
];

const dockerfile = [
     { text: "# imagem base", comment: true },
     { text: "FROM node:22-alpine" },
     { text: "WORKDIR /app" },
     { text: "" },
     { text: "# dependências", comment: true },
     { text: "COPY package*.json ./" },
     { text: "RUN npm ci" },
     { text: "" },
     { text: "# código e build", comment: true },
     { text: "COPY . ." },
     { text: "RUN npm run build" },
     { text: "EXPOSE 3000" },
     { text: 'CMD ["npm", "start"]' },
];

const keywords = ["FROM", "WORKDIR", "COPY", "RUN", "EXPOSE", "CMD"];

function Line({ line }) {
     if (line.comment) {
          return <span className="text-foreground/60 italic">{line.text}</span>;
     }

     const [first, ...rest] = line.text.split(" ");

     if (keywords.includes(first)) {
          return (
               <>
                    <span className="font-semibold text-secondary">
                         {first}
                    </span>{" "}
                    {rest.join(" ")}
               </>
          );
     }

     return <>{line.text}</>;
}

export default function About() {
     return (
          <section
               id="how-it-works"
               className="flex scroll-mt-20 flex-col gap-8 px-5 pb-20 lg:px-30"
          >
               <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs tracking-wide text-foreground/60">
                         {"// menos complexidade. mais controle."}
                    </span>
                    <h2 className="text-2xl font-semibold font-stretch-125% md:text-4xl">
                         Infraestrutura visual,{" "}
                         <span className="text-primary">código de verdade</span>
                    </h2>
                    <p className="max-w-2xl text-sm text-balance text-foreground/70 md:text-base">
                         A ideia é dar velocidade sem abrir mão de entender o
                         que está sendo gerado.
                    </p>
               </div>

               <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
                    <div className="flex flex-col gap-4">
                         <p className="font-mono text-xs text-foreground/60">
                              {"// como vai funcionar"}
                         </p>
                         <ol className="flex flex-col border-b border-foreground/10">
                              {steps.map((step) => (
                                   <li
                                        key={step.id}
                                        className="flex gap-4 border-t border-foreground/10 py-4"
                                   >
                                        <span className="pt-0.5 font-mono text-xs text-foreground/50">
                                             0{step.id}
                                        </span>
                                        <div className="flex flex-col gap-1">
                                             <h3 className="font-medium">
                                                  {step.title}
                                             </h3>
                                             <p className="text-sm text-foreground/70">
                                                  {step.text}
                                             </p>
                                        </div>
                                   </li>
                              ))}
                         </ol>
                    </div>

                    <div className="overflow-hidden rounded-md border border-foreground/15 bg-foreground/5">
                         <div className="flex items-center justify-between gap-3 border-b border-foreground/10 px-3 py-2 font-mono text-xs text-foreground/60">
                              <span>Dockerfile</span>
                              <div className="flex items-center gap-3">
                                   <span className="hidden whitespace-nowrap sm:inline">
                                        exemplo
                                   </span>
                                   <CopyButton
                                        text={dockerfile
                                             .map((l) => l.text)
                                             .join("\n")}
                                   />
                              </div>
                         </div>
                         <pre className="overflow-x-auto py-3 font-mono text-xs leading-relaxed md:text-sm">
                              <code>
                                   {dockerfile.map((line, i) => (
                                        <span key={i} className="flex">
                                             <span className="w-9 shrink-0 pr-3 text-right text-foreground/40 select-none">
                                                  {i + 1}
                                             </span>
                                             <span className="whitespace-pre">
                                                  <Line line={line} />
                                             </span>
                                        </span>
                                   ))}
                              </code>
                         </pre>
                    </div>
               </div>
          </section>
     );
}