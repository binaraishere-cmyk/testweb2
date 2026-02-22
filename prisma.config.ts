// prisma.config.ts
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },

  datasource: {
    // prisma folder ඇතුළේ තියෙන dev.db එක use කරනවා
    url: "file:./prisma/dev.db",
  },
});