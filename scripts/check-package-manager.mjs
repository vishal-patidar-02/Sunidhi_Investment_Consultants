if (!process.env.npm_config_user_agent?.startsWith("pnpm/")) {
  console.error("This is a pnpm workspace. Run: corepack pnpm install");
  process.exit(1);
}
