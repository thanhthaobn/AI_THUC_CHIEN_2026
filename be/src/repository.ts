import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Role, SeedDataSchema, TeamInfo, TeamMember } from "./schemas.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.resolve(__dirname, "../../docs/data/team-members.seed.json");
const rawSeed: unknown = JSON.parse(readFileSync(seedPath, "utf-8"));
const parsedSeed = SeedDataSchema.parse(rawSeed);

/** Returns the team overview metadata from the validated seed store. */
export function getTeamInfo(): TeamInfo {
  return parsedSeed.team;
}

/** Returns all team members, optionally filtered by a specific role. */
export function getMembers(role?: Role): TeamMember[] {
  if (!role) {
    return parsedSeed.members;
  }
  return parsedSeed.members.filter((member) => member.role === role);
}

/** Returns a single team member by ID, or null if not found. */
export function getMemberById(id: string): TeamMember | null {
  return parsedSeed.members.find((member) => member.id === id) ?? null;
}
