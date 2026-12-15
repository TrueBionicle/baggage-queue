import { useEffect, useRef, useState } from "react";
import { getTickets } from "../api/getTickets";
import type { Ticket, TicketFilter, TicketScenario } from "../types";

export type TicketRequest = {
  filter: TicketFilter;
  scenario: TicketScenario;
  isProtectionEnabled: boolean;
};

export function useTickets(request: TicketRequest) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [completedRequest, setCompletedRequest] = useState<TicketRequest>();
  const pendingRequests = useRef(new Set<AbortController>());
  const isLoading = request !== completedRequest;

  useEffect(() => {
    const requests = pendingRequests.current;

    return () => {
      requests.forEach((controller) => controller.abort());
      requests.clear();
    };
  }, [request.isProtectionEnabled]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const requests = pendingRequests.current;
    requests.add(controller);
    let current = true;

    getTickets(request.filter, { signal, scenario: request.scenario })
      .then((data) => {
        if (signal.aborted) return;
        setTickets(data);
        setError(null);
      })
      .catch((error: unknown) => {
        if (signal.aborted) return;
        setError(error instanceof Error ? error.message : "Не удалось загрузить обращения");
      })
      .finally(() => {
        requests.delete(controller);
        if (current) setCompletedRequest(request);
      });

    return () => {
      current = false;
      if (request.isProtectionEnabled) controller.abort();
    };
  }, [request]);

  return { tickets, isLoading, error: isLoading ? null : error };
}
