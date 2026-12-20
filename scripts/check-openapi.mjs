import { readFile } from "node:fs/promises";
import { URL } from "node:url";
import SwaggerParser from "@apidevtools/swagger-parser";
import { parse } from "yaml";

const contractPath = new URL("../docs/design/openapi.yaml", import.meta.url);
const rtmPath = new URL("../docs/srs/rtm-design.md", import.meta.url);
const spec = parse(await readFile(contractPath, "utf8"));
await SwaggerParser.validate(spec);

const rtm = await readFile(rtmPath, "utf8");
const knownRequirements = new Set(
  [...rtm.matchAll(/^\| ((?:FR-\d{2}\.\d{2}|(?:DR|NFR|SI|UI)-\d{2})) \|/gm)].map((row) => row[1]),
);
const knownRoles = new Set(["visitor", "member", "admin", "service", "omise"]);
const methods = new Set(["get", "post", "put", "patch", "delete", "options", "head", "trace"]);
const operationIds = new Set();

for (const [path, pathItem] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(pathItem)) {
    if (!methods.has(method)) continue;
    const context = `${method.toUpperCase()} ${path}`;
    const { operationId, "x-requirements": requirements, "x-roles": roles } = operation;
    if (!operationId || operationIds.has(operationId)) {
      throw new Error(`${context} needs a unique operationId`);
    }
    operationIds.add(operationId);
    if (!Array.isArray(requirements) || !requirements.length || requirements.some((id) => !knownRequirements.has(id))) {
      throw new Error(`${context} needs requirement IDs that appear in the design RTM`);
    }
    if (!Array.isArray(roles) || !roles.length || roles.some((role) => !knownRoles.has(role))) {
      throw new Error(`${context} needs valid x-roles`);
    }
    if (path.startsWith("/internal/") && (roles.length !== 1 || roles[0] !== "service")) {
      throw new Error(`${context} must be restricted to service callers`);
    }
  }
}

if (operationIds.size === 0) throw new Error("No operations found in the OpenAPI contract");
console.log(`Validated ${operationIds.size} OpenAPI operations against the design RTM.`);
