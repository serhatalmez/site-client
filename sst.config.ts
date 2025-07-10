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
    let httpProtocol = "https://";
    let socketProtocol = "wss://";

    let domainName =
      $app.stage === "production"
        ? "csgold.gg"
        : $app.stage === "dev"
          ? "rainabuse.com"
          : `${$app.stage}-rainabuse.com`;

    let apiDomainName =
      $app.stage === "production"
        ? "api.csgold.gg"
        : $app.stage === "dev"
          ? "api.rainabuse.com"
          : `api-${$app.stage}.rainabuse.com`;

    if ($dev) {
      httpProtocol = "http://";
      socketProtocol = "ws://";
      domainName = `localhost:3000`;
      apiDomainName = `localhost:3005`;
    }

    new sst.aws.Nextjs("main_client_web", {
      environment: {
        NEXT_PUBLIC_API_BASE_URL: `${httpProtocol}${apiDomainName}`,
        NEXT_PUBLIC_SOCKET_URL: `${socketProtocol}${apiDomainName}`,
        NEXT_PUBLIC_APP_URL: `${httpProtocol}${domainName}`,
      },
      domain: {
        name: domainName,
        dns: sst.cloudflare.dns(),
      },
    });
  },
});
