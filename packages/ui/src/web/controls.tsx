import { createContext, forwardRef, useContext, useImperativeHandle, useRef, useState, type ReactNode } from 'react';
import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import { useControllableState } from '../core/useControllableState';
import { INPUT_FONT, INPUT_PAD, type InputHandle, type InputProps } from '../core/form';
import { PROGRESS_HEIGHT, RADIO_SIZES, SWITCH_SIZES } from '../core/scales';
import type {
  ProgressProps,
  RadioGroupProps,
  RadioProps,
  SpinnerProps,
  SwitchProps,
} from '../core/components';
import './components.css';

export const Input = forwardRef<InputHandle, InputProps & WebStyleProps>(function Input(
  {
  value,
  defaultValue,
  onChangeText,
  onFocus,
  onBlur,
  placeholder,
  disabled,
  error,
  secure,
  inputMode = 'text',
  autoFocus,
  size = 'md',
  multiline,
  rows = 3,
  label,
  id,
  maxLength,
  returnKeyType,
  onSubmitEditing,
  submitBehavior,
  className,
  style,
},
  ref
) {
  applyTheme();
  const [focused, setFocused] = useState(false);
  const pad = INPUT_PAD[size];
  const fieldRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => fieldRef.current?.focus(),
    blur: () => fieldRef.current?.blur(),
    clear: () => {
      if (fieldRef.current && value === undefined) fieldRef.current.value = '';
      onChangeText?.('');
    },
  }));

  // Enter num campo de uma linha, ou num multiline que não quebra linha.
  const submitsOnEnter = !multiline || (submitBehavior !== undefined && submitBehavior !== 'newline');
  const onKeyDown = (e: { key: string; shiftKey: boolean; nativeEvent: { isComposing?: boolean }; preventDefault: () => void }) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || !submitsOnEnter) return;
    if (multiline) e.preventDefault();
    onSubmitEditing?.();
    if (submitBehavior === 'blurAndSubmit') fieldRef.current?.blur();
  };

  const shared = {
    id,
    ref: fieldRef,
    maxLength,
    enterKeyHint: returnKeyType,
    onKeyDown,
    className: 'haquick-input',
    value,
    defaultValue,
    placeholder,
    disabled,
    autoFocus,
    'aria-label': label,
    'aria-invalid': !!error,
    onChange: (e: { target: { value: string } }) => onChangeText?.(e.target.value),
    onFocus: () => {
      setFocused(true);
      onFocus?.();
    },
    onBlur: () => {
      setFocused(false);
      onBlur?.();
    },
    style: { fontSize: INPUT_FONT[size] },
  };

  return (
    <div
      className={cx('haquick-field', className)}
      data-focused={focused && !error ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      data-multiline={multiline ? 'true' : undefined}
      style={{
        padding: `${pad.y}px ${pad.x}px`,
        minHeight: multiline ? undefined : pad.min,
        ...style,
      }}
    >
      {multiline ? (
        <textarea {...shared} rows={rows} />
      ) : (
        <input
          {...shared}
          type={secure ? 'password' : 'text'}
          inputMode={inputMode === 'text' ? undefined : inputMode}
        />
      )}
    </div>
  );
});

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  intent = 'primary',
  size = 'md',
  label,
  className,
  style,
}: SwitchProps & WebStyleProps) {
  applyTheme();
  const [on, setOn] = useControllableState(checked, defaultChecked, onCheckedChange);
  const s = SWITCH_SIZES[size];
  const inset = (s.height - s.thumb) / 2;

  return (
    <label
      className={cx('haquick-sw-row', className)}
      data-disabled={disabled ? 'true' : undefined}
      style={style}
    >
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={typeof label === 'string' ? label : undefined}
        disabled={disabled}
        className="haquick-sw"
        data-intent={intent}
        data-checked={on ? 'true' : undefined}
        style={{ width: s.track, height: s.height }}
        onClick={() => setOn(!on)}
      >
        <span
          className="haquick-sw-thumb"
          style={{
            width: s.thumb,
            height: s.thumb,
            marginLeft: on ? s.track - s.thumb - inset : inset,
          }}
        />
      </button>
      {label}
    </label>
  );
}

type CtxRadio = {
  value?: string;
  setValue: (v: string) => void;
  disabled?: boolean;
  intent?: RadioProps['intent'];
  size?: RadioProps['size'];
};

const RadioCtx = createContext<CtxRadio | null>(null);

export function RadioGroup({
  value,
  defaultValue = '',
  onValueChange,
  disabled,
  intent = 'primary',
  size = 'md',
  direction = 'column',
  children,
  className,
  style,
}: RadioGroupProps & WebStyleProps) {
  applyTheme();
  const [current, setValue] = useControllableState(value, defaultValue, onValueChange);

  return (
    <RadioCtx.Provider value={{ value: current, setValue, disabled, intent, size }}>
      <div
        role="radiogroup"
        className={cx('haquick-radio-group', className)}
        data-direction={direction}
        style={style}
      >
        {children}
      </div>
    </RadioCtx.Provider>
  );
}

export function Radio({
  value,
  checked,
  onPress,
  disabled,
  intent,
  size,
  label,
  className,
  style,
}: RadioProps & WebStyleProps) {
  applyTheme();
  const group = useContext(RadioCtx);

  const isChecked = checked ?? group?.value === value;
  const isDisabled = disabled ?? group?.disabled;
  const color = intent ?? group?.intent ?? 'primary';
  const box = RADIO_SIZES[size ?? group?.size ?? 'md'];

  return (
    <label
      className={cx('haquick-radio-row', className)}
      data-disabled={isDisabled ? 'true' : undefined}
      style={style}
    >
      <button
        type="button"
        role="radio"
        aria-checked={!!isChecked}
        disabled={isDisabled}
        className="haquick-radio"
        data-intent={color}
        data-checked={isChecked ? 'true' : undefined}
        style={{ width: box, height: box }}
        onClick={() => {
          group?.setValue(value);
          onPress?.();
        }}
      >
        {isChecked ? (
          <span className="haquick-radio-dot" style={{ width: box * 0.5, height: box * 0.5 }} />
        ) : null}
      </button>
      {label}
    </label>
  );
}

export function Spinner({ size = 'sm', intent = 'primary', color, className, style }: SpinnerProps & WebStyleProps) {
  applyTheme();
  const box = size === 'lg' ? 32 : 16;
  const thickness = size === 'lg' ? 3 : 2;

  return (
    <span
      role="progressbar"
      aria-label="Carregando"
      className={cx('haquick-spin', className)}
      style={{
        width: box,
        height: box,
        borderWidth: thickness,
        borderTopColor: color ?? `var(--haquick-${intent})`,
        ...style,
      }}
    />
  );
}

export function Progress({ value = 0, intent = 'primary', size = 'md', className, style }: ProgressProps & WebStyleProps) {
  applyTheme();
  const pct = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cx('haquick-track', className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ height: PROGRESS_HEIGHT[size], ...style }}
    >
      <div className="haquick-bar" data-intent={intent} style={{ width: `${pct}%` }} />
    </div>
  );
}

export type { ReactNode };
