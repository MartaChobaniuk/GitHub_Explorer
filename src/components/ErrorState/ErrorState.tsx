import "./ErrorState.css";

type ErrorStateProps = {
  error: unknown;
};

export const ErrorState = ({ error }: ErrorStateProps) => {
  const message =
    error instanceof Error ? error.message : "Something went wrong";

  return (
    <div className="error-state">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <div className="error-title">Error</div>
        <div className="error-message">{message}</div>
      </div>
    </div>
  );
};
