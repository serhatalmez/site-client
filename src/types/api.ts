interface APIResponse<T> {
  data: T | null;
  success: boolean;
  error?: {
    message?: string;
    notify?: boolean;
    service?: string;
  };
}

export type { APIResponse };
