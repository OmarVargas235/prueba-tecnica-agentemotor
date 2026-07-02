// 1.- utils
import {
    POLICY_STATUS_STYLES,
    classNames,
    POLICY_STATUS_LABELS,
    COLORS_STATUS,
} from "../../../shared/utils";

// 2.- types
import type { Policies } from "../../../types/policy";

// 3.- context
import { usePolicySelection } from "../../../shared/context/ui/PolicySelectionContext";

type Props = {
    item: Policies;
};

const PolicyListItem = ({ item }: Props): React.ReactNode => {
    const { selectedPolicyId, setSelectedPolicyId } = usePolicySelection();

    const isActive = selectedPolicyId === item.id;

    return (
        <>
            <li
                className={classNames(
                    "flex flex-col gap-1 px-3 py-2 rounded-md cursor-pointer",
                    POLICY_STATUS_STYLES[item.status].hover,
                    isActive
                        ? POLICY_STATUS_STYLES[item.status].selected
                        : POLICY_STATUS_STYLES[item.status].bg,
                )}
                onClick={() => setSelectedPolicyId(item.id)}
            >
                <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-800 truncate block max-w-[100px] [@media(min-width:1100px)]:max-w-[180px] [@media(min-width:1440px)]:max-w-[280px] [@media(min-width:2000px)]:max-w-[460px]">
                        {item.name}
                    </span>
                    <span
                        className={classNames(
                            "text-xs px-2 py-0.5 rounded",
                            POLICY_STATUS_STYLES[item.status].badgeBg,
                            POLICY_STATUS_STYLES[item.status].text,
                        )}
                    >
                        {POLICY_STATUS_LABELS[item.status]}
                    </span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                    <span className="truncate block max-w-[130px] [@media(min-width:1100px)]:max-w-[200px] [@media(min-width:1440px)]:max-w-[300px] [@media(min-width:2000px)]:max-w-[480px]">
                        {item.type}
                    </span>
                    <span className={classNames("text-xs", COLORS_STATUS[item.status])}>
                        {item.expirationDate}
                    </span>
                </div>
                <p className="text-xs text-slate-600 truncate block max-w-[220px] [@media(min-width:1100px)]:max-w-[300px] [@media(min-width:1440px)]:max-w-[400px] [@media(min-width:2000px)]:max-w-[600px]">
                    {item.lastInteraction}
                </p>
            </li>
        </>
    );
};

export default PolicyListItem;
