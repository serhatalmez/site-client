"use client";

import React from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";

export default function CreateAffiliateBranding({
  isOpen,
  closeModal,
  code,
}: {
  isOpen: boolean;
  closeModal: () => void;
  code: string | null;
}) {
  if (code === null) return null;

  const loadScript = (src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script ${src}`));
      document.body.appendChild(script);
    });
  };

  const handleDownload = async () => {
    try {
      await loadScript(
        "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",
      );
      await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
      );

      const html2canvas = window.html2canvas;
      const JSZip = window.JSZip;

      if (!html2canvas || !JSZip) {
        alert("Required libraries failed to load.");
        return;
      }

      const wrappers = document.querySelectorAll(".capture-wrapper");
      const zip = new JSZip();

      const canvasPromises = Array.from(wrappers).map(
        async (wrapper, index) => {
          const overlay = wrapper.querySelector(
            "div[style*='position: absolute']",
          ) as HTMLElement;

          const originalTop = overlay?.style.top;

          if (overlay) {
            overlay.style.top = `calc(${originalTop} - 9px)`;
          }

          const canvas = await html2canvas(wrapper, {
            scale: 4,
            backgroundColor: "transparent",
          });

          if (overlay) {
            overlay.style.top = originalTop || "";
          }

          const dataUrl = canvas.toDataURL("image/png");
          const base64 = dataUrl.split(",")[1];
          zip.file(`csgold-affiliates-brand-${index + 1}.png`, base64, {
            base64: true,
          });
        },
      );

      await Promise.all(canvasPromises);

      const blob = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "csgold-affiliates.zip";
      link.click();

      URL.revokeObjectURL(link.href);
    } catch (error) {
      toast.error("An error occurred. Contact support if the issue persists.");
    }
  };

  return (
    <Modal
      className="min-h-[70vh] min-w-[70vw] [background-image:radial-gradient(50%_100%_at_50%_0%,_#4a5c75_0%,_#111218_100%)]"
      isOpen={isOpen}
      onClose={closeModal}
      disableXButton
    >
      <div className="absolute top-8 -ml-6 flex h-[66%] w-full flex-col items-center justify-center overflow-hidden px-6">
        <div className="flex size-full items-center justify-center gap-4 p-2">
          {/* 9:16 Image */}
          <div className="capture-wrapper relative w-[25vh] ">
            <img
              src="/create-affiliate-banner/clean-slate/9_16.png"
              alt="9_16"
              width={1080}
              height={1920}
            />
            <div
              style={{
                top: "78.8%",
                left: "10%",
                position: "absolute",
                color: "white",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              {code}
            </div>
          </div>

          {/* 16:9 Image */}
          <div className="capture-wrapper relative w-[25vh]">
            <img
              src="/create-affiliate-banner/clean-slate/16_9.png"
              alt="16_9"
              width={1920}
              height={1080}
            />
            <div
              style={{
                top: "50.5%",
                left: "8.5%",
                position: "absolute",
                color: "white",
                fontSize: "1rem",
                fontWeight: "bold",
              }}
            >
              {code}
            </div>
          </div>

          {/* 1:1 Image */}
          <div className="capture-wrapper relative w-[25vh]">
            <img
              src="/create-affiliate-banner/clean-slate/1_1.png"
              alt="1_1"
              width={1080}
              height={1080}
            />
            <div
              className="absolute text-xl font-bold text-white"
              style={{
                top: "67.5%",
                left: "14%",
                position: "absolute",
                color: "white",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              {code}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24  left-0 flex w-full items-center justify-center gap-2 text-xl text-white">
        Current code:{" "}
        <span className="text-center text-xl font-bold text-white">{code}</span>
      </div>

      <div className="absolute bottom-14 left-0  flex w-full items-center justify-center">
        <Button
          className="absolute flex items-center justify-center"
          id="download"
          onClick={handleDownload}
        >
          Download All
        </Button>
      </div>
    </Modal>
  );
}
