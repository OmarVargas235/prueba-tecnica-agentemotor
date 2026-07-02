/* eslint-disable no-console */
import db from "./db";

export const seedDatabase = (): void => {
    db.get("SELECT COUNT(*) as count FROM customers", (error, row: { count: number }) => {
        if (error) {
            console.error("Error checking seed:", error);
            return;
        }
        if (row.count > 0) {
            console.log("Database already seeded");
            return;
        }
        console.log("Seeding database...");
        db.serialize(() => {
            db.run(`
                    INSERT INTO customers (id, name, phone)
                    VALUES
                    ('customer-1', 'Juan Pérez', '3001111111'),
                    ('customer-2', 'María Gómez', '3002222222'),
                    ('customer-3', 'Jhon Diel', '3004444444')
                `);

            db.run(`
                    INSERT INTO policies (id, customerId, type, expirationDate)
                    VALUES
                    (
                        'policy-1',
                        'customer-1',
                        'Auto',
                        '${new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-2',
                        'customer-1',
                        'Hogar',
                        '${new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-3',
                        'customer-2',
                        'Vida',
                        '${new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-4',
                        'customer-2',
                        'SOAT',
                        '2025-01-10T00:00:00.000Z'
                    ),
                    (
                        'policy-5',
                        'customer-1',
                        'Seguro de vida',
                        '${new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-6',
                        'customer-3',
                        'Seguro contra daños a terceros',
                        '${new Date(Date.now() - 26 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-7',
                        'customer-3',
                        'Seguro para motos',
                        '${new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString()}'
                    ),
                    (
                        'policy-8',
                        'customer-1',
                        'ARL',
                        '2025-12-13T00:00:00.000Z'
                    )
                `);

            db.run(`
                INSERT INTO interactions (id, policyId, comment, createdAt)
                VALUES
                (
                    'interaction-1',
                    'policy-2',
                    'Llamada realizada al cliente',
                    '${new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()}'
                ),
                (
                    'interaction-2',
                    'policy-2',
                    'Se envió cotización por correo',
                    '${new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()}'
                ),
                (
                    'interaction-3',
                    'policy-2',
                    'Cliente solicitó ajuste de cobertura',
                    '${new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()}'
                )
            `);
        });
        console.log("Database seeded");
    });
};
