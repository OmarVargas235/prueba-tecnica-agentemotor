import { createContext, useContext, useState } from "react";

type SnackbarVariant = "success" | "error" | "warning" | "info";

export interface SnackbarState {
    open: boolean;
    title?: string | undefined;
    message: string;
    variant?: SnackbarVariant | undefined;
    duration?: number | undefined;
}

type PolicySelectionContextType = {
    selectedPolicyId: string | null;
    setSelectedPolicyId: (id: string | null) => void;

    snackbar: SnackbarState;
    showSnackbar: (payload: Omit<SnackbarState, "open">) => void;
    hideSnackbar: () => void;
};

const defaultSnackbar: SnackbarState = {
    open: false,
    message: "",
    title: "",
    variant: "info",
    duration: 5000,
};

const PolicySelectionContext = createContext<PolicySelectionContextType | undefined>(undefined);

export const PolicySelectionProvider = ({ children }: { children: React.ReactNode }) => {
    const [selectedPolicyId, setSelectedPolicyId] = useState<string | null>(null);
    const [snackbar, setSnackbar] = useState<SnackbarState>(defaultSnackbar);

    const showSnackbar = (payload: Omit<SnackbarState, "open">) => {
        const nextState: SnackbarState = {
            ...defaultSnackbar,
            ...payload,
            open: true,
        };
        setSnackbar(nextState);
        const duration = payload.duration ?? defaultSnackbar.duration;
        setTimeout(() => {
            setSnackbar(defaultSnackbar);
        }, duration);
    };

    const hideSnackbar = () => {
        setSnackbar(defaultSnackbar);
    };

    return (
        <PolicySelectionContext.Provider
            value={{
                selectedPolicyId,
                setSelectedPolicyId,
                snackbar,
                showSnackbar,
                hideSnackbar,
            }}
        >
            {children}
        </PolicySelectionContext.Provider>
    );
};

export const usePolicySelection = () => {
    const context = useContext(PolicySelectionContext);
    if (!context) {
        throw new Error("usePolicySelection must be used within provider");
    }
    return context;
};
