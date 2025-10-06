'use client'

import { PAGES } from "@/config/pages.config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU } from "./menu.data";
import { MenuItem } from "./MenuItem";
import { match } from "path-to-regexp";

export function Menu() {
  // console.log(pathname)
  const pathname = usePathname()

  return (
    <nav className="flex gap-6 text-sm text-white">
      {MENU.map(menuItem => {
        return (
          <MenuItem key={menuItem.name}
            menuItem={menuItem}
            isActive={!!match(menuItem.href)(pathname)}
          />
        )
      })}
    </nav>
  )
}
