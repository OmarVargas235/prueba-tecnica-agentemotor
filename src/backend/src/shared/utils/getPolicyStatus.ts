export type PolicyStatus = "UPCOMING" | "EXPIRED_IN_WINDOW" | "EXPIRED_OUT_WINDOW";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const getPolicyStatus = (expirationDate: string): PolicyStatus => {
    const today = new Date();
    const expiration = new Date(expirationDate);
    const diffInDays = Math.floor((expiration.getTime() - today.getTime()) / MS_PER_DAY);
    if (diffInDays > 0) {
        return "UPCOMING";
    }
    if (diffInDays >= -30) {
        return "EXPIRED_IN_WINDOW";
    }
    return "EXPIRED_OUT_WINDOW";
};
