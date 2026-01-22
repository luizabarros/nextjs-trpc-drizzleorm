import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  dialect: "postgresql",                    
  schema: "./app/lib/schema.ts",            
  out: "./drizzle/migrations",              
  dbCredentials: {
    url: process.env.DATABASE_URL,          
  },
});
