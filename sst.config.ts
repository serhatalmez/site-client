// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />
export default $config({
  app(input) {
    return {
      name: "main-client",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      providers: {
        aws: {
          profile: input.stage === "production" ? "csgold-prod" : `csgold-dev`,
        },
        cloudflare: "6.3.0",
      },
    };
  },
  async run() {
    const domainName =
      $app.stage === "production"
        ? "csgold.com"
        : $app.stage === "dev"
          ? "rainabuse.com"
          : `${$app.stage}-rainabuse.com`;
          
    const apiDomainName =
      $app.stage === "production"
        ? "api.csgold.com"
        : $app.stage === "dev"
          ? "api.rainabuse.com"
          : `api-${$app.stage}.rainabuse.com`;

    const GTM_ID = new sst.Secret("GTM_ID");

    new sst.aws.Nextjs("main_client_web", {
      environment: {
        NEXT_PUBLIC_GTM_ID: GTM_ID.value,
        NEXT_PUBLIC_API_BASE_URL: `https://${apiDomainName}`,
        NEXT_PUBLIC_SOCKET_URL: `wss://${apiDomainName}`,
        NEXT_PUBLIC_APP_URL: `https://${domainName}`,
      },
      domain: {
        name: domainName,
        dns: sst.cloudflare.dns(),
      },
    });
  },
});
