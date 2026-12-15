import Typography from "@mui/material/Typography";
import { DemoControls } from "./ui/DemoControls/DemoControls";
import { TicketFilters } from "./ui/TicketFilters/TicketFilters";
import { TicketResults } from "./ui/TicketResults/TicketResults";
import { useApp } from "./useApp";
import { Page, TicketPanel } from "./styled";

export function App() {
  const {
    tickets,
    filter,
    activeTabRef,
    isLoading,
    error,
    scenario,
    isProtectionEnabled,
    handleProtectionChange,
    handleScenarioChange,
    handleRetry,
    handleFilterChange,
  } = useApp();

  return (
    <Page>
      <Typography variant="h1">Очередь обращений по багажу</Typography>
      <DemoControls
        scenario={scenario}
        isProtectionEnabled={isProtectionEnabled}
        onScenarioChange={handleScenarioChange}
        onProtectionChange={handleProtectionChange}
      />
      <TicketFilters
        value={filter}
        activeTabRef={activeTabRef}
        onChange={handleFilterChange}
      />
      <TicketPanel
        id="ticket-list"
        role="tabpanel"
        aria-labelledby={`filter-${filter}`}
        aria-busy={isLoading}
      >
        <TicketResults
          tickets={tickets}
          isLoading={isLoading}
          error={error}
          onRetry={handleRetry}
        />
      </TicketPanel>
    </Page>
  );
}
