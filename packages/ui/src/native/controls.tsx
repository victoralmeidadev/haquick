import { createContext, forwardRef, useContext, useImperativeHandle, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { themeColor, useShadowScale, useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';
import { useControllableState } from '../core/useControllableState';
import { INPUT_FONT, INPUT_PAD, KEYBOARD_TYPE, type InputHandle, type InputProps } from '../core/form';
import { PROGRESS_HEIGHT, RADIO_SIZES, SWITCH_SIZES } from '../core/scales';
import type { ShadowStyle } from '../tokens/shadows';
import type {
  ProgressProps,
  RadioGroupProps,
  RadioProps,
  SpinnerProps,
  SwitchProps,
} from '../core/components';

export const Input = forwardRef<InputHandle, InputProps & NativeStyleProps>(function Input(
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
  style,
},
  ref
) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Input');
  const [focused, setFocused] = useState(false);
  const pad = INPUT_PAD[size];
  const inputRef = useRef<TextInput>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    clear: () => {
      inputRef.current?.clear();
      onChangeText?.('');
    },
  }));

  const border = error ? themeColor(theme, 'error') : focused ? themeColor(theme, 'primary') : theme.borderColor;

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: multiline ? 'flex-start' : 'center',
          backgroundColor: disabled ? theme.backgroundPress : theme.background,
          borderWidth: shape.borderWidth,
          borderColor: border,
          borderRadius: radii.radiusMd,
          paddingHorizontal: pad.x,
          paddingVertical: pad.y,
          minHeight: multiline ? undefined : pad.min,
          opacity: disabled ? 0.5 : 1,
        },
        parts.root,
        style,
      ]}
    >
      <TextInput
        ref={inputRef}
        nativeID={id}
        maxLength={maxLength}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing ? () => onSubmitEditing() : undefined}
        submitBehavior={submitBehavior}
        value={value}
        defaultValue={defaultValue}
        onChangeText={onChangeText}
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        placeholder={placeholder}
        placeholderTextColor={themeColor(theme, 'neutral')}
        editable={!disabled}
        autoFocus={autoFocus}
        secureTextEntry={secure && !multiline}
        multiline={multiline}
        numberOfLines={multiline ? rows : undefined}
        textAlignVertical={multiline ? 'top' : 'center'}
        keyboardType={KEYBOARD_TYPE[inputMode]}
        accessibilityLabel={label}
        style={[
          {
            flex: 1,
            padding: 0,
            fontSize: INPUT_FONT[size],
            color: theme.color,
            minHeight: multiline ? INPUT_FONT[size] * 1.5 * rows : undefined,
          },
          parts.input,
        ]}
      />
    </View>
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
  style,
}: SwitchProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shadows } = useThemeConfig();
  const shadowScale = useShadowScale();
  const parts = useOverrides('Switch');
  const [on, setOn] = useControllableState(checked, defaultChecked, onCheckedChange);
  const s = SWITCH_SIZES[size];
  const inset = (s.height - s.thumb) / 2;
  const thumbShadow = shadows[2] as ShadowStyle;

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: on, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => setOn(!on)}
      style={[styles.row, { gap: 12, opacity: disabled ? 0.5 : 1 }, parts.root, style]}
    >
      <View
        style={[
          {
            width: s.track,
            height: s.height,
            borderRadius: radii.radiusFull,
            justifyContent: 'center',
            backgroundColor: on ? themeColor(theme, intent) : theme.borderColor,
          },
          parts.track,
        ]}
      >
        <View
          style={[
            {
              width: s.thumb,
              height: s.thumb,
              borderRadius: radii.radiusFull,
              backgroundColor: '#FFFFFF',
              marginLeft: on ? s.track - s.thumb - inset : inset,
            },
            thumbShadow,
            {
              shadowColor: themeColor(theme, 'shadowColor'),
              shadowOpacity: thumbShadow.shadowOpacity * shadowScale,
            },
            parts.thumb,
          ]}
        />
      </View>
      {typeof label === 'string' ? <Text style={{ color: theme.color }}>{label}</Text> : label}
    </Pressable>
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
  style,
}: RadioGroupProps & NativeStyleProps) {
  const parts = useOverrides('RadioGroup');
  const [current, setValue] = useControllableState(value, defaultValue, onValueChange);

  return (
    <RadioCtx.Provider value={{ value: current, setValue, disabled, intent, size }}>
      <View
        accessibilityRole="radiogroup"
        style={[{ flexDirection: direction, gap: direction === 'row' ? 16 : 12 }, parts.root, style]}
      >
        {children}
      </View>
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
  style,
}: RadioProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Radio');
  const group = useContext(RadioCtx);

  const isChecked = checked ?? group?.value === value;
  const isDisabled = disabled ?? group?.disabled;
  const intentColor = themeColor(theme, intent ?? group?.intent ?? 'primary');
  const box = RADIO_SIZES[size ?? group?.size ?? 'md'];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: !!isChecked, disabled: !!isDisabled }}
      disabled={isDisabled}
      onPress={() => {
        group?.setValue(value);
        onPress?.();
      }}
      style={[styles.row, { opacity: isDisabled ? 0.5 : 1 }, parts.root, style]}
    >
      <View
        style={[
          {
            width: box,
            height: box,
            borderRadius: radii.radiusFull,
            borderWidth: shape.controlBorderWidth,
            borderColor: isChecked ? intentColor : theme.borderColor,
            alignItems: 'center',
            justifyContent: 'center',
          },
          parts.control,
        ]}
      >
        {isChecked ? (
          <View
            style={[
              {
                width: box * 0.5,
                height: box * 0.5,
                borderRadius: radii.radiusFull,
                backgroundColor: intentColor,
              },
              parts.dot,
            ]}
          />
        ) : null}
      </View>
      {typeof label === 'string' ? <Text style={{ color: theme.color }}>{label}</Text> : label}
    </Pressable>
  );
}

export function Spinner({ size = 'sm', intent = 'primary', color: fixedColor, style }: SpinnerProps & NativeStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Spinner');
  return (
    <ActivityIndicator
      size={size === 'lg' ? 'large' : 'small'}
      color={fixedColor ?? themeColor(theme, intent)}
      style={[parts.root, style]}
    />
  );
}

export function Progress({ value = 0, intent = 'primary', size = 'md', style }: ProgressProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii } = useThemeConfig();
  const parts = useOverrides('Progress');
  const pct = Math.min(100, Math.max(0, value));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ now: pct, min: 0, max: 100 }}
      style={[
        {
          width: '100%',
          height: PROGRESS_HEIGHT[size],
          overflow: 'hidden',
          backgroundColor: theme.borderColor,
          borderRadius: radii.radiusFull,
        },
        parts.root,
        style,
      ]}
    >
      <View
        style={[
          {
            height: '100%',
            width: `${pct}%`,
            backgroundColor: themeColor(theme, intent),
            borderRadius: radii.radiusFull,
          },
          parts.bar,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
