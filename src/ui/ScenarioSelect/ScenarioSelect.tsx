import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import type { TicketScenario } from "../../types";
import { scenarios } from "./constants";
import { control } from "./styled";

type ScenarioSelectProps = {
  value: TicketScenario;
  onChange: (scenario: TicketScenario) => void;
};

export const ScenarioSelect = ({ value, onChange }: ScenarioSelectProps) => (
  <FormControl size="small" sx={control}>
    <InputLabel id="scenario-label">Сценарий ответа</InputLabel>
    <Select<TicketScenario>
      labelId="scenario-label"
      label="Сценарий ответа"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {scenarios.map((scenario) => (
        <MenuItem key={scenario.value} value={scenario.value}>
          {scenario.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);
