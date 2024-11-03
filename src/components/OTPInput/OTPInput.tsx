"use client";

import "@/components/OTPInput/OTPInput.scss";

import OtpInput from "react-otp-input";

const OTPInput = ({ value, onChange }: OTPInputProps) => {
  return (
    <OtpInput
      value={value}
      onChange={onChange}
      containerStyle="otp-container"
      numInputs={6}
      inputType="number"
      renderSeparator={<span className="otp-separator">&#x25CF;</span>}
      renderInput={(inputProps) => (
        <input {...inputProps} className="otp-input" />
      )}
    />
  );
};

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
}

export { OTPInput };
