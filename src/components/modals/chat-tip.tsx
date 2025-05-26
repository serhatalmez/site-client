"use client";
import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { ISearchUser } from "@/features/user/types";
import { searchUser, tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import Search from "@/icons/search.svg";

import { Label } from "../ui/label";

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
      <div className="flex size-full flex-col">
        <div className="flex w-full flex-col">
          <div className="flex flex-col gap-3">
            <Label>Select User</Label>

            <div className="flex flex-row gap-3">
              <div className="flex !max-h-10 flex-1 items-center justify-between rounded bg-dark-2 p-3 shadow-dark-2-box">
                {selectedUser ? (
                  <div className="flex items-center gap-3">
                    <Image
                      src={selectedUser.avatar}
                      alt="User avatar"
                      width={32}
                      height={32}
                      className="size-6 rounded-full"
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-normal text-white">
                        {selectedUser.username}
                      </span>
                      <span className="text-gray-t text-xs font-normal text-foreground">
                        ({selectedUser.steamId})
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <Search className="mx-1 size-6 text-foreground" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      variant="transparent"
                      placeholder="Search by Username or SID*"
                      type="text"
                    />
                  </>
                )}
                <Button variant="ghost" onClick={handleSelectedUserClear}>
                  Clear
                </Button>
              </div>
            </div>
          </div>

          <div className="relative flex w-full flex-col px-6">
            {showResults && searchResults.length > 0 && (
              <div className="absolute left-0 z-10 w-full rounded-md border border-dark-1 bg-dark-2">
                {searchResults.map((user) => (
                  <div
                    key={user.userId}
                    className="flex cursor-pointer items-center gap-3 px-3 py-2"
                    onClick={() => handleSelectUser(user)}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={user.avatar}
                        alt="User avatar"
                        width={32}
                        height={32}
                        className="size-8 rounded-full"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-normal text-white">
                          {user.username}
                        </span>
                        <span className="text-gray-t text-xs font-normal">
                          {user.steamId}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Amount Input */}
          <div className="mt-3 flex flex-col gap-3">
            <Label>Tip Amount</Label>

            <div className="flex flex-row gap-3">
              <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-2 p-3 shadow-dark-2-box">
                <Coin className="size-6 text-yellow-2" />
                <Input
                  value={amount}
                  onChange={handleTipAmountChange}
                  variant="transparent"
                  placeholder="Type amount"
                  type="number"
                  min="0"
                />
                <Button variant="ghost" onClick={handleClear}>
                  Clear
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-3 flex">
            <label className="text-sm font-normal text-foreground">
              *¹ SteamID is the safest way to verify the recipient.
            </label>
          </div>
          {/* Confirmation Checkbox */}
          <div className="mt-3 flex items-start gap-2">
            <Checkbox
              checked={confirmed}
              onChange={setConfirmed}
              className={
                "cursor-pointer- size-6 min-h-6 min-w-6 rounded bg-dark-1 p-1 ring-1 ring-inset ring-white/15"
              }
            >
              {confirmed && <CheckIcon className="size-4 fill-black" />}
            </Checkbox>
            <label className="text-xs font-normal text-foreground">
              I confirm that I&apos;ve verified the SteamID of the recipient. I
              understand that users can have similar names and profile pictures.
            </label>
          </div>

          {/* Send Button */}
          <Button
            className="mt-3"
            onClick={handleSendTip}
            disabled={!selectedUser || !amount || !confirmed}
          >
            Send Tip
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { ChatTipModal };
