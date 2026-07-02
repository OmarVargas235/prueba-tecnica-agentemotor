// 1.- libreries

// 2.- components
import InteractionHistory from "./InteractionHistory";
import InteractionForm from "./InteractionForm";
import RenewalForm from "./RenewalForm";
import Spinner from "../../../shared/components/Spinner";

// 3.- icons
import { DocumentTextIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

// 4.- context
import { usePolicySelection } from "../../../shared/context/ui/PolicySelectionContext";

// 5.- hooks
import { usePolicy } from "../hooks/usePolicy";

// 6.- utils
import {
    classNames,
    POLICY_STATUS_LABELS,
    POLICY_STATUS_STYLES,
    formatSmartDate,
} from "../../../shared/utils";

const PolicyDetail = (): React.ReactNode => {
    const { selectedPolicyId, setSelectedPolicyId } = usePolicySelection();
    const { data: policy, isLoading } = usePolicy(selectedPolicyId);

    return (
        <>
            {isLoading && <Spinner />}
            {selectedPolicyId === null ? (
                <section
                    className={classNames(
                        "h-full items-center justify-center self-center px-5",
                        selectedPolicyId === null && "hidden md:flex",
                    )}
                >
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-500">
                            <DocumentTextIcon className="h-7 w-7" />
                        </div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            Selecciona una póliza
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Elige una póliza de la lista para consultar su detalle y gestionar la
                            renovación.
                        </p>
                    </div>
                </section>
            ) : (
                <section className="flex-1 flex flex-col min-h-0 bg-slate-50">
                    <div className="md:hidden px-4 py-3 text-sm bg-white border-b border-slate-200">
                        <button
                            onClick={() => setSelectedPolicyId(null)}
                            className="flex items-center text-sm text-slate-600 gap-2"
                        >
                            <ArrowLeftIcon className="h-5 w-5" />
                            Volver a la lista
                        </button>
                    </div>
                    <div className="bg-white border-b border-slate-200 px-6 py-5">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-xs text-slate-500">Póliza activa</p>
                                <h2 className="text-lg font-semibold text-slate-900 mt-1">
                                    {policy?.type}
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    {policy?.customer.name} · {policy?.customer.phone}
                                </p>
                            </div>
                            {policy?.status && (
                                <span
                                    className={classNames(
                                        "text-xs px-2 py-1 rounded-md",
                                        POLICY_STATUS_STYLES[policy.status].badgeBg,
                                        POLICY_STATUS_STYLES[policy.status].text,
                                    )}
                                >
                                    {POLICY_STATUS_LABELS[policy.status]}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto space-y-6 p-6 max-[500px]:p-3">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white border border-slate-200 rounded-lg p-4">
                                <p className="text-xs text-slate-500">Tipo de póliza</p>
                                <p className="text-sm font-medium text-slate-900 mt-1">
                                    {policy?.type}
                                </p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-lg p-4">
                                <p className="text-xs text-slate-500">Fecha de vencimiento</p>
                                <p className="text-sm font-medium text-slate-900 mt-1">
                                    {formatSmartDate(policy?.expirationDate)}
                                </p>
                            </div>
                        </div>
                        <div className="bg-white border border-slate-200 rounded-lg p-5">
                            <h3 className="text-sm font-semibold text-slate-700 mb-4">Contacto</h3>
                            <div className="space-y-3 text-sm">
                                <div>
                                    <p className="text-xs text-slate-500">Cliente ID</p>
                                    <p className="text-slate-800 font-medium">{policy?.id}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Teléfono</p>
                                    <p className="text-slate-800 font-medium">
                                        {policy?.customer.phone}
                                    </p>
                                </div>
                            </div>
                        </div>
                        {policy?.interactions && (
                            <InteractionHistory interactions={policy.interactions} />
                        )}
                        {policy?.id && (
                            <div className="bg-white border border-slate-200 rounded-lg p-5">
                                <h3 className="text-sm font-semibold text-slate-700 mb-4">
                                    Acciones
                                </h3>
                                <div className="flex gap-3 w-full max-w-md">
                                    <InteractionForm id={policy.id} />
                                    <RenewalForm id={policy.id} />
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            )}
        </>
    );
};

export default PolicyDetail;
