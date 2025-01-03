import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";

const CaseHeader = () => {

  return (
    <div className="flex size-full items-center justify-between gap-4 rounded-md bg-dark-secondary p-4">
      <div className="left relative z-10 flex items-center max-md:justify-between">
        <Link href="/cases/" className="relative">
          <Button size={"icon"} variant="secondary" className="relative">
            <ChevronLeft className="size-5" />
          </Button>
        </Link>
      </div>
      <div className="flex">
        <div className="flex flex-col items-center">
          <span className="font-medium capitalize text-foreground">
            Case Opening
          </span>
        </div>
      </div>
      <div className="flex">
        <VolumeSlider
          className="relative w-max"
          buttonSize="size-10"
          left
        />
      </div>
    </div>
  )
}

export default CaseHeader;