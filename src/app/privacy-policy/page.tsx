import type { Metadata } from "next";
import React from "react";

import { policyMatters } from "@/app/privacy-policy/constants/matters";
import { Icons } from "@/constants/icons";

export const metadata: Metadata = {
  title: "Privacy Policy | CSGOLD - Your Data Security Matters",
  description:
    "Learn how CSGOLD protects your privacy and secures your data. Our comprehensive privacy policy details data collection, usage, security measures, and your rights as a user.",
  keywords:
    "CSGOLD privacy policy, user data protection, gaming privacy, secure platform, data security",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/privacy",
    siteName: "CSGOLD",
    title: "Privacy Policy | CSGOLD - Your Data Security Matters",
    description:
      "Read about how CSGOLD protects your privacy and ensures a secure gaming experience. Transparent data practices for our trusted gaming community.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://csgold.gg/privacy",
  },
};

function PrivacyPolicy() {
  return (
    <div className="main-padding w-full p-8 text-white">
      <div className="mb-4 flex items-center gap-2.5 text-white">
        <Icons.Info className="size-5 text-gold-main" />
        <span className="text-xl">Privacy Policy</span>
      </div>
      <h6 className="text-lg font-bold text-gold-main">Consent</h6>
      <p>
        By accessing and using our Website, you consent to the collection and
        use of your information as outlined in this Privacy Policy. If you do
        not agree with our policies and practices, please refrain from using our
        Website.
      </p>

      {policyMatters.map((policyMatter, index) => (
        <div className="mb-4" key={`tos-matter-${index}`}>
          <h6 className="mb-2 text-lg font-bold text-gold-main">
            {index + 1}. {policyMatter.title}
          </h6>
          <p dangerouslySetInnerHTML={{ __html: policyMatter.explanation }} />
        </div>
      ))}
    </div>
  );
}

export default PrivacyPolicy;
