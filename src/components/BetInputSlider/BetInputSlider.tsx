import "@/components/BetInputSlider/BetInputSlider.scss";

import React, { useCallback, useEffect, useState } from "react";

interface InputSliderProps {
  trackBgColor?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const InputSlider: React.FC<InputSliderProps> = ({
  trackBgColor = "#2C2C40",
  value,
  min,
  max,
  onChange,
}) => {
  const [id, setId] = useState<string>("");

  useEffect(() => {
    const uniqueId = `slider-${(new Date().getTime() + Math.random())
      .toString()
      .replace(".", "")}`;
    setId(uniqueId);
  }, []);

  useEffect(() => {
    adjustSliderColors(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const adjustSliderColors = useCallback(
    (val: number) => {
      const el = document.getElementById(id) as HTMLInputElement;
      if (el) {
        const percentage = ((val - min) / (max - min)) * 100;
        el.style.background = `linear-gradient(to right, #F6C358 0%, #F6C358 ${percentage}%, ${trackBgColor} ${percentage}%, ${trackBgColor} 100%)`;
      }
    },
    [id, min, max, trackBgColor],
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(event.target.value);
    onChange(newValue);
  };

  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={handleChange}
    />
  );
};

export { InputSlider };
