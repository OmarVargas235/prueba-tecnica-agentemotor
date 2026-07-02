import dayjs from "dayjs";
import { PolicyStatus } from "../../types/policy";
import "dayjs/locale/es";
dayjs.locale("es");

export const classNames = (...classes: (string | boolean)[]): string => {
    return classes.filter(Boolean).join(" ");
};

export const POLICY_STATUS_STYLES = {
    EXPIRED_IN_WINDOW: {
        bg: "bg-red-50",
        hover: "hover:bg-red-200",
        selected: "bg-red-200",
        badgeBg: "bg-red-100",
        text: "text-red-600",
        border: "border-red-100",
    },
    UPCOMING: {
        bg: "",
        hover: "hover:bg-yellow-50",
        selected: "bg-yellow-50",
        badgeBg: "bg-yellow-100",
        text: "text-yellow-700",
        border: "border-yellow-100",
    },
    EXPIRED_OUT_WINDOW: {
        bg: "",
        hover: "hover:bg-slate-100",
        selected: "bg-slate-100",
        badgeBg: "bg-slate-200",
        text: "text-slate-600",
        border: "border-slate-200",
    },
} as const;

export const POLICY_STATUS_LABELS = {
    UPCOMING: "Por vencer",
    EXPIRED_IN_WINDOW: "Vencida recientemente",
    EXPIRED_OUT_WINDOW: "Vencida hace tiempo",
} as const;

export const COLORS_STATUS = {
    EXPIRED_IN_WINDOW: "text-red-600 font-medium",
    UPCOMING: "text-slate-600",
    EXPIRED_OUT_WINDOW: "text-slate-500",
} as const;

const SAME_YEAR_FORMAT = "DD MMM";
const FULL_FORMAT = "DD MMM YYYY";

const isSameYear = (a: dayjs.Dayjs, b: dayjs.Dayjs) => a.year() === b.year();

const formatExpirationDate = (date: dayjs.Dayjs): string => {
    const today = dayjs();
    return isSameYear(date, today) ? date.format(SAME_YEAR_FORMAT) : date.format(FULL_FORMAT);
};

export const formatPolicyExpiration = (expirationDate: string, status: PolicyStatus): string => {
    const expiration = dayjs(expirationDate);
    const today = dayjs();
    switch (status) {
        case "UPCOMING":
            return `Vence el ${formatExpirationDate(expiration)}`;
        case "EXPIRED_IN_WINDOW": {
            const days = today.diff(expiration, "day");
            return `Venció hace ${days} día${days !== 1 ? "s" : ""}`;
        }
        case "EXPIRED_OUT_WINDOW":
            return `Venció el ${formatExpirationDate(expiration)}`;
    }
};

export const formatLastInteraction = (comment: string | null): string => {
    if (!comment) {
        return "Última gestión: sin registros";
    }
    return `Última gestión: ${comment}`;
};

export const formatSmartDate = (date: string | undefined): string | undefined => {
    if (date === undefined) return;
    const d = dayjs(date);
    const today = dayjs();
    if (!d.isValid()) return "";
    const diffDays = today.startOf("day").diff(d.startOf("day"), "day");
    if (diffDays === 0) return "Hoy";
    if (diffDays === 1) return "Ayer";
    if (diffDays > 1 && diffDays <= 30) {
        return `Hace ${diffDays} días`;
    }
    const sameYear = today.year() === d.year();
    if (sameYear) {
        return d.format("DD MMM");
    }
    return d.format("DD MMM YYYY");
};

export const formatInteractionDetail = (interaction: {
    comment: string;
    createdAt: string;
}): { title: string; date: string } => {
    const date = dayjs(interaction.createdAt);
    return {
        title: interaction.comment || "Sin comentario",
        date: date.format("DD MMM YYYY"),
    };
};
