"use client";

import React from "react";

export default function PulseIframe() {
  return (
    <div className="flex size-full min-h-[450px] items-center justify-center">
      <iframe
        src="https://pulsegiftcards.com/flow/386092?source=csgold.bet"
        allow="accelerometer; autoplay; camera; encrypted-media; gyroscope; payment; clipboard-read; clipboard-write"
        width="100%"
        height="100%"
        style={{ border: "none", borderRadius: "16px", minHeight: "450px" }}
      />
    </div>
  );
}
