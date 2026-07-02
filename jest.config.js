export default {
    projects: [
        {
            displayName: "backend",
            testEnvironment: "node",
            preset: "ts-jest",
            transform: {
                "^.+\\.ts$": [
                    "ts-jest",
                    {
                        tsconfig: "<rootDir>/tsconfig.test.json",
                        useESM: false,
                    },
                ],
            },
            testMatch: ["<rootDir>/tests/backend/**/*.test.ts"],
            moduleFileExtensions: ["ts", "js"],
            extensionsToTreatAsEsm: [],
            globals: {},
        },

        {
            displayName: "frontend",
            testEnvironment: "jsdom",
            testMatch: ["<rootDir>/tests/frontend/**/*.test.tsx"],
            setupFilesAfterEnv: ["<rootDir>/tests/frontend/setupTests.ts"],
            transform: {
                "^.+\\.(ts|tsx)$": [
                    "ts-jest",
                    {
                        tsconfig: "<rootDir>/tsconfig.test.json",
                    },
                ],
            },

            moduleNameMapper: {
                "^@/(.*)$": "<rootDir>/src/$1",
            },

            collectCoverageFrom: ["src/frontend/**/*.{ts,tsx}", "!src/**/*.d.ts"],

            coverageDirectory: "<rootDir>/coverage/frontend",
        },
    ],
};
