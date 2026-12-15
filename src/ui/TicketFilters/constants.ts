import type { TicketFilter } from "../../types";

export const filters: { value: TicketFilter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "new", label: "Новые" },
  { value: "in_progress", label: "В работе" },
];
