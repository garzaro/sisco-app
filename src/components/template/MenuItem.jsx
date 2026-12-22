import React from "react"
import { Link } from "react-router-dom"

export default function MenuItem({ label, to, className='', onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`
      block px-4 py-2 items-center text-foreground hover:bg-accent hover:text-accent-foreground
      rounded-full w-32 h-10 border-b border-transparent
      hover:border-red-500 text-center
      ${className}
      `}
    >
      <span>{label}</span>
    </Link>
  )
}

/**
 * 🧠 : deixar o MenuItem mais inteligente
 *
 * Você pode simplificar o uso dele — em vez de precisar passar href manualmente, derive automaticamente o to a partir do label:
 *
 * export default function MenuItem({ label }) {
 *   const path = "/" + label.toLowerCase().replaceAll(" ", "-") replaceAll(/\s+/g, '-')
 *
 *   return (
 *     <Link
 *       to={path}
 *       className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
 *     >
 *       <span>{label}</span>
 *     </Link>
 *   )
 * }
 *
 * **/
