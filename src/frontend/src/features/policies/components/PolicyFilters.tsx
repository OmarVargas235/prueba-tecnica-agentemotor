// 1.- libreries
import { useState, useEffect } from "react";

// 2.- types
import type { PolicyStatus, GetPoliciesFilters } from "../../../types/policy";

// 3.- utils
import { POLICY_STATUS_LABELS } from "../../../shared/utils";

// 4.- hooks
import { useDebounce } from "../../../hooks/useDebounce";

// 5.- icons
import { ChevronDownIcon } from "@heroicons/react/24/solid";

type STATUS = "" | PolicyStatus;

type Props = {
    onChange: (filters: GetPoliciesFilters) => void;
};

const PolicyFilters = ({ onChange }: Props): React.ReactNode => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<STATUS>("");

    const debouncedSearch = useDebounce(search, 800);

    useEffect(() => {
        onChange({ customer: debouncedSearch, status });
    }, [status, debouncedSearch, onChange]);

    return (
        <div className="space-y-3">
            <input
                type="search"
                placeholder="Buscar cliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
            />
            <div className="relative">
                <select
                    className="block w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:ring-2 focus:ring-slate-300 focus:outline-none"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as STATUS)}
                >
                    <option value="">Todos los estados</option>
                    <option value="UPCOMING">{POLICY_STATUS_LABELS["UPCOMING"]}</option>
                    <option value="EXPIRED_IN_WINDOW">
                        {POLICY_STATUS_LABELS["EXPIRED_IN_WINDOW"]}
                    </option>
                    <option value="EXPIRED_OUT_WINDOW">
                        {POLICY_STATUS_LABELS["EXPIRED_OUT_WINDOW"]}
                    </option>
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <ChevronDownIcon className="h-4 w-4" />
                </div>
            </div>
        </div>
    );
};

export default PolicyFilters;
