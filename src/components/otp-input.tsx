"use client";

import OtpInput from "react-otp-input";

const OTPInput = ({ value, onChange }: OTPInputProps) => {
  return (
    <OtpInput
      value={value}
      onChange={onChange}
      containerStyle="flex justify-center items-center w-full gap-1"
      numInputs={6}
      inputType="number"
      renderInput={(inputProps) => (
        <div className="flex h-12 w-full items-center justify-center rounded-lg bg-dark-1">
          <input
            {...inputProps}
            className="w-full font-semibold text-light-2"
          />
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
