import type { ReactElement } from 'react';

export type FeedbackTone = 'success' | 'error' | 'info';

export interface FeedbackMessage {
  tone: FeedbackTone;
  message: string;
}

export interface FeedbackBannerProps {
  tone: FeedbackTone;
  message: string;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const FEEDBACK_TITLES: Record<FeedbackTone, string> = {
  success: 'Operación completada',
  error: 'No fue posible completar la operación',
  info: 'Información',
};

export function FeedbackBanner({
  tone,
  message,
  onDismiss,
  dismissLabel = 'Cerrar mensaje',
}: FeedbackBannerProps): ReactElement {
  const isError = tone === 'error';

  return (
    <div
      className={`feedback-banner feedback-banner--${tone}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <div className="feedback-banner__content">
        <strong className="feedback-banner__title">
          {FEEDBACK_TITLES[tone]}
        </strong>
        <p className="feedback-banner__message">{message}</p>
      </div>

      {onDismiss !== undefined && (
        <button
          type="button"
          className="feedback-banner__dismiss"
          onClick={onDismiss}
          aria-label={dismissLabel}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

export default FeedbackBanner;