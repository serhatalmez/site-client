const formatName = (seat: number, id: string, displayName: string) => {
  const isBot = id.includes("bot");

  if (isBot) {
    switch (seat) {
      case 1:
        return "Caesar";
      case 2:
        return "Viktor";
      case 3:
        return "shaN";
      case 4:
        return "EinHaDe";
      case 5:
        return "Java";
    }
  } else {
    return displayName;
  }
};

export { formatName };
