/**
 * Next.js instrumentation hook：进程启动时一次性副作用注册。
 *
 * 职责：注册 cron 定时作业（仅生产 / nodejs runtime），并检查首次初始化是否完成。
 * dev 模式跳过，避免开发时误推真实通知；DISABLE_CRON 只关定时作业，不关初始化检查。
 *
 * Node.js 运行时内动态加载调度器，让生产构建包含依赖并隔离 Edge 运行时。
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NODE_ENV !== "production") return;

  const { assertBootstrapAdminOnStartup } = await import("./server/bootstrap/admin");
  void assertBootstrapAdminOnStartup().catch((error) => {
    console.error("[Kingknow 启动检查] 初始化检查执行失败：", error);
  });

  if (process.env.DISABLE_CRON === "1") return;
  const { registerCronJobs } = await import("./server/cron/scheduler");
  registerCronJobs();
}
