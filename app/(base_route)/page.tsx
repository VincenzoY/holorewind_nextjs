"use client"

import Button from "@/components/GenericComponents/Button/Button";
import MainLogo from "@/components/Icons/MainLogo/MainLogo";
import { PrivacyPolicyFooter } from "@/components/RewindComponents/Drawers/PrivacyPolicyDrawer/PrivacyPolicyDrawer";
import { getCurrentRewindYear } from "@/lib/utils/utils";
import Link from "next/link";
import Image from "next/image";
import Backrgound from "@/public/2026/background.jpg"

export default function Page() {
  return (
    <div className="w-full flex items-center justify-center h-dvh relative">
      <div className="flex flex-col items-center w-full gap-4">
        <Link href="/create-rewind">
          <Button>Create Your {getCurrentRewindYear()} Rewind</Button>
        </Link>
      </div>
      <PrivacyPolicyFooter />
      <BackgroundImage />
    </div>
  )
}

const BackgroundImage = () => {
  return (
    <Image
      src={Backrgound}
      alt="Background image"
      priority
      className="
        fixed top-1/2 -translate-y-1/2 max-w-none h-auto -z-10 bg-black
        w-[max(200vw,177.78vh)] left-[calc(50vw_-_0.75*max(200vw,177.78vh))]
        md:inset-0 md:translate-y-0 md:w-full md:h-full md:object-cover md:object-right
      "
    />
  )
}
