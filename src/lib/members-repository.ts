import seedRaw from "../../docs/data/team-members.seed.json";
import { Role, SeedDataSchema, TeamInfo, TeamMember } from "./schemas";

const parsedSeed = SeedDataSchema.parse(seedRaw);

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
