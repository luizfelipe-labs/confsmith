"use client";

import { useState, useEffect } from "react";

const files = [
     { dir: "~", cmd: "cd Projects", content: "" },
     { dir: "~/Projects", cmd: "ls", content: "meu-site  blog  api" },
     { dir: "~/Projects", cmd: "cd meu-site", content: "" },
     { dir: "~/Projects/meu-site", cmd: "ls", content: "Dockerfile" },
     {
          dir: "~/Projects/meu-site",
          cmd: "cat Dockerfile",
          content: [
               "FROM alpine:3.20",
               "RUN apk add --no-cache nginx",
               "COPY index.html /usr/share/nginx/html/",
               "EXPOSE 80",
               'CMD ["nginx", "-g", "daemon off;"]',
          ].join("\n"),
     },
];

export default function TerminalLoop() {
     const [typed, setTyped] = useState(0);
     const [index, setIndex] = useState(0);

     const current = files[index];
     const next = files[(index + 1) % files.length];
     const showContent = typed >= current.cmd.length;

     useEffect(() => {
          if (showContent) {
               const t = setTimeout(() => {
                    setIndex((index + 1) % files.length);
                    setTyped(0);
               }, 1500);
               return () => clearTimeout(t);
          }

          const t = setTimeout(() => setTyped(typed + 1), 150);
          return () => clearTimeout(t);
     }, [typed, index, showContent]);

     return (
          <div className="font-mono whitespace-pre">
               {files.slice(0, index).map((f, i) => (
                    <div key={i}>
                         <div>
                              guest@Mac {f.dir} % {f.cmd}
                         </div>
                         {f.content && <div>{f.content}</div>}
                    </div>
               ))}

               <div>
                    guest@Mac {current.dir} % {current.cmd.slice(0, typed)}
               </div>
               {showContent && current.content && <div>{current.content}</div>}
               {showContent && <div>guest@Mac {next.dir} %</div>}
          </div>
     );
}
