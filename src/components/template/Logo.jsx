import React from 'react'
export default function Logo({ className }) {
  return (
    <>
      {/*space-x-2 - espacamento*/}
      {/*<div className={`flex items-center gap-2 ${className}`}>*/}
      {/*   <img src="/sisco-blue.png" alt="Logo" className="h-1/12 w-44 rounded-full" />*/}
      {/*  <div></div>*/}
      {/*</div>*/}

      {/**logo**/}
      <div className={`flex min-w-0 shrink items-center gap-1 sm:gap-2 ${className}`}>
        <div className="size-8 shrink-0 bg-linear-to-br lg:size-10 from-blue-900 to-blue-700 rounded flex items-center
         justify-center"
        >
          <span className="text-primary-foreground font-bold text-sm lg:text-lg" style={{ fontFamily: "Poppins" }}>
            SCE
          </span>
        </div>
        <span className="whitespace-nowrap font-bold text-foreground text-xs sm:text-sm lg:text-lg" style={{ fontFamily: "Poppins" }}>
          Sistema Consulta Escola
        </span>
      </div>
    </>
  )
}
