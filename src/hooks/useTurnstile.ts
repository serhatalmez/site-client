import { useCallback, useState } from "react";

interface UseTurnstileReturn {
  token: string | null;
  isLoading: boolean;
  error: string | null;
  reset: () => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTurnstile = (): UseTurnstileReturn => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setToken(null);
    setIsLoading(false);
    setError(null);
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const setErrorState = useCallback((error: string | null) => {
    setError(error);
  }, []);

  return {
    token,
    isLoading,
    error,
    reset,
    setToken,
    setLoading,
    setError: setErrorState,
  };
};
