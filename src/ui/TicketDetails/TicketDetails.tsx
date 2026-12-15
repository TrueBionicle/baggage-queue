import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import type { Ticket } from "../../types";
import { TicketStatus } from "../TicketStatus/TicketStatus";
import { Fields, Label, Value, panel, title } from "./styled";

type TicketDetailsProps = {
  ticket?: Ticket;
};

export const TicketDetails = ({ ticket }: TicketDetailsProps) => (
  <Card
    component="section"
    variant="outlined"
    aria-labelledby="ticket-details-title"
    aria-live="polite"
    sx={panel}
  >
    <Typography id="ticket-details-title" component="h2" variant="h6" sx={title}>
      Детали обращения
    </Typography>

    {ticket ? (
      <Fields>
        <div>
          <Label>ID</Label>
          <Value>{ticket.id}</Value>
        </div>
        <div>
          <Label>Тема</Label>
          <Value>{ticket.subject}</Value>
        </div>
        <div>
          <Label>Статус</Label>
          <Value>
            <TicketStatus status={ticket.status} />
          </Value>
        </div>
      </Fields>
    ) : (
      <Typography color="text.secondary">Выберите обращение</Typography>
    )}
  </Card>
);
