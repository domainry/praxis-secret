#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
backend_root="$repository_root/backend"

if [[ -e "$repository_root/go.mod" || -e "$repository_root/go.sum" || -d "$repository_root/cmd" || -d "$repository_root/internal" ]]; then
  echo "root Go module or source tree is forbidden; use backend/" >&2
  exit 1
fi
if [[ ! -f "$backend_root/go.mod" || ! -f "$backend_root/go.sum" || ! -f "$backend_root/cmd/runtime/main.go" || ! -d "$backend_root/internal" ]]; then
  echo "backend module, runtime entry, or internal source is missing" >&2
  exit 1
fi
if find "$repository_root" -path '*/node_modules' -prune -o \( -name go.work -o -name vendor \) -print | grep -q .; then
  echo "go.work and vendored dependency source are forbidden" >&2
  exit 1
fi
module_count="$(find "$repository_root" -name go.mod -not -path '*/node_modules/*' | wc -l | tr -d ' ')"
if [[ "$module_count" != "1" ]]; then
  echo "exactly one Go module is required" >&2
  exit 1
fi
if grep -Eq '^[[:space:]]*replace([[:space:](]|$)' "$backend_root/go.mod"; then
  echo "local or remote replace directives are forbidden" >&2
  exit 1
fi
if ! grep -Eq '^[[:space:]]*github\.com/domainry/praxis-identity-sdk[[:space:]]+v[0-9]+\.[0-9]+\.[0-9]+$' "$backend_root/go.mod" ||
  rg -n 'github\.com/domainry/praxis-identity/(runtimeidentity|serviceidentity|securefile)' "$backend_root" --glob '*.go' >/dev/null; then
  echo "released Praxis Identity SDK dependency is required; Identity service packages are forbidden" >&2
  exit 1
fi
identity_client="$backend_root/internal/composition/identityclient/client.go"
legacy_identity_sources="$(rg -l 'IDENTITY_(SERVICE_ACCESS_TOKEN|TENANT_ID)' "$backend_root" --glob '*.go' --glob '!*_test.go' | LC_ALL=C sort || true)"
if [[ "$legacy_identity_sources" != "$identity_client" ]] ||
  ! grep -Fq 'praxis-secret forbids static Identity service credentials' "$identity_client" ||
  ! grep -Fq 'praxis-secret requires a global Identity application binding' "$identity_client"; then
  echo "legacy Identity credentials may only exist as fail-closed startup rejection" >&2
  exit 1
fi
while IFS= read -r directory; do
  case "$(basename "$directory")" in
    cmd|internal) ;;
    *)
      echo "unexpected backend directory: $directory" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type d | LC_ALL=C sort)
while IFS= read -r file; do
  case "$(basename "$file")" in
    go.mod|go.sum|model.json) ;;
    *)
      echo "unexpected backend file: $file" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type f | LC_ALL=C sort)
if [[ ! -f "$repository_root/frontend/src/project-client.ts" || -e "$repository_root/frontend/src/api.ts" ]]; then
  echo "one function-oriented project-client.ts is required" >&2
  exit 1
fi
if rg -n 'export class [A-Za-z0-9_]*Client|new [A-Za-z0-9_]*Client' "$repository_root/frontend/src" --glob '*.{ts,tsx}' >/dev/null; then
  echo "frontend client classes are forbidden" >&2
  exit 1
fi
if rg -n '<(button|input|select|textarea)\b' "$repository_root/frontend/src" --glob '*.tsx' --glob '!**/components/ui/**' >/dev/null; then
  echo "raw interactive controls outside shared UI primitives are forbidden" >&2
  exit 1
fi
management_fingerprint_source="$backend_root/internal/handlers/secretvault/service.go"
principal_fingerprint_bindings="$(grep -F -c '[]byte(command.Principal.SubjectID), []byte(command.Principal.AuthorizationRevision)' "$management_fingerprint_source")"
if [[ "$principal_fingerprint_bindings" != "6" ]]; then
  echo "every Secret management mutation fingerprint must bind actor and authorization revision" >&2
  exit 1
fi
if rg -n '^[[:space:]]*Method[[:space:]]+string|validManagementMethod|case "(GET|POST|HEAD|OPTIONS)"' \
  "$backend_root/internal/domain/secretvault/management_security.go" \
  "$backend_root/internal/domain/secretvault/service_security.go" >/dev/null; then
  echo "security event methods must use the typed RequestMethod boundary" >&2
  exit 1
fi
monitoring_routes="$backend_root/internal/httpapi/secretmonitoring/routes.go"
monitoring_provider="$backend_root/internal/runtimebindings/secretmonitoring/provider.go"
monitoring_recorder="$backend_root/internal/runtimebindings/secretmonitoring/recorder.go"
if ! grep -Fq 'snapshotCaller              = "praxis-monitoring"' "$monitoring_routes" ||
  ! grep -Fq 'metricsCaller               = "praxis-prometheus-scraper"' "$monitoring_routes" ||
  ! grep -Fq 'routes.authorize(metricsCaller, metricsGrant, routes.metrics)' "$monitoring_routes" ||
  ! grep -Fq 'routes.authorize(snapshotCaller, snapshotGrant, routes.snapshot)' "$monitoring_routes" ||
  ! grep -Fq 'routes.installationHost()' "$monitoring_routes" ||
  ! grep -Fq 'NewInstallationProvider' "$monitoring_provider" ||
  ! grep -Fq 'InstallationSnapshot' "$monitoring_recorder"; then
  echo "Secret Snapshot and installation Metrics caller boundaries are incomplete" >&2
  exit 1
fi

if [[ ! -f "$repository_root/scripts/quality/backend-domain-predicate-gate.go" ]]; then
  echo "backend-domain-predicate-gate.go is missing" >&2
  exit 1
fi
GOWORK=off go run "$repository_root/scripts/quality/backend-domain-predicate-gate.go" --project "$backend_root"

