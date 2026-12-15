export type Ticket = {
  id: string;
  subject: string;
  status: "new" | "in_progress";
};

export type TicketFilter = "all" | Ticket["status"];

export type TicketScenario = "success" | "empty" | "error";
