import Chip from "@mui/material/Chip";
import type { Ticket } from "../../types";
import { statusLabels } from "./constants";
import { statusStyles } from "./styled";

type TicketStatusProps = {
  status: Ticket["status"];
};

export const TicketStatus = ({ status }: TicketStatusProps) => (
  <Chip
    component="span"
    size="small"
    label={statusLabels[status]}
    sx={statusStyles[status]}
  />
);
