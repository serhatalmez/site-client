import type { Metadata } from "next";
import React from "react";

import ProfileTabs from "./components/tabs";



export default async function ProfilePage() {
  return (
    <div className="main-padding size-full">
      <ProfileTabs />
    </div>
  );
}
