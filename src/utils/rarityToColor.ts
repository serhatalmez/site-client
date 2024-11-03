const rarityToColor = (rarity: string, quality: string) => {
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
    default: {
      return "#D2D2D2";
    }
  }

  return "#D2D2D2";
};

export { rarityToColor };
