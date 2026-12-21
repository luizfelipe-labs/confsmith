"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyButton({ text }) {
     const [copied, setCopied] = useState(false);

     async function handleCopy() {
          try {
               await navigator.clipboard.writeText(text);
               setCopied(true);
               setTimeout(() => setCopied(false), 2000);
          } catch {
               // sem permissão de clipboard: não faz nada
          }
     }

     return (
          <button
               type="button"
               onClick={handleCopy}
               className="flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors hover:text-primary"
          >
               {copied ? (
                    <Check className="size-3.5" />
               ) : (
                    <Copy className="size-3.5" />
               )}
               <span className="grid" aria-live="polite">
                    <span
                         className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}
                    >
                         Copiar
                    </span>
                    <span
                         className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}
                    >
                         Copiado!
                    </span>
               </span>
          </button>
     );
}