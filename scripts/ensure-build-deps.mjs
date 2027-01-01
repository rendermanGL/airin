import { createRequire } from "module";
import { spawnSync } from "child_process";

const require = createRequire(import.meta.url);
const required = [
  "vite",
  "@vitejs/plugin-react",
  "@replit/vite-plugin-runtime-error-modal",
  "esbuild",
  "tailwindcss",
  "postcss",
  "autoprefixer",
];

const missing = required.filter((name) => {
  try {
    require.resolve(name);
    return false;
  } catch {
    return true;
  }
});

if (missing.length === 0) {
  process.exit(0);
}

console.log(
  `Build tools missing (${missing.join(", ")}). Installing devDependencies so the production build can run.`,
);

const result = spawnSync(
  "npm",
  ["install", "--include=dev", "--no-audit", "--no-fund"],
  { stdio: "inherit" },
);

process.exit(result.status ?? 1);
