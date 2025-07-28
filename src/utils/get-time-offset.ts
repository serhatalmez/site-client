const getTimeOffset = (serverTime: number): number => {
  const serverEpochTime = serverTime;
  const endRequestTime = Date.now();
  const offset = serverEpochTime - endRequestTime;

  return offset;
};

export { getTimeOffset };
