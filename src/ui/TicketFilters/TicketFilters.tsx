import type { Ref } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { TicketFilter } from "../../types";
import { filters } from "./constants";
import * as styles from "./styled";

type TicketFiltersProps = {
  value: TicketFilter;
  activeTabRef?: Ref<HTMLButtonElement>;
  onChange: (filter: TicketFilter) => void;
};

export const TicketFilters = ({
  value: activeFilter,
  activeTabRef,
  onChange,
}: TicketFiltersProps) => (
  <Tabs
    aria-label="Статус обращения"
    value={activeFilter}
    onChange={(_, nextFilter: TicketFilter) => onChange(nextFilter)}
    variant="fullWidth"
    sx={styles.tabs}
  >
    {filters.map(({ value, label }) => (
      <Tab
        key={value}
        component="button"
        ref={value === activeFilter ? activeTabRef : null}
        id={`filter-${value}`}
        aria-controls="ticket-list"
        value={value}
        label={label}
        sx={styles.tab}
      />
    ))}
  </Tabs>
);
