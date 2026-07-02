import request from "supertest";
import app from "../../src/backend/src/app";

describe("GET /policies", () => {
    beforeAll(async () => {
        await new Promise((resolve) => setTimeout(resolve, 500));
    });
    it("should return policies ordered by priority and with status", async () => {
        const res = await request(app).get("/policies");
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        const policies = res.body;
        expect(policies[0]).toHaveProperty("status");
        expect(policies[0]).toHaveProperty("customer");
        const priorities = policies.map((p: { priority: string }) => p.priority);
        const sorted = [...priorities].sort((a, b) => a - b);
        expect(priorities).toEqual(sorted);
    });
});

describe("GET /policies/:id", () => {
    it("should return policy detail with customer and interactions", async () => {
        const listRes = await request(app).get("/policies");
        const policyId = listRes.body[0].id;
        const res = await request(app).get(`/policies/${policyId}`);
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("id");
        expect(res.body).toHaveProperty("customer");
        expect(res.body).toHaveProperty("interactions");
        expect(Array.isArray(res.body.interactions)).toBe(true);
    });
});

describe("POST /policies/:id/interactions", () => {
    it("should create an interaction for a policy", async () => {
        const policiesRes = await request(app).get("/policies");
        const policyId = policiesRes.body[0].id;
        const createRes = await request(app).post(`/policies/${policyId}/interactions`).send({
            comment: "Test interaction",
        });
        expect(createRes.status).toBe(201);
        expect(createRes.body).toHaveProperty("id");
        expect(createRes.body.policyId).toBe(policyId);
        expect(createRes.body.comment).toBe("Test interaction");
        const getRes = await request(app).get(`/policies/${policyId}/interactions`);
        expect(getRes.status).toBe(200);
        expect(Array.isArray(getRes.body)).toBe(true);
        expect(getRes.body.length).toBeGreaterThan(0);
        expect(getRes.body.some((i: { comment: string }) => i.comment === "Test interaction")).toBe(
            true,
        );
    });
});
