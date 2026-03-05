import { useCallback, useMemo } from "react";

import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const SAMPLE_MODAL_DATA = {
  [EModalType.TIP_USER]: { userIdentifier: "test-user-123" },
  [EModalType.CASHIER]: { type: "DEPOSIT" },
  [EModalType.OTHER_PROFILE]: { userId: "sample-user-id" },
  [EModalType.REDEEM_AFFILIATE]: { code: "TESTCODE123" },
  [EModalType.BET_RESULT]: {
    title: "Sample Bet Result",
    data: [
      {
        rows: [
          {
            title: "Winnings",
            icon: <></>,
            value: "200.00",
            type: "default",
          },
          {
            title: "Bet Amount",
            icon: <></>,
            value: "50.00",
            type: "default",
          },
        ],
      },
    ],
  },
  [EModalType.CASE_INSPECTOR]: {
    _case: {
      id: "test-case",
      name: "Test Case",
      price: 100,
      skins: [],
    },
    previous: null,
  },
  [EModalType.PROVABLY_FAIR]: {
    data: {
      gameid: "test-game-123",
      serverSeed: "test-server-seed",
      clientSeed: "test-client-seed",
      eosBlockId: "123456",
      timestampCreatedAt: new Date().toISOString(),
    },
  },
} as const;

const ModalDebugger = () => {
  const { modals, datas, open, close } = useModalStore();

  const openModals = useMemo(
    () => Object.entries(modals).filter(([_, isOpen]) => isOpen),
    [modals],
  );

  const availableModals = useMemo(() => Object.values(EModalType), []);

  const openModal = useCallback(
    (modalType: EModalType) => {
      const sampleData =
        SAMPLE_MODAL_DATA[modalType as keyof typeof SAMPLE_MODAL_DATA];
      open(modalType, sampleData);
    },
    [open],
  );

  const closeModal = useCallback(
    (modalType: EModalType) => {
      close(modalType);
    },
    [close],
  );

  const closeAllModals = useCallback(() => {
    Object.keys(modals).forEach((modalType) => {
      if (modals[modalType as EModalType]) {
        close(modalType as EModalType);
      }
    });
  }, [modals, close]);

  return (
    <div className="space-y-4">
      {/* Currently Open Modals */}
      <div>
        <h4 className="mb-2 text-xs font-semibold text-gray-200">
          Open Modals ({openModals.length})
        </h4>
        {openModals.length === 0 ? (
          <div className="text-xs text-gray-500">No modals currently open</div>
        ) : (
          <div className="space-y-2">
            {openModals.map(([modalType, _]) => (
              <div
                key={modalType}
                className="rounded-sm border border-dark-3 bg-dark-2/50 p-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-medium text-gray-200">
                      {modalType.replace(/_/g, " ")}
                    </div>
                    {datas[modalType as EModalType] && (
                      <div className="mt-1 text-[10px] text-gray-400">
                        <details className="cursor-pointer">
                          <summary className="hover:text-gray-300">
                            View Data
                          </summary>
                          <pre className="mt-1 max-h-20 overflow-auto rounded-sm bg-dark-1/50 p-1 text-[9px]">
                            {JSON.stringify(
                              datas[modalType as EModalType],
                              null,
                              2,
                            )}
                          </pre>
                        </details>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => closeModal(modalType as EModalType)}
                    className="rounded-sm bg-red-600 px-2 py-1 text-[10px] text-white transition-colors hover:bg-red-700"
                  >
                    Close
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Modals Grid */}
      <div>
        <h4 className="mb-2 text-xs font-semibold text-gray-200">
          Available Modals ({availableModals.length})
        </h4>
        <div className="grid max-h-48 grid-cols-2 gap-1 overflow-y-auto">
          {availableModals.map((modalType) => {
            const isOpen = modals[modalType];

            const hasSampleData = modalType in SAMPLE_MODAL_DATA;

            return (
              <button
                key={modalType}
                onClick={() => openModal(modalType)}
                disabled={isOpen}
                className={`group relative rounded px-2 py-1 text-left text-[10px] transition-colors ${
                  isOpen
                    ? "cursor-not-allowed bg-gray-600 text-gray-400"
                    : hasSampleData
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                <div className="truncate">{modalType.replace(/_/g, " ")}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ModalDebugger;
