import { SystemRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type BootstrapAdminState = {
  initialized: boolean;
  reason?: "DATABASE_UNAVAILABLE";
};

/**
 * 检查是否存在可用的系统超级管理员。
 *
 * 仅做只读计数，不返回账号信息；数据库不可达时按“未初始化”处理，
 * 由调用方决定如何提示，避免把连接错误暴露给登录页访客。
 */
export async function checkBootstrapAdmin(): Promise<BootstrapAdminState> {
  try {
    const count = await prisma.user.count({
      where: { systemRole: SystemRole.SUPER_ADMIN, active: true }
    });
    return { initialized: count > 0 };
  } catch {
    return { initialized: false, reason: "DATABASE_UNAVAILABLE" };
  }
}

/** 进程启动时记录可执行的初始化提示，不阻断服务。 */
export async function assertBootstrapAdminOnStartup(): Promise<void> {
  const state = await checkBootstrapAdmin();
  if (state.initialized) return;

  if (state.reason === "DATABASE_UNAVAILABLE") {
    console.error(
      "[Kingknow 启动检查] 无法查询系统超级管理员：数据库不可达或迁移尚未完成。" +
        "请检查 DATABASE_URL、数据库容器状态，并在首次启动前执行 npm run db:init（迁移 + seed）。"
    );
    return;
  }

  console.error(
    "[Kingknow 启动检查] 未发现启用的系统超级管理员：系统尚未完成初始化。" +
      "请在首次启动/登录前执行 npm run db:init（迁移 + seed）；已有实例请核对账号启用状态。"
  );
}
