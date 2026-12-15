export const card = (isSelected: boolean) => ({
  display: "block",
  width: "100%",
  padding: "16px 20px",
  textAlign: "left",
  cursor: "pointer",
  borderRadius: "12px",
  borderColor: isSelected ? "primary.main" : "divider",
  backgroundColor: isSelected ? "#eef5ff" : "background.paper",

  "&:hover": {
    borderColor: "primary.main",
  },
});

export const header = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "8px",
};

export const ticketId = {
  color: "text.secondary",
  fontWeight: 600,
};

export const subject = {
  fontWeight: 500,
  overflowWrap: "anywhere",
};
