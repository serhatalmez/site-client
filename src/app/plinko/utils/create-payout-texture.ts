const createPayoutTexture = (
  text: string,
  width: number,
  height: number,
  textColor: string,
  backgroundColor: string,
  fontFamily: string,
) => {
  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return "";
  }

  console.log("createPayoutTexture -> fontFamily", fontFamily);

  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 2);
  ctx.stroke();

  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = textColor;
  ctx.font = `bold ${(width / text.length) * 1.35}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2);

  return canvas.toDataURL();
};

export { createPayoutTexture };
