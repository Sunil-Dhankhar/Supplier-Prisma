// next.config.ts
import type { NextConfig } from "next";
import { createTables } from "./src/lib/db";

// Global flag to ensure tables are only created once per process
let tablesInitialized = false;

async function ensureTables() {
  if (!tablesInitialized) {
    try {
      await createTables();
      console.log("✅ Tables ensured in dev mode");
      tablesInitialized = true;
    } catch (err) {
      console.error("❌ Error creating tables", err);
    }
  }
}

if (process.env.NODE_ENV === "development") {
  ensureTables();
}

const nextConfig: NextConfig = {
  devIndicators: {
    buildActivity: false,
  },
};

export default nextConfig;
