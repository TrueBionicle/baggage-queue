import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { errorAlert, retryButton } from "./styled";

type ErrorAlertProps = {
  message: string;
  onRetry: () => void;
};

export const ErrorAlert = ({ message, onRetry }: ErrorAlertProps) => (
  <Alert
    severity="error"
    sx={errorAlert}
    action={
      <Button color="inherit" onClick={onRetry} sx={retryButton}>
        Повторить
      </Button>
    }
  >
    {message}
  </Alert>
);
