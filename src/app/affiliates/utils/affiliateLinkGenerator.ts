const url = process.env.NEXT_PUBLIC_APP_URL;

const generateAffiliateLink = (code: string) => {
  return `${url}/r/${code}`;
};

export { generateAffiliateLink };
