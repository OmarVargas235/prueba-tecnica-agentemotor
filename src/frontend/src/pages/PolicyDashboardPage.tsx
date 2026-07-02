// 1.- libreries
import { useState } from "react";

// 2.- components
import Header from "../shared/components/Header";
import Snackbar from "../shared/components/Snackbar";
import PolicyFilters from "../features/policies/components/PolicyFilters";
import PolicyList from "../features/policies/components/PolicyList";
import PolicyDetail from "../features/policies/components/PolicyDetail";

// 3.- context
import { usePolicySelection } from "../shared/context/ui/PolicySelectionContext";

// 4.- types
import type { GetPoliciesFilters } from "../types/policy";

// 5.- utils
import { classNames } from "../shared/utils";

const PolicySidebar = (): React.ReactNode => {
    const [filters, setFilters] = useState<GetPoliciesFilters>({ customer: "", status: "" });
    const { snackbar, selectedPolicyId } = usePolicySelection();

    return (
        <>
            {snackbar.open && (
                <Snackbar
                    title={snackbar.title}
                    message={snackbar.message}
                    variant={snackbar.variant}
                />
            )}
            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] [@media(min-width:1100px)]:grid-cols-[380px_1fr] [@media(min-width:1440px)]:grid-cols-[500px_1fr] [@media(min-width:2000px)]:grid-cols-[700px_1fr] h-screen overflow-hidden">
                <aside className="bg-white border-r border-slate-200 flex flex-col overflow-hidden bg-lavender-600">
                    <div
                        className={classNames(
                            "p-4 border-b",
                            selectedPolicyId !== null && "hidden md:block",
                        )}
                    >
                        <Header />
                        <PolicyFilters onChange={setFilters} />
                    </div>
                    <nav
                        className={classNames(
                            "md:flex-1 overflow-auto p-2",
                            selectedPolicyId !== null && "hidden md:block",
                        )}
                    >
                        <PolicyList filters={filters} />
                    </nav>
                </aside>
                <PolicyDetail />
            </div>
        </>
    );
};

export default PolicySidebar;
