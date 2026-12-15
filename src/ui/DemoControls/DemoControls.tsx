import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import type { TicketScenario } from "../../types";
import { ScenarioSelect } from "../ScenarioSelect/ScenarioSelect";
import { Controls, protectionSwitch } from "./styled";

type DemoControlsProps = {
  scenario: TicketScenario;
  isProtectionEnabled: boolean;
  onScenarioChange: (value: TicketScenario) => void;
  onProtectionChange: () => void;
};

export const DemoControls = ({
  scenario,
  isProtectionEnabled,
  onScenarioChange,
  onProtectionChange,
}: DemoControlsProps) => (
  <Controls>
    <FormControlLabel
      label="Защита от Race Condition"
      control={<Switch checked={isProtectionEnabled} onChange={onProtectionChange} />}
      sx={protectionSwitch}
    />
    <ScenarioSelect value={scenario} onChange={onScenarioChange} />
  </Controls>
);
