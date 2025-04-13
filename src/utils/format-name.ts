
const formatName = (seat: number, id: string, displayName: string) => {
    const isBot = id.includes("bot")

    if (isBot) {
        switch (seat) {
          case 1:
            return "Caesar";
          case 2:
            return "Doga";
          case 3:
            return "Viksy";
            
        }
    }
    else {
        return displayName
    }
};

export { formatName }