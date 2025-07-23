const CaseSpinnerArrows = ({ isVert }: { isVert: boolean }) => {
  const baseStyle = "size-4 rounded-md bg-white drop-shadow-lg";
  const triangle = {
    up: { transform: "rotate(0deg)" },
    down: { transform: "rotate(180deg)" },
    left: { transform: "rotate(270deg)" },
    right: { transform: "rotate(90deg)" },
  };

  if (!isVert) {
    return (
      <div className="absolute flex size-full items-center justify-between overflow-visible md:px-4">
        <div
          className={`${baseStyle} max-md:-ml-3.5`}
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            ...triangle.right,
          }}
        />
        <div
          className={`${baseStyle} max-md:-mr-3.5`}
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            ...triangle.left,
          }}
        />
      </div>
    );
  }

  return (
    <div className="absolute flex size-full flex-col items-center justify-between overflow-visible py-4">
      <div
        className={baseStyle}
        style={{
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          ...triangle.down,
        }}
      />
      <div
        className={baseStyle}
        style={{
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          ...triangle.up,
        }}
      />
    </div>
  );
};

export default CaseSpinnerArrows;
