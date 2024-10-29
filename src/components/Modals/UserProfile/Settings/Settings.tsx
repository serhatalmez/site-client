import React, { useEffect, useState } from "react";
import { MdVolumeUp } from "react-icons/md";
import { useDebounce } from "use-debounce";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { useProfileContext } from "@/contexts/ProfileContext";

import { Button } from "@/components/Button";
import { Toggle } from "@/components/Toggle";

import "@/components/Modals/UserProfile/Settings/Settings.scss";
import { EKYCLevel, EKYCStatus } from "@/features/profile/constants";
import { useAppContext } from "@/contexts/AppContext";

const Settings = () => {
  const { volume, setVolume, me, setUserSettings } = useAppContext();
  const [settingsVolume, setSettingsVolume] = useState(volume);
  const [debouncedVolume] = useDebounce(settingsVolume, 200);
  const { toggleModal } = useModalContext();
  const { getSumsubToken, kycStatus } = useProfileContext();
  const [kycLoading, setKycLoading] = useState(false);

  let level = EKYCLevel.LEVEL_1;

  if (kycStatus?.status === EKYCStatus.APPROVED) {
    if (kycStatus?.levelName === EKYCLevel.LEVEL_1) {
      level = EKYCLevel.LEVEL_2;
    }

    if (kycStatus?.levelName === EKYCLevel.LEVEL_2) {
      level = EKYCLevel.LEVEL_3;
    }

    if (kycStatus?.levelName === EKYCLevel.LEVEL_3) {
      level = EKYCLevel.NONE;
    }
  }

  const openKYCModal = async () => {
    setKycLoading(true);
    const token = await getSumsubToken(level);
    setKycLoading(false);

    toggleModal(EModalType.KYC, "open", { token });
  };

  const updateIsAnon = async (isAnon: boolean) => {
    setUserSettings({ isAnon });
  };

  useEffect(() => {
    setVolume(debouncedVolume);
  }, [debouncedVolume, setVolume]);

  return (
    <div className="settings-content">
      <div className="setting">
        <div className="setting-title">Overall Volume</div>
        <div className="setting-value">
          <MdVolumeUp size={24} />

          <input
            type="range"
            min="0"
            max="100"
            className="slider"
            value={settingsVolume * 100}
            onChange={(e) => setSettingsVolume(parseInt(e.target.value) / 100)}
          />
        </div>
      </div>
      <div className="setting">
        <div className="setting-title">Anonymous Mode</div>
        <div className="setting-value">
          <Toggle
            toggle={me?.isAnon || false}
            handleToggle={() => updateIsAnon(!me?.isAnon)}
          />
        </div>
      </div>
      <div className="setting">
        <div className="setting-title">Two Factor Authentication (2FA)</div>
        <div className="setting-value">
          <Button
            type="primary"
            className="setting-button"
            onClick={() => toggleModal(EModalType.ENABLE_TWO_FACTOR, "open")}
            disabled={me?.twoFactorEnabled}
          >
            {me?.twoFactorEnabled ? "Enabled" : "Enable 2FA"}
          </Button>
        </div>
      </div>

      <div className="setting">
        <div className="setting-title">VERIFY KYC</div>
        <div className="setting-value">
          <Button
            type="primary"
            className="setting-button"
            onClick={() => openKYCModal()}
            // loading={kycLoading}
            disabled={level === EKYCLevel.NONE}
          >
            {(() => {
              switch (level) {
                case EKYCLevel.LEVEL_1:
                  return "Verify Level 1";
                case EKYCLevel.LEVEL_2:
                  return "Verify Level 2";
                case EKYCLevel.LEVEL_3:
                  return "Verify Level 3";
                default:
                  return "Verified";
              }
            })()}
          </Button>
        </div>
      </div>

      <div className="setting">
        <div className="setting-title">TAKE A BREAK</div>
        <div className="setting-value">
          <Button
            type="primary"
            className="setting-button"
            onClick={() => toggleModal(EModalType.SELFBAN, "open")}
            // loading={kycLoading}
            disabled={level === EKYCLevel.NONE}
          >
            APPLY
          </Button>
        </div>
      </div>
    </div>
  );
};

export { Settings };
