import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";
import prettier from "eslint-config-prettier";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";

export default tseslint.config(
    {
        ignores: ["dist/**", "node_modules/**", "eslint.config.js"],
    },

    js.configs.recommended,
    ...tseslint.configs.recommended,

    {
        files: ["src/backend/**/*.ts", "src/frontend/**/*.tsx"],

        languageOptions: {
            parserOptions: {
                project: ["./tsconfig.json"],
                tsconfigRootDir: import.meta.dirname,
            },
        },

        plugins: {
            prettier: prettierPlugin,
            react: reactPlugin,
            "react-hooks": reactHooksPlugin,
        },

        rules: {
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_",
                },
            ],

            "@typescript-eslint/consistent-type-imports": "error",
            "@typescript-eslint/no-floating-promises": "error",
            "@typescript-eslint/await-thenable": "error",
            "@typescript-eslint/no-misused-promises": "error",

            "prefer-const": "error",
            "no-var": "error",
            eqeqeq: ["error", "always"],
            curly: ["error", "all"],

            "no-console": ["warn", { allow: ["warn", "error"] }],

            "no-debugger": "error",
            "no-duplicate-imports": "error",
            "no-return-await": "error",
            "object-shorthand": "error",

            "prettier/prettier": "warn",
        },
    },
    prettier,
);
