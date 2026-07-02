import { render, screen } from "@testing-library/react";
import PolicyList from "../../src/frontend/src/features/policies/components/PolicyList";
import { PolicySelectionProvider } from "../../src/frontend/src/shared/context/ui/PolicySelectionContext";
import { Policy } from "src/frontend/src/types/policy";

type UsePoliciesResult = {
    isLoading: boolean;
    isError: boolean;
    data: Policy[] | undefined;
};

let mockUsePolicies: () => UsePoliciesResult;

jest.mock("../../src/frontend/src/features/policies/hooks/usePolicies", () => ({
    usePolicies: () => mockUsePolicies(),
}));

const renderWithProvider = (ui: React.ReactElement) => {
    return render(<PolicySelectionProvider>{ui}</PolicySelectionProvider>);
};

const mockPolicies: Policy[] = [
    {
        id: "1",
        type: "SOAT",
        status: "EXPIRED_IN_WINDOW",
        expirationDate: "2025-01-01",
        customer: {
            id: "c1",
            name: "Juan Pérez",
            phone: "3001234567",
        },
        lastInteraction: { comment: "", createdAt: "" },
    },
    {
        id: "2",
        type: "Todo Riesgo",
        status: "UPCOMING",
        expirationDate: "2025-02-01",
        customer: {
            id: "c2",
            name: "Ana Gómez",
            phone: "3009876543",
        },
        lastInteraction: { comment: "", createdAt: "" },
    },
];

describe("PolicyList - loading", () => {
    beforeEach(() => {
        mockUsePolicies = () => ({
            isLoading: true,
            isError: false,
            data: undefined,
        });
    });

    it("should render loading state", () => {
        renderWithProvider(<PolicyList />);
        expect(screen.getByRole("spinner")).toBeInTheDocument();
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });
});

describe("PolicyList - empty", () => {
    beforeEach(() => {
        mockUsePolicies = () => ({
            isLoading: false,
            isError: false,
            data: [],
        });
    });

    it("should render empty state", () => {
        renderWithProvider(<PolicyList />);
        expect(screen.getByText(/No hay pólizas disponibles/i)).toBeInTheDocument();
        expect(screen.getByText(/Ajusta los filtros o intenta más tarde/i)).toBeInTheDocument();
    });
});

describe("PolicyList - data", () => {
    beforeEach(() => {
        mockUsePolicies = () => ({
            isLoading: false,
            isError: false,
            data: mockPolicies,
        });
    });

    it("should render policies from query", () => {
        renderWithProvider(<PolicyList />);
        expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
        expect(screen.getByText("Ana Gómez")).toBeInTheDocument();
        expect(screen.getByText(/Vencida recientemente/i)).toBeInTheDocument();
        expect(screen.getByText(/Por vencer/i)).toBeInTheDocument();
        expect(screen.getByText("SOAT")).toBeInTheDocument();
        expect(screen.getByText("Todo Riesgo")).toBeInTheDocument();
    });
});
