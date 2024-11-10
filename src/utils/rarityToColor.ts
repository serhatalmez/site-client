const rarityToColor = (rarity: string, quality: string, price?: number) => {
  switch (rarity.toLowerCase()) {
    case "industrial grade": {
      return "#90d5ff";
    }

    case "high grade":
    case "distinguished":
    case "mil-spec grade": {
      return "#111184";
    }

    case "remarkable":
    case "exceptional":
    case "restricted": {
      return "#9d00ff";
    }

    case "exotic":
    case "superior":
    case "classified": {
      return "#ff00ff";
    }

    case "extraordinary":
    case "master":
    case "contraband":
    case "covert": {
      if (quality.toLowerCase() === "normal") {
        return "#FF8181";
      }

      return "#F6C358";
    }
  }

  if (price) {
    if (price < 5) {
      return "#D2D2D2";
    }

    if (price < 10) {
      return "#90d5ff";
    }

    if (price < 25) {
      return "#111184";
    }

    if (price < 100) {
      return "#9d00ff";
    }

    if (price < 250) {
      return "#ff00ff";
    }

    if (price < 500) {
      return "#FF8181";
    }

    if (price > 500) {
      return "#F6C358";
    }
  }

  return "#D2D2D2";
};

export { rarityToColor };
