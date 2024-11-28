"use client";
import React from "react";
import { MessageCircle, Shield, AlertTriangle, Ban } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const ChatRulesModal = () => {
  const { openedModals, toggleModal } = useModalContext();

  const chatInfo = {
    title: "Chat Rules",
    description:
      "Ensure a positive and respectful environment for all users. Our chat system is designed to foster meaningful interactions while maintaining community standards. Follow these guidelines to keep conversations constructive and enjoyable for everyone.",
    features: [
      { icon: Shield, text: "24/7 Moderation" },
      { icon: MessageCircle, text: "Safe Environment" },
      { icon: Ban, text: "No-Spam Policy" },
    ],
    categories: [
      {
        name: "General Conduct",
        description: "Basic rules for respectful communication",
        guidelines: "No harassment, spam, or offensive content",
      },
      {
        name: "Scam Prevention",
        description: "Tips to avoid scams and protect your account",
        guidelines: "Do not make trades outside the platform related to tips",
      },
      {
        name: "Support",
        description: "Guidelines for seeking assistance",
        guidelines: "Clear questions, patient communication",
      },
    ],
    rules: [
      "Use appropriate language and maintain respectful communication at all times",
      "Do not share personal information or request private details from others",
      "Avoid spamming, excessive caps, or flooding the chat with repeated messages",
      "Report any suspicious behavior or rule violations to moderators",
    ],
  };

  return (
    <Modal
      isOpen={openedModals.CHAT_RULES_INFO === true}
      onClose={() => toggleModal(EModalType.CHAT_RULES_INFO, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <AlertTriangle className="h-5 w-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{chatInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-6 bg-dark-secondary p-6">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-t">
            {chatInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {chatInfo.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-md bg-dark-main p-2 transition-colors duration-200 hover:bg-gray-secondary"
              >
                <feature.icon className="h-4 w-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Categories */}
        <div className="grid grid-cols-3 gap-3">
          {chatInfo.categories.map((category, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {category.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{category.description}</p>
              <p className="text-xs text-white-b">{category.guidelines}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-light bg-dark-main p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Important Guidelines
          </h4>
          <div className="space-y-2">
            {chatInfo.rules.map((rule, index) => (
              <div key={index} className="group flex items-start gap-2">
                <div className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-main transition-all duration-200 group-hover:bg-gold-main/80" />
                <p className="text-sm text-gray-t transition-colors duration-200 group-hover:text-white-b">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { ChatRulesModal };
