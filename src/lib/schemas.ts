import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
});

export const ContactLinksSchema = z.object({
  email: z.string().email().optional(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
});

export const TeamMemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema),
  contactLinks: ContactLinksSchema,
});

export type TeamMember = z.infer<typeof TeamMemberSchema>;

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
});

export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const SeedDataSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(TeamMemberSchema).min(1),
});

export const MembersResponseSchema = z.object({
  team: TeamInfoSchema,
  items: z.array(TeamMemberSchema),
  total: z.number().int().nonnegative(),
});

export type MembersResponse = z.infer<typeof MembersResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  item: TeamMemberSchema,
});

export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;
