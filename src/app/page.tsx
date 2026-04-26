"use client";
import Maintenance from "@/icons/maintenance.svg";
export default function Home() {
  return (
    <div className="main-padding items-center justify-center flex w-full flex-col gap-4 mt-16 z-50">
      <div className="flex flex-col items-center gap-4">
        <Maintenance className="size-6 text-light-1" />
        <p className="text-light-1">Site Under Maintenance</p>
        <p className="text-light-4">Cashier is still operational</p>
      </div>
    </div>
  );
}
