"use client";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { ISearchUser } from "@/features/user/types";
import { searchUser, tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";

const ChatTipModal = () => {
  const { isOpen, closeModal } = useModal(EModalType.TIP);
  const [isSearching, setIsSearching] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [amount, setAmount] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [selectedUser, setSelectedUser] = useState<ISearchUser | null>(null);
  const [searchResults, setSearchResults] = useState<ISearchUser[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedSearch) {
      handleSearch(debouncedSearch);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearch]);

  const handleSearch = async (query: string) => {
    const response = await searchUser(query);
    if (response.success) {
      const results = Array.isArray(response.data) ? response.data : [];
      const filteredResults = results.filter((user) => user.userId !== me?.id);
      setSearchResults(filteredResults);
      setShowResults(true);
    }
  };

  const handleSelectUser = (user: ISearchUser) => {
    setSelectedUser(user);
    setIsSearching(false);
    setShowResults(false);
  };

  const handleSendTip = () => {
    if (!selectedUser || !amount || !confirmed) return;
    tipUser({
      amount,
      userId: selectedUser.userId,
    }).then((res) => {
      if (res) {
        if (res.success) {
          closeModal();
          setAmount(0);
          setSelectedUser(null);
          setSearchQuery("");
          setIsSearching(true);
        }
      }
    });
  };

  const handleClear = () => {
    setAmount(0);
  };

  const handleSelectedUserClear = () => {
    setSelectedUser(null);
    setSearchQuery("");
    setIsSearching(true);
  };

  const handleTipAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // cant start with 0
    if (e.target.value.startsWith("0")) {
      e.target.value = e.target.value.slice(1);
    }
    setAmount(Number(e.target.value));
  };

  // Close search results when clicking outssteamIde
  useEffect(() => {
    const handleClickOutssteamIde = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (!target.closest(".search-container")) {
        setShowResults(false);

        if (selectedUser && !isSearching) {
          setIsSearching(false);
        }
      }
    };

    document.addEventListener("click", handleClickOutssteamIde);
    return () => document.removeEventListener("click", handleClickOutssteamIde);
  }, [selectedUser, isSearching]);

  return (
    <Modal
      className="md:!w-[25rem]"
      isOpen={isOpen}
      onClose={closeModal}
      title="Send Tip"
    >
      <></>
    </Modal>
  );
};

export { ChatTipModal };
