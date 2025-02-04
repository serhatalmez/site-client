"use client";
import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { Gift } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useAppStore } from "@/features/app/store";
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
  const [debouncedSearch] = useDebounce(searchQuery, 300);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  useEffect(() => {
    if (debouncedSearch) {
      handleSearch(debouncedSearch);
    } else {
      setSearchResults([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const handleSearch = async (query: string) => {
    const response = await searchUser(query);

    if (response.success) {
      const results = Array.isArray(response.data) ? response.data : [];
      const filteredResults = results.filter((user) => user.userId !== me?.id);
      setSearchResults(filteredResults);
    }
  };

  const handleSelectUser = (user: ISearchUser) => {
    setSelectedUser(user);
    setIsSearching(false);
    setShowResults(false);
  };

  const handleSearchBarClick = () => {
    if (!isSearching) {
      setIsSearching(true);
      setSearchQuery("");
    }
  };

  const handleSendTip = () => {
    if (!selectedUser || !amount || !confirmed) return;
    tipUser(Number(amount), selectedUser.userId);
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
    <div className="fixed z-50 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
      <Modal
        className="overflow-hsteamIdden !h-[350px] !min-h-0 !w-[440px] rounded-lg border border-gray-secondary bg-dark-secondary"
        isOpen={isOpen}
        onClose={closeModal}
        disableXButton
        title={
          <div className="w-full pb-4 border-b border-gray-main">
            <div className="flex items-center w-full h-8 gap-2">
              <Gift className="size-4 text-gold-main" />
              <span className="text-sm font-normal text-white">Send Tip</span>
            </div>
          </div>
        }
      >
        <div className="flex flex-col px-3 pt-4 pb-3 size-full">
          <div className="flex flex-col w-full gap-4">
            {/* Search Section */}
            <div className="relative search-container">
              <div
                className="flex items-center p-3 border rounded-md cursor-pointer h-9 border-gray-b bg-gray-secondary"
                onClick={handleSearchBarClick}
              >
                {isSearching ? (
                  <>
                    <Icons.Search className="mr-2 text-gray-t size-4" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (searchResults.length > 0) setShowResults(true);
                      }}
                      className="p-0 text-xs font-normal text-white bg-transparent border-none h-7"
                      placeholder="Search by Username or SteamID"
                    />
                  </>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <Image
                        src={selectedUser?.avatar ?? ""}
                        alt="User avatar"
                        width={24}
                        height={24}
                        className="rounded-full size-6"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-normal text-white">
                          {selectedUser?.displayName}
                        </span>
                        <span className="text-xs font-normal text-gray-t">
                          {selectedUser?.steamId}
                        </span>
                      </div>
                    </div>
                    <Icons.Search className="text-gray-t size-4" />
                  </div>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute z-10 w-full py-1 mt-1 border rounded-md shadow-lg border-gray-b bg-gray-secondary">
                  {searchResults.map((user) => (
                    <div
                      key={user.userId}
                      className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-gray-secondary"
                      onClick={() => handleSelectUser(user)}
                    >
                      <Image
                        src={user.avatar}
                        alt="User avatar"
                        width={32}
                        height={32}
                        className="rounded-full size-8"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-normal text-white">
                          {user.displayName}
                        </span>
                        <span className="text-xs font-normal text-gray-t">
                          {user.steamId}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Amount Input */}
            <div className="flex gap-2">
              <div className="flex items-center flex-1 p-3 border rounded-md h-9 border-gray-b bg-gray-secondary">
                <Icons.Coin className="mr-2 size-5 text-gold-main" />
                <Input
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="p-0 text-xs font-normal text-white bg-transparent border-none h-7"
                  placeholder="Enter tip amount"
                  type="number"
                  min="0"
                />
              </div>
            </div>

            {/* Confirmation Checkbox */}
            <div className="flex items-start gap-2">
              <Checkbox
                checked={confirmed}
                onChange={setConfirmed}
                className={`group mt-1 h-6 w-9 rounded-md bg-gray-secondary p-1 ring-1 ring-inset ring-white/15 ${
                  confirmed ? "" : ""
                }`}
              >
                {confirmed && <CheckIcon className="size-4 fill-black" />}
              </Checkbox>
              <label className="text-xs font-normal leading-4 cursor-pointer text-gray-t">
                I confirm that I&apos;ve verified the SteamID of the recipient.
                I understand that users can have similar names and profile
                pictures.
              </label>
            </div>

            {/* Send Button */}
            <Button
              className="p-3 mt-2 text-xs font-normal text-black h-9 bg-gold-main shadow-gold hover:bg-gold-main/90"
              onClick={handleSendTip}
              disabled={!selectedUser || !amount || !confirmed}
            >
              Send Tip
            </Button>
            {/*Cancel Button*/}
            <Button variant="secondary" onClick={closeModal}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatTipModal };
