import { PAGES } from "@/config/pages.config"
import type { Metadata } from "next"
import { ProfileFake } from "./ProfileFake"

export const metadata : Metadata = {
  title:"ProfileFake"
}
export default function page() {

  return (
    <ProfileFake/>
  )
}
