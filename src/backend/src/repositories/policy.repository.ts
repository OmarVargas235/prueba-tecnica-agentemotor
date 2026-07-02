import db from "../database/db";
import type { Policy, GetPoliciesFilters } from "../types/policy";

export class PolicyRepository {
    findAll = (filters?: GetPoliciesFilters): Promise<Policy[]> => {
        return new Promise((resolve, reject) => {
            const params: string[] = [];
            let query = `
                SELECT
                    p.id,
                    p.type,
                    p.expirationDate,

                    c.id as customer_id,
                    c.name as customer_name,
                    c.phone as customer_phone,

                    i.comment as comment,
                    i.createdAt as createdAt

                FROM policies p
                INNER JOIN customers c
                    ON c.id = p.customerId

                LEFT JOIN interactions i
                    ON i.id = (
                        SELECT i2.id
                        FROM interactions i2
                        WHERE i2.policyId = p.id
                        ORDER BY i2.createdAt DESC
                        LIMIT 1
                    )
            `;
            if (filters?.customer) {
                query += ` WHERE LOWER(c.name) LIKE LOWER(?)`;
                params.push(`%${filters.customer}%`);
            }
            db.all(query, params, (error, rows) => {
                if (error) {
                    reject(error);
                    return;
                }
                resolve(rows as Policy[]);
            });
        });
    };

    findById = (id: string): Promise<Policy | null> => {
        return new Promise((resolve, reject) => {
            db.get(
                `
                    SELECT
                        p.id,
                        p.type,
                        p.expirationDate,

                        c.id as customer_id,
                        c.name as customer_name,
                        c.phone as customer_phone

                    FROM policies p
                    INNER JOIN customers c
                        ON c.id = p.customerId
                    WHERE p.id = ?
                `,
                [id],
                (error, row) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve((row as Policy) ?? null);
                },
            );
        });
    };

    updateExpirationDate = (id: string, expirationDate: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            db.run(
                `
                    UPDATE policies
                    SET expirationDate = ?
                    WHERE id = ?
                `,
                [expirationDate, id],
                (error) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve();
                },
            );
        });
    };
}
