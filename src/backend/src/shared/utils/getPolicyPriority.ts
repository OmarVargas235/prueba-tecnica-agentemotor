import type { PolicyStatus } from "./getPolicyStatus";

export const getPolicyPriority = (status: PolicyStatus): number => {
    switch (status) {
        case "EXPIRED_IN_WINDOW":
            return 1;

        case "UPCOMING":
            return 2;

        case "EXPIRED_OUT_WINDOW":
            return 3;
    }
};
