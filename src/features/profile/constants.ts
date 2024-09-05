enum EKYCLevel {
  NONE = "none",
  LEVEL_1 = "level_1",
  LEVEL_2 = "level_2",
  LEVEL_3 = "level_3",
}

enum EKYCStatus {
  NOT_APPLIED = "NOT_APPLIED",
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

export { EKYCLevel, EKYCStatus };
