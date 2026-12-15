import type { TicketFilter } from "../types";

export const delays: Record<TicketFilter, number> = {
  all: 500,
  new: 800,
  in_progress: 100,
};
