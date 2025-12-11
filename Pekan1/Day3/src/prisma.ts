import { PrismaClient } from "./generated/client"
import { Pool } from "pg"   //npm install pg && npm i -D @types/pg
import { PrismaPg } from "../node_modules/@prisma/adapter-pg/dist/index"  //npm install @prisma/adapter-pg
import config from "./utils/env"

let prisma: PrismaClient

export const  getPrisma = () => {
    if (!prisma) {
        const pool = new Pool({ connectionString: config.DATABASE_URL })
        const adapter = new PrismaPg(pool)
        prisma = new PrismaClient({ adapter })
    }
    return prisma
}