import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";

interface IKYCStatus {
  levelName: EKYCLevel;
  status: EKYCStatus;
}

export type { IKYCStatus };
