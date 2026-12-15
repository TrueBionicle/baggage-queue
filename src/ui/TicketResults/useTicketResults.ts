import { useState } from "react";
import type { Ticket } from "../../types";

export function useTicketResults(tickets: Ticket[]) {
  const [selectedId, setSelectedId] = useState<Ticket["id"] | null>(null);
  const selectedTicket = tickets.find((ticket) => ticket.id === selectedId);

  if (selectedId !== null && !selectedTicket) {
    setSelectedId(null);
  }

  return { selectedTicket, handleTicketSelect: setSelectedId };
}
