"use client";
import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { Gift } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import type { IMinUser } from "@/features/user/types";
import { searchUser, tipUser } from "@/features/wallet/domain";

const ChatTipModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const [isSearching, setIsSearching] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [amount, setAmount] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [selectedUser, setSelectedUser] = useState<IMinUser | null>(null);
  const [searchResults, setSearchResults] = useState<IMinUser[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [debouncedSearch] = useDebounce(searchQuery, 500);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  useEffect(() => {
    if (debouncedSearch) {
      handleSearch(debouncedSearch);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearch]);

  const handleSearch = async (query: string) => {
    searchUser(query).then((response) => {
      const results = Array.isArray(response.data) ? response.data : [];
      const filteredResults = results.filter(
        (user) => user.steamId !== me?.steamId,
      );
      setSearchResults(filteredResults);
    });
  };

  const handleSelectUser = (user: IMinUser) => {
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
    tipUser(Number(amount), selectedUser.steamId);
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
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="overflow-hsteamIdden !h-[350px] !min-h-0 !w-[440px] rounded-lg border border-gray-17 bg-gray-main"
        isOpen={openedModals.TIP === true}
        onClose={() => toggleModal(EModalType.TIP, "close")}
        disableXButton
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center gap-2">
              <Gift className="size-4 text-gold-main" />
              <span className="text-sm font-normal text-white">Send Tip</span>
            </div>
          </div>
        }
      >
        <div className="flex size-full flex-col px-3 pb-3 pt-4">
          <div className="flex w-full flex-col gap-4">
            {/* Search Section */}
            <div className="search-container relative">
              <div
                className="flex h-9 cursor-pointer items-center rounded-md border border-gray-17 bg-gray-secondary p-3"
                onClick={handleSearchBarClick}
              >
                {isSearching ? (
                  <>
                    <Icons.Search className="mr-2 size-4 text-gray-t" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (searchResults.length > 0) setShowResults(true);
                      }}
                      className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                      placeholder="Search by Username or SteamID"
                    />
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedUser?.avatar}
                        alt="User avatar"
                        className="size-6 rounded-full"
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
                    <Icons.Search className="size-4 text-gray-t" />
                  </div>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute z-10 mt-1 w-full rounded-md border border-gray-17 bg-gray-secondary py-1 shadow-lg">
                  {searchResults.map((user) => (
                    <div
                      key={user.steamId}
                      className="flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-gray-secondary"
                      onClick={() => handleSelectUser(user)}
                    >
                      <img
                        src={user.avatar}
                        alt="User avatar"
                        className="size-8 rounded-full"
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
              <div className="flex h-9 flex-1 items-center rounded-md border border-gray-17 bg-gray-secondary p-3">
                <Icons.Coin className="mr-2 size-5 text-gold-main" />
                <Input
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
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
              <label className="cursor-pointer text-xs font-normal leading-4 text-gray-t">
                I confirm that I&apos;ve verified the SteamID of the recipient.
                I understand that users can have similar names and profile
                pictures.
              </label>
            </div>

            {/* Send Button */}
            <Button
              className="mt-2 h-9 bg-gold-main p-3 text-xs font-normal text-black shadow-gold hover:bg-gold-main/90"
              onClick={handleSendTip}
              disabled={!selectedUser || !amount || !confirmed}
            >
              Send Tip
            </Button>
            {/*Cancel Button*/}
            <Button
              variant="secondary"
              onClick={() => toggleModal(EModalType.TIP, "close")}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatTipModal };
