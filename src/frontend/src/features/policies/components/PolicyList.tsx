// 1.- libreries
import { useMemo } from "react";

// 2.- components
import PolicyListItem from "./PolicyListItem";
import Spinner from "../../../shared/components/Spinner";

// 3.- hooks
import { usePolicies } from "../hooks/usePolicies";

// 4.- types
import type { GetPoliciesFilters } from "../../../types/policy";

// 5.- icons
import { InboxIcon } from "@heroicons/react/24/outline";

// 6.- utils
import { formatPolicyExpiration, formatLastInteraction } from "../../../shared/utils";

type Props = {
    filters?: GetPoliciesFilters;
};

const PolicyList = ({ filters }: Props): React.ReactNode => {
    const { data: policies, isLoading } = usePolicies(filters);

    const safePolicies = useMemo(() => {
        if (!policies) return [];
        return policies.map((policie) => {
            const { customer, expirationDate, lastInteraction, ...rest } = policie;
            return {
                ...rest,
                name: customer.name,
                expirationDate: formatPolicyExpiration(expirationDate, policie.status),
                lastInteraction: formatLastInteraction(lastInteraction.comment),
            };
        });
    }, [policies]);

    return (
        <>
            {isLoading && <Spinner />}
            <p className="text-xs text-slate-500 px-2 mb-2">
                Pólizas para gestión ({safePolicies.length})
            </p>
            <ul className="space-y-1">
                {safePolicies.length === 0 ? (
                    <div className="px-4 py-10 text-center">
                        <div className="text-3xl mb-2 flex justify-center">
                            <InboxIcon className="w-10 h-10 text-emerald-600/70" />
                        </div>
                        <p className="text-sm font-medium text-slate-700">
                            No hay pólizas disponibles
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Ajusta los filtros o intenta más tarde
                        </p>
                    </div>
                ) : (
                    <ul className="space-y-1">
                        {safePolicies.map((item) => (
                            <PolicyListItem key={item.id} item={item} />
                        ))}
                    </ul>
                )}
            </ul>
        </>
    );
};

export default PolicyList;
