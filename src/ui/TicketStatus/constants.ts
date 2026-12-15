import type { Ticket } from "../../types";

export const statusLabels: Record<Ticket["status"], string> = {
  new: "Новое",
  in_progress: "В работе",
};
