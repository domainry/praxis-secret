import {provideChoices} from "./choices";
import React from "react";
import { createRoot } from "react-dom/client";
import { assertHost, secretCapabilities, type MountedPraxisSecretModule, type PraxisSecretHost, type SecretScope } from "./contracts";
import { SecretPage } from "./SecretPage";
import styles from "./styles.css?inline";

const styleMarker = "praxis-secret-module-v0.2.13";
let mountCount = 0;
type Mount = (container: HTMLElement, host: PraxisSecretHost) => MountedPraxisSecretModule;
type SourceModuleRegistration = { provideChoices: typeof provideChoices; moduleKey: string; ownerService: string; version: string; exports: Record<string, Mount> };

declare global { interface Window { __PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?: { register(value: SourceModuleRegistration): void } } }

function mount(container: HTMLElement, host: PraxisSecretHost, scope: SecretScope): MountedPraxisSecretModule {
  if (!(container instanceof HTMLElement)) throw new TypeError("Praxis Secret mount container is invalid");
  assertHost(host);
  if (!host.hasCapability(secretCapabilities[scope])) throw new TypeError("Praxis Secret capability is missing");
  ensureStyles(); mountCount += 1;
  const root = createRoot(container); root.render(<SecretPage host={host} scope={scope} />);
  let mounted = true;
  return { unmount() { if (!mounted) return; mounted = false; root.unmount(); mountCount -= 1; if (mountCount === 0) document.querySelector(`style[data-praxis-module="${styleMarker}"]`)?.remove(); } };
}

export function mountPraxisSecretOwnModule(container: HTMLElement, host: PraxisSecretHost): MountedPraxisSecretModule { return mount(container, host, "own"); }
export function mountPraxisSecretTenantModule(container: HTMLElement, host: PraxisSecretHost): MountedPraxisSecretModule { return mount(container, host, "tenant"); }
function ensureStyles() { if (document.querySelector(`style[data-praxis-module="${styleMarker}"]`)) return; const element = document.createElement("style"); element.dataset.praxisModule = styleMarker; element.textContent = styles; document.head.append(element); }

window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?.register({ provideChoices, moduleKey: "praxis-secret", ownerService: "praxis-secret", version: "0.2.13", exports: { mountPraxisSecretOwnModule, mountPraxisSecretTenantModule } });
export type { MountedPraxisSecretModule, PraxisSecretHost } from "./contracts";
