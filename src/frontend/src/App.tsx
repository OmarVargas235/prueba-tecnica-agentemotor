// 1.- components
import PolicyDashboardPage from "./pages/PolicyDashboardPage";

// 2.- context
import { PolicySelectionProvider } from "./shared/context/ui/PolicySelectionContext";

const App: React.FC = () => {
    return (
        <PolicySelectionProvider>
            <PolicyDashboardPage />;
        </PolicySelectionProvider>
    );
};

export default App;
