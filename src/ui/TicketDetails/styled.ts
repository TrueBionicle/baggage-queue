import { styled } from "@mui/material/styles";

export const panel = {
  padding: "20px",
  borderRadius: "12px",
};

export const title = {
  fontWeight: 600,
  borderBottom: "1px solid",
  borderColor: "divider",
  paddingBottom: "12px",
  marginBottom: "16px",
};

export const Fields = styled("dl")({
  display: "grid",
  gap: "16px",
  margin: 0,
});

export const Label = styled("dt")(({ theme }) => ({
  fontSize: "14px",
  color: theme.palette.text.secondary,
}));

export const Value = styled("dd")({
  margin: "4px 0 0",
  fontWeight: 500,
  overflowWrap: "anywhere",
});
