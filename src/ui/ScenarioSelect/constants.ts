import type { TicketScenario } from "../../types";

export const scenarios: { value: TicketScenario; label: string }[] = [
  { value: "success", label: "Обычный режим" },
  { value: "empty", label: "Пустая выдача" },
  { value: "error", label: "Ошибка следующего запроса" },
];
