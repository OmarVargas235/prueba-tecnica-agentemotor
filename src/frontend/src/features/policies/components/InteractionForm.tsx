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
import {
    createInteractionSchema,
    type CreateInteractionValues,
} from "../../../schemas/createInteraction.schema";

// 4.- api
import { post } from "../../../shared/api";

// 5.- context
import { usePolicySelection } from "../../../shared/context/ui/PolicySelectionContext";

// 6.- hooks
import { useModal } from "../../../hooks/useModal";

type Props = {
    id: string;
};

const InteractionForm = ({ id }: Props): React.ReactNode => {
    const [isLoading, setLoading] = useState(false);

    const { isOpen, open, close } = useModal();
    const { showSnackbar } = usePolicySelection();

    const queryClient = useQueryClient();

    const form = useForm<z.input<typeof createInteractionSchema>>({
        resolver: zodResolver(createInteractionSchema),
    });
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = form;

    const mutation = useMutation({
        mutationFn: async (data: CreateInteractionValues) => {
            return post(`/policies/${id}/interactions`, { comment: data.comment });
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["policies"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["policy", id],
            });
            showSnackbar({
                title: "Gestión registrada",
                message: "La interacción fue guardada correctamente",
                variant: "success",
            });
            close();
            reset();
        },
        onError: () => {
            showSnackbar({
                title: "Error",
                message: "No fue posible registrar la gestión",
                variant: "error",
            });
        },
        onSettled: () => setLoading(false),
    });

    const onSubmit = async (data: CreateInteractionValues) => {
        setLoading(true);
        mutation.mutate(data);
    };

    return (
        <>
            {isLoading && <Spinner />}
            <Modal
                open={isOpen}
                onClose={() => {
                    reset();
                    close();
                }}
                title="Registrar gestión"
            >
                <form
                    onSubmit={(e) => {
                        void handleSubmit(onSubmit)(e);
                    }}
                    className="space-y-5"
                >
                    <div>
                        <label className="text-sm text-slate-500">Comentario</label>
                        <textarea
                            {...register("comment")}
                            placeholder="Escribe la gestión..."
                            className="w-full mt-1 rounded-md border border-slate-300 px-3 py-2 text-sm min-h-[120px] resize-none focus:ring-2 focus:ring-slate-300 focus:outline-none"
                        />
                        {errors.comment && (
                            <p className="text-xs text-red-500 mt-1">{errors.comment.message}</p>
                        )}
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => {
                                close();
                                reset();
                            }}
                            className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </Modal>
            <button
                className="flex-1 px-4 py-2 text-sm max-[500px]:px-1.5 max-[500px]:text-[11px] max-[500px]:leading-none rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
                onClick={open}
            >
                Registrar gestión
            </button>
        </>
    );
};

export default InteractionForm;
