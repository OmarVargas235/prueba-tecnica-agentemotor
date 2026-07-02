// 1.- libraries
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

// 2.- components
import Modal from "../../../shared/components/Modal";
import Spinner from "../../../shared/components/Spinner";

// 3.- schema
import { renewPolicySchema, type RenewPolicyValues } from "../../../schemas/renewPolicy.schema";

// 4.- api
import { patch } from "../../../shared/api";

// 5.- context
import { usePolicySelection } from "../../../shared/context/ui/PolicySelectionContext";

// 6.- hooks
import { useModal } from "../../../hooks/useModal";

type Props = {
    id: string;
};

const RenewalForm = ({ id }: Props): React.ReactNode => {
    const [isLoading, setLoading] = useState(false);

    const { isOpen, open, close } = useModal();
    const { showSnackbar } = usePolicySelection();

    const queryClient = useQueryClient();

    const form = useForm<z.input<typeof renewPolicySchema>>({
        resolver: zodResolver(renewPolicySchema),
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = form;

    const mutation = useMutation({
        mutationFn: async (data: RenewPolicyValues) => {
            return patch(`/policies/${id}/renewal`, {
                expirationDate: new Date(data.expirationDate).toISOString(),
            });
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["policies"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["policy", id],
            });
            showSnackbar({
                title: "Póliza renovada",
                message: "La renovación fue registrada correctamente",
                variant: "success",
            });
            close();
            reset();
        },
        onError: () => {
            showSnackbar({
                title: "Error",
                message: "No fue posible renovar la póliza",
                variant: "error",
            });
        },
        onSettled: () => {
            setLoading(false);
        },
    });

    const onSubmit = async (data: RenewPolicyValues) => {
        setLoading(true);
        mutation.mutate(data);
    };

    return (
        <>
            {isLoading && <Spinner />}
            <Modal
                open={isOpen}
                onClose={() => {
                    close();
                    reset();
                }}
                title="Renovar póliza"
            >
                <form
                    onSubmit={(e) => {
                        void handleSubmit(onSubmit)(e);
                    }}
                    className="space-y-5"
                >
                    <div>
                        <label className="text-sm text-slate-500">Nueva fecha de vencimiento</label>
                        <input
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            {...register("expirationDate")}
                            className="w-full mt-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-slate-300 focus:outline-none"
                        />
                        {errors.expirationDate && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.expirationDate.message}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => {
                                close();
                                reset();
                            }}
                            className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="flex-1 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                        >
                            Renovar
                        </button>
                    </div>
                </form>
            </Modal>
            <button
                onClick={open}
                className="flex-1 px-4 py-2 text-sm max-[500px]:px-2 max-[500px]:py-1 max-[500px]:text-xs rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
            >
                Renovar póliza
            </button>
        </>
    );
};

export default RenewalForm;
