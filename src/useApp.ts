import { useRef, useState } from "react";
import { useTickets, type TicketRequest } from "./hooks/useTickets";
import type { TicketFilter, TicketScenario } from "./types";

export function useApp() {
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [request, setRequest] = useState<TicketRequest>({
    filter: "all",
    scenario: "success",
    isProtectionEnabled: true,
  });

  const { filter, scenario, isProtectionEnabled } = request;
  const { tickets, isLoading, error } = useTickets(request);
  const nextRequest: TicketRequest = {
    ...request,
    scenario: scenario === "error" ? "success" : scenario,
  };

  const handleRetry = () => {
    activeTabRef.current?.focus();
    setRequest(nextRequest);
  };

  const handleFilterChange = (filter: TicketFilter) => {
    if (filter !== request.filter) setRequest({ ...nextRequest, filter });
  };

  const handleScenarioChange = (scenario: TicketScenario) => {
    setRequest({ ...request, scenario });
  };

  const handleProtectionChange = () => {
    setRequest({ ...nextRequest, isProtectionEnabled: !isProtectionEnabled });
  };

  return {
    tickets,
    filter,
    activeTabRef,
    isLoading,
    error,
    scenario: isLoading ? scenario : nextRequest.scenario,
    isProtectionEnabled,
    handleRetry,
    handleFilterChange,
    handleScenarioChange,
    handleProtectionChange,
  };
}
