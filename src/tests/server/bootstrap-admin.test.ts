import { beforeEach, describe, expect, it, vi } from "vitest";

const { db } = vi.hoisted(() => ({
  db: { user: { count: vi.fn() } }
}));
vi.mock("@/lib/prisma", () => ({ prisma: db }));

import { assertBootstrapAdminOnStartup, checkBootstrapAdmin } from "@/server/bootstrap/admin";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("首次初始化检查", () => {
  it("存在启用的系统超级管理员时视为已初始化", async () => {
    db.user.count.mockResolvedValue(1);
    await expect(checkBootstrapAdmin()).resolves.toEqual({ initialized: true });
    expect(db.user.count).toHaveBeenCalledWith({
      where: { systemRole: "SUPER_ADMIN", active: true }
    });
  });

  it("停用或缺失系统超级管理员时视为未初始化", async () => {
    db.user.count.mockResolvedValue(0);
    await expect(checkBootstrapAdmin()).resolves.toEqual({ initialized: false });
  });

  it("数据库不可达时不抛出，并向启动日志给出初始化提示", async () => {
    db.user.count.mockRejectedValue(new Error("connection refused"));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(checkBootstrapAdmin()).resolves.toEqual({
      initialized: false,
      reason: "DATABASE_UNAVAILABLE"
    });
    await assertBootstrapAdminOnStartup();
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("npm run db:init"));
    errorSpy.mockRestore();
  });
});
