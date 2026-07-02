// 1.- libraries
import { useState, useEffect } from "react";

// 2.- icons
import { XMarkIcon } from "@heroicons/react/24/solid";

// 3.- utils
import { classNames } from "../utils";

type Props = {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
};

const Modal = ({ open, onClose, title, children }: Props) => {
    const [mounted, setMounted] = useState(open);
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        let timer;
        if (open) {
            setMounted(true);
            timer = setTimeout(() => setAnimated(true), 100);
        } else {
            setAnimated(false);
            timer = setTimeout(() => setMounted(false), 300);
        }
        return () => clearTimeout(timer);
    }, [open]);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 z-30 flex items-center justify-center">
            <div
                className={classNames(
                    "fixed flex items-center justify-center bg-black/40 w-full h-full transition-opacity duration-300 ease-out",
                    animated ? "opacity-100" : "opacity-0 pointer-events-none",
                )}
                onClick={onClose}
            />
            <div
                className={classNames(
                    "w-[92%] max-w-md rounded-2xl bg-white dark:bg-[#1F1F23] p-6 shadow-xl dark:shadow-2xl border border-transparent dark:border-[#2A2A32] transition-all duration-300 ease-out",
                    animated ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10",
                )}
            >
                <div className="flex items-center justify-between px-5 py-4 border-b">
                    <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-md text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                    >
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
};

export default Modal;
