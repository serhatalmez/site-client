interface IEnableTwoFactor {
  qrCode: string;
  secret: string;
}

interface CheckEmailInterface {
  timer: number;
  verified: boolean;
  subscribed: boolean;
  answered: boolean;
}

export type { CheckEmailInterface, IEnableTwoFactor };
