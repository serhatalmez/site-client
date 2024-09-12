"use client";

import OtpInput from "react-otp-input";
import "@/components/OTPInput/OTPInput.scss";

const OTPInput = ({ value, onChange }: OTPInputProps) => {
  return (
    <OtpInput
      value={value}
      onChange={onChange}
      containerStyle="otp-container"
      numInputs={6}
      inputType="number"
      renderSeparator={<span className="otp-separator">&#x25CF;</span>}
      renderInput={(inputProps, index) => (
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
