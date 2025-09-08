// next.config.ts
import type { NextConfig } from "next";

// Use require to import CommonJS module
const { createTables } = require("./scripts/create-tables.js");

let tablesInitialized = false;

async function ensureTables() {
  if (!tablesInitialized) {
    try {
      await createTables();
      console.log(" Tables ensured in dev mode");
      tablesInitialized = true;
    } catch (err) {
      console.error(" Error creating tables", err);
    }
  }
}

// Call ensureTables only in development
if (process.env.NODE_ENV === "development") {
  ensureTables();
}

const nextConfig: NextConfig = {
  devIndicators: false,
};

export default nextConfig;
