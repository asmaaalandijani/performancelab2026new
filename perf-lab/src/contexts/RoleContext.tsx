"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type Role = "teacher" | "school" | "moe";

interface RoleCtx {
  role: Role;
  setRole: (r: Role) => void;
}

const Ctx = createContext<RoleCtx>({ role: "moe", setRole: () => {} });

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("moe");
  return <Ctx.Provider value={{ role, setRole }}>{children}</Ctx.Provider>;
}

export function useRole() {
  return useContext(Ctx);
}

export const ROLE_LABELS: Record<Role, string> = {
  teacher: "معلم",
  school: "مدرسة",
  moe: "وزارة التعليم",
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  teacher: "يرى ملفه الشخصي ومجتمعات التعلم فقط",
  school: "يرى معلمي مدرسته ولوحة تحكم المدرسة",
  moe: "يرى جميع المدارس والمعلمين واللوحات",
};
