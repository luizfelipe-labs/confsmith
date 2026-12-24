import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const STATUS = {
     planned: {
          label: "Planejado",
          className:
               "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
     },
     "in-progress": {
          label: "Em desenvolvimento",
          className:
               "border-primary/30 bg-primary/10 text-pink-700 dark:text-primary",
     },
     available: {
          label: "Disponível",
          className:
               "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
     },
};

const tools = [
     {
          id: "docker",
          image: "/icons/docker.svg",
          brand: "Docker",
          url: "https://www.docker.com",
          name: "Docker",
          file: "Dockerfile",
          status: "planned",
          text: "Vai gerar o Dockerfile: imagem base, portas, volumes e variáveis de ambiente.",
     },
     {
          id: "podman",
          image: "/icons/podman.svg",
          brand: "Podman",
          url: "https://podman.io",
          name: "Podman",
          file: "Dockerfile",
          status: "planned",
          text: "Vai usar o mesmo Dockerfile, para rodar sem daemon e sem precisar de root.",
     },
     {
          id: "qemu-kvm",
          image: "/icons/qemu.svg",
          brand: "QEMU",
          url: "https://www.qemu.org",
          name: "QEMU/KVM",
          file: "comando qemu",
          status: "planned",
          text: "Vai montar o comando do QEMU com aceleração KVM: CPU, memória, disco e rede.",
     },
     {
          id: "make-conf",
          image: "/icons/gentoo-signet.svg",
          brand: "Gentoo",
          url: "https://www.gentoo.org",
          name: "make.conf",
          file: "/etc/portage/make.conf",
          status: "planned",
          text: "Vai gerar CFLAGS, MAKEOPTS e USE flags do Portage, sem decorar a sintaxe.",
     },
];

export default function Resources() {
     return (
          <section
               id="recursos"
               className="flex scroll-mt-20 flex-col gap-8 px-5 pt-10 pb-20 lg:px-30"
          >
               <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs tracking-wide text-foreground/60">
                         {"// o que vem por aí."}
                    </span>
                    <h2 className="text-2xl font-semibold font-stretch-125% md:text-4xl">
                         Ferramentas em{" "}
                         <span className="text-primary">desenvolvimento</span>
                    </h2>
                    <p className="max-w-2xl text-sm text-balance text-foreground/70 md:text-base">
                         Estas são as configurações que o ConfSmith vai gerar.
                         O projeto está no começo, e o status de cada uma
                         aparece aqui.
                    </p>
               </div>

               <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {tools.map((tool) => (
                         <li
                              key={tool.id}
                              className="flex flex-col gap-4 rounded-md border border-foreground/15 bg-foreground/5 p-5"
                         >
                              <div className="flex items-center justify-between gap-2">
                                   <a
                                        href={tool.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Site oficial do ${tool.brand}`}
                                        className="shrink-0 rounded-sm transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                                   >
                                        <Image
                                             src={tool.image}
                                             alt=""
                                             width={32}
                                             height={32}
                                             className="size-8 object-contain"
                                        />
                                   </a>
                                   <span className="truncate font-mono text-xs text-foreground/60">
                                        {tool.file}
                                   </span>
                              </div>

                              <h3 className="text-lg font-semibold">
                                   {tool.name}
                              </h3>
                              <p className="text-sm text-foreground/70">
                                   {tool.text}
                              </p>

                              <span
                                   className={`mt-auto w-fit rounded-md border px-2 py-1 text-xs font-medium ${STATUS[tool.status].className}`}
                              >
                                   {STATUS[tool.status].label}
                              </span>
                         </li>
                    ))}
               </ul>

               <a
                    href="https://github.com/luizfelipe-labs/confsmith"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-auto flex items-center gap-1 rounded-md border border-foreground/15 px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30"
               >
                    Acompanhar no GitHub
                    <ArrowUpRight className="size-4" aria-hidden="true" />
               </a>
          </section>
     );
}