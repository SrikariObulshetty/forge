import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "./generated/prisma/client";


//Since Next.js supports hot reloading, multiple instances may be created,this is not ok in DEVELOPMENT, so we are writing below code
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
} 


function createPrismaClient() {
    const adapter = new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    }); 
    return new PrismaClient( {adapter} );
}


export const db = globalForPrisma.prisma ?? createPrismaClient();

if(process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
