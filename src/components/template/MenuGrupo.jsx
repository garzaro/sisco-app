import React from 'react'
import {ChevronDownIcon} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu.jsx";

export default function MenuGrupo({ label, children, className = '' }) {
    return (
        <div
          className={`
          flex flex-col gap-2 mb-2
          border-b border-border pb-4
          ${ className }
        `}>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="
                  px-4 py-2 items-center text-foreground hover:bg-accent hover:text-accent-foreground
                  rounded-full w-32 h-10 border-b border-transparent
                  hover:border-red-500 text-center
                  inline-flex justify-center gap-2 group">
              {label}
              <ChevronDownIcon
                className="size-4 rotate-[-90deg] transition-transform group-data-[state=open]:rotate-0"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="flex flex-col">
              {children}
            </DropdownMenuContent>
          </DropdownMenu>

          {/*<span className="flex items-center text-zinc-300 font-semibold">*/}
          {/*  {label}*/}
          {/*  <ChevronRightIcon size={18} />*/}
          {/*</span>*/}
          {/*<span>*/}
          {/*  {children}*/}
          {/*</span>*/}
        </div>
    )
}

