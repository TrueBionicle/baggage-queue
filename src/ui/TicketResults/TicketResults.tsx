import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import type { Ticket } from "../../types";
import { ErrorAlert } from "../ErrorAlert/ErrorAlert";
import { TicketCard } from "../TicketCard/TicketCard";
import { TicketDetails } from "../TicketDetails/TicketDetails";
import { useTicketResults } from "./useTicketResults";
import { DetailsColumn, Loader, QueueLayout, TicketList } from "./styled";

type TicketResultsProps = {
  tickets: Ticket[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

export const TicketResults = ({
  tickets,
  isLoading,
  error,
  onRetry,
}: TicketResultsProps) => {
  const { selectedTicket, handleTicketSelect } = useTicketResults(tickets);

  if (isLoading) {
    return (
      <Loader>
        <CircularProgress aria-label="Загрузка обращений" />
      </Loader>
    );
  }

  if (error) {
    return <ErrorAlert message={error} onRetry={onRetry} />;
  }

  if (tickets.length === 0) {
    return (
      <Typography role="status" align="center" color="text.secondary">
        Обращений не найдено
      </Typography>
    );
  }

  return (
    <QueueLayout>
      <TicketList>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            <TicketCard
              ticket={ticket}
              isSelected={ticket.id === selectedTicket?.id}
              onSelect={handleTicketSelect}
            />
          </li>
        ))}
      </TicketList>
      <DetailsColumn>
        <TicketDetails ticket={selectedTicket} />
      </DetailsColumn>
    </QueueLayout>
  );
};
