import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import type { Ticket } from "../../types";
import { TicketStatus } from "../TicketStatus/TicketStatus";
import * as styles from "./styled";

type TicketCardProps = {
  ticket: Ticket;
  isSelected: boolean;
  onSelect: (id: Ticket["id"]) => void;
};

export const TicketCard = ({ ticket, isSelected, onSelect }: TicketCardProps) => {
  const { id, subject, status } = ticket;

  return (
    <Card
      component="button"
      type="button"
      variant="outlined"
      aria-pressed={isSelected}
      onClick={() => onSelect(id)}
      sx={styles.card(isSelected)}
    >
      <Box component="span" sx={styles.header}>
        <Typography component="span" variant="body2" sx={styles.ticketId}>
          {id}
        </Typography>
        <TicketStatus status={status} />
      </Box>
      <Typography component="span" sx={styles.subject}>
        {subject}
      </Typography>
    </Card>
  );
};
