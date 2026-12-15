import { styled } from "@mui/material/styles";

export const Controls = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  marginTop: "24px",
});

export const protectionSwitch = {
  margin: 0,
  paddingRight: "10px",
  borderRadius: "8px",
  "&:focus-within": {
    outline: "2px solid",
    outlineColor: "primary.main",
  },
};
