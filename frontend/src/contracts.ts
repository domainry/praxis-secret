export const secretAudience = "praxis-secret" as const;

export type SupportedLocale = "en-US" | "zh-CN" | "ja-JP";
export type SecretScope = "own" | "tenant";

export const secretCapabilities = {
  own: "secret.own.manage",
  tenant: "secret.tenant.manage",
} as const satisfies Record<SecretScope, string>;

export interface BrokerRequest {
  audience: typeof secretAudience;
  path: string;
  init?: RequestInit;
}

export interface PraxisSecretHost {
  keyManagement?: { title: string; tabs(node: HTMLDivElement | null): void };
  choices?: Partial<Record<"routes" | "connections", import("./choice").ChoiceSource>>;
  locale: string;
  verifyRotation?(kind:"git"|"model",connection:string,secret:string,grant:string,signal:AbortSignal):Promise<void>
  hasCapability(capability: string): boolean;
  request(input: BrokerRequest): Promise<Response>;
}

export interface MountedPraxisSecretModule { unmount(): void }

export function assertHost(value: PraxisSecretHost): void {
  if (!value || typeof value.locale !== "string" || typeof value.hasCapability !== "function" || typeof value.request !== "function") {
    throw new TypeError("Praxis Secret host contract is invalid");
  }
}
