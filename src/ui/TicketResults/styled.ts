import { styled } from "@mui/material/styles";

export const QueueLayout = styled("div")({
  display: "flex",
  alignItems: "flex-start",
  gap: "24px",
});

export const TicketList = styled("ul")({
  flex: 1,
  minWidth: 0,
  display: "grid",
  gap: "12px",
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const DetailsColumn = styled("aside")({
  position: "sticky",
  top: "24px",
  width: "38%",
});

export const Loader = styled("div")({
  display: "grid",
  placeItems: "center",
  minHeight: "180px",
});
