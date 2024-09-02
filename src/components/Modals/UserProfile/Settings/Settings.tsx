import React from "react";

import { MdShield, MdVolumeUp } from "react-icons/md";

import "@/components/Modals/UserProfile/Settings/Settings.scss";
import { Button } from "@/components/Button";
import Toggle from "@/components/Toggle/Toggle";

const Settings = () => {
  return (
    <div className="settings-content">
      <div className="setting">
        <div className="setting-title">Overall Volume</div>
        <div className="setting-value">
          <MdVolumeUp size={24} />

          <input type="range" min="0" max="100" className="slider" />
        </div>
      </div>
      <div className="setting">
        <div className="setting-title">Anonymous Mode</div>
        <div className="setting-value">
          <Toggle
            toggle={true}
            handleToggle={() => console.log("Toggle Steam Profile Link")}
          />
        </div>
      </div>
      <div className="setting">
        <div className="setting-title">Hide Steam Profile Link</div>
        <div className="setting-value">
          <Toggle
            toggle={true}
            handleToggle={() => console.log("Toggle Steam Profile Link")}
          />
        </div>
      </div>
      <div className="setting">
        <div className="setting-title">Two Factor Authentication (2FA)</div>
        <div className="setting-value">
          <Button
            type="primary"
            className="setting-button"
            onClick={() => console.log("Enable 2FA")}
            icon={<MdShield size={16} />}
          >
            Enable 2FA
          </Button>
        </div>
      </div>
    </div>
  );
};

export { Settings };
