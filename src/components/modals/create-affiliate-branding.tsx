"use client";

import { Trans } from "@lingui/react/macro";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

export default function CreateAffiliateBranding() {
  const { isOpen, closeModal, data } = useModal(
    EModalType.CREATE_AFFILIATE_BRANDING,
  );
  const code = data?.code;

  if (!isOpen || code === null) return null;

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
            onclone: (clonedDoc: Document) => {
              // html2canvas can't parse lab()/oklch()/oklab()/lch() color functions from Tailwind v4.
              // Replace them with "transparent" in all CSS text so html2canvas never sees them.
              const colorFnRegex = /\b(?:lab|oklch|oklab|lch)\([^)]*\)/g;

              // Fix inline <style> tags
              clonedDoc.querySelectorAll("style").forEach((style) => {
                if (colorFnRegex.test(style.textContent || "")) {
                  style.textContent = (style.textContent || "").replace(
                    colorFnRegex,
                    "transparent",
                  );
                }
              });

              // Fix <link> stylesheets by converting to inline <style> with replacements
              clonedDoc
                .querySelectorAll('link[rel="stylesheet"]')
                .forEach((link) => {
                  try {
                    const sheet = Array.from(clonedDoc.styleSheets).find(
                      (s) => s.ownerNode === link,
                    );
                    if (!sheet) return;
                    let cssText = "";
                    for (const rule of Array.from(sheet.cssRules)) {
                      cssText += rule.cssText + "\n";
                    }
                    if (colorFnRegex.test(cssText)) {
                      cssText = cssText.replace(colorFnRegex, "transparent");
                    }
                    const inlineStyle = clonedDoc.createElement("style");
                    inlineStyle.textContent = cssText;
                    link.parentNode?.insertBefore(inlineStyle, link);
                    link.remove();
                  } catch {
                    // Cross-origin sheets can't be read — leave them as-is
                  }
                });
            },
          });

          if (overlay) {
            overlay.style.top = originalTop || "";
          }

          const dataUrl = canvas.toDataURL("image/png");
          const base64 = dataUrl.split(",")[1];
          zip.file(`csgodiamonds-affiliates-brand-${index + 1}.png`, base64, {
            base64: true,
          });
        },
      );

      await Promise.all(canvasPromises);

      const blob = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "csgodiamonds-affiliates.zip";
      link.click();

      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Error generating images:", error);
      toast.error("An error occurred. Contact support if the issue persists.");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Affiliate Branding"
    >
      <div className="flex h-full items-stretch justify-center gap-10">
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
              position: "absolute",
              top: "66.89%",
              left: "45%",
              width: "54.54%",
              height: "9.18%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "1.5rem",
              fontWeight: "bold",
            }}
          >
            {code}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between">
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
                position: "absolute",
                top: "63%",
                left: "34.34%",
                width: "31.36%",
                height: "16.68%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "0.75rem",
                fontWeight: "bold",
              }}
            >
              {code}
            </div>
          </div>

          {/* 1:1 Image */}
          <div className="capture-wrapper relative w-[25vh] ">
            <img
              src="/create-affiliate-banner/clean-slate/1_1.png"
              alt="1_1"
              width={1080}
              height={1080}
            />
            <div
              style={{
                position: "absolute",
                top: "62.15%",
                left: "38.8%",
                width: "55.75%",
                height: "16.68%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              {code}
            </div>
          </div>
        </div>
      </div>

      <Button
        className="mt-6 flex w-full items-center justify-center"
        size="lg"
        variant="secondary"
        onClick={handleDownload}
      >
        <Trans id="affiliate.branding.download_all">Download All</Trans>
      </Button>
    </Modal>
  );
}
