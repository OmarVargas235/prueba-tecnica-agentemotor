import db from "../database/db";
import type { Interaction } from "../types/interaction";

export class InteractionRepository {
    findByPolicyId = (policyId: string): Promise<Interaction[]> => {
        return new Promise((resolve, reject) => {
            db.all(
                `
                    SELECT id, comment, createdAt
                    FROM interactions
                    WHERE policyId = ?
                    ORDER BY createdAt DESC
                `,
                [policyId],
                (error, rows) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(rows as Interaction[]);
                },
            );
        });
    };

    create = (
        interaction: Omit<Interaction, "createdAt">,
    ): Promise<Omit<Interaction, "createdAt">> => {
        return new Promise((resolve, reject) => {
            db.run(
                `
                    INSERT INTO interactions (
                        id,
                        policyId,
                        comment
                    )
                    VALUES (?, ?, ?)
                `,
                [interaction.id, interaction.policyId, interaction.comment],
                (error) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(interaction);
                },
            );
        });
    };
}
