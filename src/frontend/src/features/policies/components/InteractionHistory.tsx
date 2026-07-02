// 1.- types
import type { Interaction } from "../../../types/interaction";

// 2.- utils
import { formatInteractionDetail } from "../../../shared/utils";

type InteractionProps = {
    interactions: Omit<Interaction, "policyId">[];
};

const InteractionHistory = ({ interactions }: InteractionProps): React.ReactNode => {
    if (!interactions.length) {
        return (
            <div className="bg-white border border-slate-200 rounded-lg p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-slate-700">Historial de gestiones</h3>
                </div>
                <p className="text-sm text-slate-500 text-center">
                    Aún no se han registrado gestiones para esta póliza
                </p>
            </div>
        );
    }
    return (
        <div className="bg-white border border-slate-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-700">Historial de gestiones</h3>
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {interactions.map((interaction) => {
                    const formatted = formatInteractionDetail(interaction);
                    return (
                        <div
                            className="border border-slate-100 rounded-md p-3"
                            key={interaction.id}
                        >
                            <p className="text-sm text-slate-800">{formatted.title}</p>
                            <p className="text-xs text-slate-500 mt-1">{formatted.date}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default InteractionHistory;
