import toast from "react-hot-toast";

const useClipboard = ({ message }: { message?: string } = {}) => {
  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success(message || "The text has been copied to the clipboard.");
  };

  return { copy };
};

export default useClipboard;
