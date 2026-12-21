import { useEffect, useState, type ReactNode } from 'react';
import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import { Typography, IconButton, Badge } from './primitives';
import { Input, Spinner } from './controls';
import { Collapse } from './composed';
import { Chip } from './primitives';
import { useControllableState } from '../core/useControllableState';
import type {
  ComposerProps,
  MessageListProps,
  MessageProps,
  SuggestionsProps,
  ToolCallProps,
  ToolCallStatus,
  TypingIndicatorProps,
} from '../core/chat';
import './components.css';

export function Message({
  role,
  children,
  avatar,
  author,
  timestamp,
  streaming,
  status,
  actions,
  className,
  style,
}: MessageProps & WebStyleProps) {
  applyTheme();

  if (role === 'system') {
    return (
      <div className={cx('haquick-msg-row haquick-msg-system', className)} data-role="system" style={style}>
        <Typography variant="caption" intent="neutral" align="center">
          {children}
        </Typography>
      </div>
    );
  }

  const fromAssistant = role === 'assistant';

  return (
    <div className={cx('haquick-msg-row', className)} data-role={role} style={style}>
      {fromAssistant && avatar ? <div style={{ paddingTop: 4 }}>{avatar}</div> : null}

      <div className="haquick-msg-col">
        {author || timestamp ? (
          <div className="haquick-msg-meta">
            {author ? <Typography variant="caption">{author}</Typography> : null}
            {timestamp ? (
              <Typography variant="caption" intent="neutral">
                {timestamp}
              </Typography>
            ) : null}
          </div>
        ) : null}

        <div className="haquick-bubble" data-role={role}>
          {typeof children === 'string' ? (
            <Typography variant="body1">
              {children}
              {streaming ? <span className="haquick-cursor" /> : null}
            </Typography>
          ) : (
            <>
              {children}
              {streaming ? <span className="haquick-cursor" /> : null}
            </>
          )}
        </div>

        {status === 'error' ? (
          <Typography variant="caption" intent="error">
            Falha ao enviar
          </Typography>
        ) : null}

        {actions ? <div className="haquick-msg-actions">{actions}</div> : null}
      </div>
    </div>
  );
}

export function MessageList({ children, empty, isEmpty, className, style }: MessageListProps & WebStyleProps) {
  return (
    <div className={cx('haquick-msg-list', className)} style={style}>
      {isEmpty ? empty : children}
    </div>
  );
}

export function Suggestions({ items, onSelect, disabled, className, style }: SuggestionsProps & WebStyleProps) {
  if (items.length === 0) return null;
  return (
    <div className={cx('haquick-suggestions', className)} style={style}>
      {items.map((item) => (
        <Chip key={item} size="sm" intent="primary" disabled={disabled} onPress={() => onSelect?.(item)}>
          {item}
        </Chip>
      ))}
    </div>
  );
}

export function TypingIndicator({ intent = 'neutral', speed = 320, className, style }: TypingIndicatorProps & WebStyleProps) {
  applyTheme();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((p) => (p + 1) % 3), speed);
    return () => clearInterval(t);
  }, [speed]);

  return (
    <div
      className={cx('haquick-typing', className)}
      role="status"
      aria-label="O assistente está digitando"
      style={style}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="haquick-typing-dot"
          style={{ opacity: step === i ? 1 : 0.3, background: `var(--haquick-${intent})` }}
        />
      ))}
    </div>
  );
}

const STATUS_LABEL: Record<ToolCallStatus, { text: string; intent: 'primary' | 'success' | 'error' }> = {
  running: { text: 'executando', intent: 'primary' },
  success: { text: 'concluída', intent: 'success' },
  error: { text: 'falhou', intent: 'error' },
};

function Block({ title, content }: { title: string; content: string }) {
  return (
    <div className="haquick-tool-section">
      <Typography variant="overline" intent="neutral">
        {title}
      </Typography>
      <div className="haquick-tool-block">
        <span className="haquick-mono" style={{ fontSize: 13, lineHeight: '20px' }}>
          {content}
        </span>
      </div>
    </div>
  );
}

export function ToolCall({
  name,
  status = 'running',
  args,
  result,
  defaultOpen = false,
  className,
  style,
}: ToolCallProps & WebStyleProps) {
  applyTheme();
  const [open, setOpen] = useControllableState<boolean>(undefined, defaultOpen);
  const label = STATUS_LABEL[status];
  const hasDetails = Boolean(args || result);

  return (
    <div className={cx('haquick-tool', className)} data-status={status} style={style}>
      <button
        type="button"
        className="haquick-tool-head"
        data-pressable={hasDetails ? 'true' : undefined}
        aria-expanded={hasDetails ? open : undefined}
        disabled={!hasDetails}
        onClick={() => hasDetails && setOpen(!open)}
      >
        {status === 'running' ? <Spinner size="sm" /> : null}
        <span className="haquick-mono" style={{ fontWeight: 500, fontSize: 14 }}>
          {name}
        </span>
        <Badge intent={label.intent}>{label.text}</Badge>
        {hasDetails ? <span className="haquick-acc-chev">⌄</span> : null}
      </button>

      {hasDetails ? (
        <Collapse open={open} speed="quick">
          <div className="haquick-tool-body">
            {args ? <Block title="Argumentos" content={args} /> : null}
            {result ? <Block title="Resultado" content={result} /> : null}
          </div>
        </Collapse>
      ) : null}
    </div>
  );
}

export function Composer({
  value,
  onChangeText,
  onSend,
  placeholder = 'Escreva uma mensagem...',
  disabled,
  busy,
  onStop,
  leading,
  header,
  rows = 2,
  className,
  style,
}: ComposerProps & WebStyleProps) {
  applyTheme();
  const [text, setText] = useControllableState(value, '', onChangeText);
  const [resetKey, setResetKey] = useState(0);

  const canSend = text.trim().length > 0 && !busy && !disabled;

  const send = () => {
    if (!canSend) return;
    onSend?.(text.trim());
    if (value === undefined) {
      setText('');
      setResetKey((k) => k + 1);
    }
  };

  return (
    <div className={cx('haquick-composer', className)} data-busy={busy ? 'true' : undefined} style={style}>
      {header}
      <div className="haquick-composer-row">
        {leading}
        <div className="haquick-composer-field">
          <Input
            key={resetKey}
            multiline
            rows={rows}
            value={value}
            onChangeText={setText}
            placeholder={placeholder}
            disabled={disabled}
            label="Mensagem"
          />
        </div>
        {busy ? (
          <IconButton label="Parar resposta" variant="solid" intent="neutral" onPress={onStop}>
            ■
          </IconButton>
        ) : (
          <IconButton
            label="Enviar mensagem"
            variant="solid"
            intent="primary"
            disabled={!canSend}
            onPress={send}
          >
            ↑
          </IconButton>
        )}
      </div>
    </div>
  );
}

export type { ReactNode };
