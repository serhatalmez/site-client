type UpgraderType = "selected" | "success" | "fail" | "empty";

interface UpgraderResultComponentProps {
  type: UpgraderType;
  skinValue?: number;
  selectedSkin?: string;
}

export { type UpgraderResultComponentProps, type UpgraderType };
