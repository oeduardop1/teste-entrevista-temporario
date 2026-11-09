import { cookies } from "next/headers";
import type { Role } from "./types";

export interface User {
  name: string;
  role: Role;
}

export class ForbiddenError extends Error {
  constructor() {
    super("Forbidden");
    this.name = "ForbiddenError";
  }
}

const DEMO_USERS: Record<Role, User> = {
  reception: { name: "Recepção", role: "reception" },
  finance: { name: "Financeiro", role: "finance" },
  admin: { name: "Administrador", role: "admin" },
};

function isRole(value: string | undefined): value is Role {
  return value === "reception" || value === "finance" || value === "admin";
}

// Demo login: the role comes from a cookie instead of a real session provider.
export async function getCurrentUser(): Promise<User | null> {
  const role = (await cookies()).get("demo_role")?.value;
  return isRole(role) ? DEMO_USERS[role] : null;
}

/** Throws ForbiddenError when there is no user or the user's role is not allowed. */
export async function requireRole(...allowed: Role[]): Promise<User> {
  const user = await getCurrentUser();
  if (!user || !allowed.includes(user.role)) throw new ForbiddenError();
  return user;
}
