"use client";

import OtpInput from "react-otp-input";

const OTPInput = ({ value, onChange }: OTPInputProps) => {
  return (
    <OtpInput
      value={value}
      onChange={onChange}
      containerStyle="flex justify-center items-center w-full gap-2"
      numInputs={6}
      inputType="number"
      renderInput={(inputProps) => (
        <div className="flex h-10 w-full items-center justify-center rounded border border-gray-secondary bg-gray-main">
          <input {...inputProps} className="w-full" />
        </div>
      )}
    />
  );
};

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
}

export { OTPInput };
