import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import * as ticketApi from "./api/getTickets";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

async function advanceTime(ms: number) {
  await act(async () => {
    await jest.advanceTimersByTimeAsync(ms);
  });
}

async function openQueue() {
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  render(<App />);
  await advanceTime(500);

  return user;
}

function expectInProgressTickets() {
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(screen.queryByText("BAG-101")).not.toBeInTheDocument();
  expect(screen.getByText("BAG-102")).toBeVisible();
  expect(screen.getByText("BAG-103")).toBeVisible();
}

async function switchFilters(scenario: "success" | "error") {
  const user = await openQueue();

  const getTickets = ticketApi.getTickets;
  jest.spyOn(ticketApi, "getTickets").mockImplementationOnce((filter) =>
    getTickets(filter, { scenario }),
  );

  await user.click(screen.getByRole("tab", { name: "Новые" }));
  await advanceTime(50);
  await user.click(screen.getByRole("tab", { name: "В работе" }));
  await advanceTime(100);
  expectInProgressTickets();

  await advanceTime(650);
}

test("запоздавший ответ «Новых» не заменяет список «В работе»", async () => {
  await switchFilters("success");
  expectInProgressTickets();
});

test("запоздавшая ошибка «Новых» не скрывает список «В работе»", async () => {
  await switchFilters("error");
  expectInProgressTickets();
});

test("после ошибки «Повторить» успешно загружает тот же фильтр", async () => {
  const user = await openQueue();
  await user.click(screen.getByRole("tab", { name: "В работе" }));
  await advanceTime(100);
  await user.click(screen.getByRole("combobox", { name: "Сценарий ответа" }));
  await user.click(screen.getByRole("option", { name: "Ошибка следующего запроса" }));
  await advanceTime(100);
  expect(screen.getByRole("alert")).toHaveTextContent("Не удалось загрузить обращения");

  const request = jest.spyOn(ticketApi, "getTickets");
  await user.click(screen.getByRole("button", { name: "Повторить" }));
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith(
    "in_progress",
    expect.objectContaining({ scenario: "success" }),
  );
  await advanceTime(100);
  expectInProgressTickets();
});
