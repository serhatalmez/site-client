const renderBlock = (block: any) => {
  const text = block.children?.map((c: any) => c.text).join("") || "";

  switch (block.style) {
    case "h1":
      return <h1 className="text-xl font-bold text-light-1">{text}</h1>;
    case "h2":
      return <h2 className="text-lg font-semibold text-light-1">{text}</h2>;
    case "h3":
      return <h3 className="text-base font-semibold text-light-1">{text}</h3>;
    default:
      if (block.listItem) {
        return <li className="ml-6 list-disc text-sm text-light-2">{text}</li>;
      }
      return <p className="text-light-2 text-sm">{text}</p>;
  }
};

export default renderBlock;
