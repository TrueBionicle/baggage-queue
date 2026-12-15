import { tickets } from "../mocks/tickets";
import type { Ticket, TicketFilter, TicketScenario } from "../types";
import { delays } from "./constants";

type GetTicketsOptions = {
  signal?: AbortSignal;
  scenario?: TicketScenario;
};

function wait(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal?.throwIfAborted();

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      reject(signal?.reason);
    }

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export async function getTickets(
  filter: TicketFilter,
  options: GetTicketsOptions = {},
): Promise<Ticket[]> {
  const { signal, scenario = "success" } = options;

  await wait(delays[filter], signal);
  signal?.throwIfAborted();

  if (scenario === "error") {
    throw new Error("Не удалось загрузить обращения");
  }

  if (scenario === "empty") {
    return [];
  }

  return tickets.filter((ticket) => filter === "all" || ticket.status === filter);
}
