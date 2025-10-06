import type { PropsWithChildren } from "react";
import { ShopMenu } from "./ShopMenu";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:"Shop"
}


export default function layout({ children }: PropsWithChildren<unknown>) {
  return <div className="w-full">
    <h1 className="text-3xl font-bold mb-6">Shop</h1>
    <ShopMenu/>
    {children}
  </div>
}
