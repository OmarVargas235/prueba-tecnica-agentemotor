const Header = (): React.ReactNode => {
    return (
        <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-white font-semibold">
                M
            </div>
            <div>
                <p className="text-sm font-semibold text-slate-800">María</p>
                <p className="text-xs text-slate-500">Asesora de pólizas</p>
            </div>
        </div>
    );
};

export default Header;
