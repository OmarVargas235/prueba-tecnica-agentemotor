import db from "./db";
import { seedDatabase } from "./seed";

export const initializeDatabase = (): void => {
    db.serialize(() => {
        db.run(`
            CREATE TABLE IF NOT EXISTS customers (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                phone TEXT NOT NULL
            )
        `);

        db.run(`
            CREATE TABLE IF NOT EXISTS policies (
                id TEXT PRIMARY KEY,
                customerId TEXT NOT NULL,
                type TEXT NOT NULL,
                expirationDate DATETIME NOT NULL,
                FOREIGN KEY(customerId) REFERENCES customers(id)
            )
        `);

        db.run(`
            CREATE TABLE IF NOT EXISTS interactions (
                id TEXT PRIMARY KEY,
                policyId TEXT NOT NULL,
                comment TEXT NOT NULL,
                createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY(policyId) REFERENCES policies(id)
            )
        `);
    });
    seedDatabase();
};
