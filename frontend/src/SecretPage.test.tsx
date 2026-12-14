import assert from "node:assert/strict";
import test from "node:test";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { SecretPage } from "./SecretPage";
import type { BrokerRequest, PraxisSecretHost } from "./contracts";

const metadata = {
  secret_id: "secret-a", owner_type: "user", name: "Provider credential", kind: "provider_api_key", status: "active", version: 1,
  created_at: "2026-12-09T01:00:00Z", updated_at: "2026-12-09T01:00:00Z", last_rotated_at: "2026-12-09T01:00:00Z",
};

test.afterEach(cleanup);

test("page separates user boundary and keeps create form in a modal", async () => {
  const requests: BrokerRequest[] = [];
  const host = hostWith(requests);
  render(<SecretPage host={host} scope="own" />);
  assert.ok(await screen.findByText("Private to your user identity"));
  assert.equal(screen.queryByLabelText("Secret value"), null);
  const statusTrigger = screen.getByRole("combobox", { name: "Status" });
  fireEvent.keyDown(statusTrigger, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("option", { name: "Revoked" }));
  assert.equal(screen.queryByText("Provider credential"), null);
  fireEvent.keyDown(statusTrigger, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("option", { name: "All statuses" }));
  assert.ok(await screen.findByText("Provider credential"));
  fireEvent.click(screen.getByRole("button", { name: "Add secret" }));
  const dialog = await screen.findByRole("dialog");
  assert.ok(dialog);
  assert.ok(dialog.querySelector('input[type="password"][autocomplete="new-password"]'));
  assert.equal(dialog.textContent?.includes("Secret value"), true);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  assert.equal(requests.some((request) => request.path.includes("tenant-secrets")), false);
});

test("saved secret opens a drawer with no reveal or copy action", async () => {
  const requests: BrokerRequest[] = [];
  render(<SecretPage host={hostWith(requests)} scope="own" />);
  fireEvent.click(await screen.findByText("Provider credential"));
  assert.ok(await screen.findByText("Saved values cannot be revealed or copied. Rotate the secret to replace it."));
  assert.equal(screen.queryByRole("button", { name: /reveal/i }), null);
  assert.equal(screen.queryByRole("button", { name: /copy/i }), null);
  await waitFor(() => assert.ok(requests.some((request) => request.path.endsWith("/user-secrets/secret-a/use-grants?limit=50"))));
});

function hostWith(requests: BrokerRequest[]): PraxisSecretHost {
  return {
    locale: "en-US", hasCapability: () => true,
    async request(input) {
      requests.push(input);
      if (input.path.includes("/use-grants?")) return jsonResponse({ items: [] });
      return jsonResponse({ items: [metadata] });
    },
  };
}

function jsonResponse(value: unknown): Response { return new Response(JSON.stringify(value), { status: 200, headers: { "Content-Type": "application/json" } }); }
