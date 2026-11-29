'use client';

import { componentRadius } from "../../lib/component-radius";

import {
  Fragment,
  useId,
  useState,
  type CSSProperties,
  type ComponentProps,
} from 'react';
import { Switch } from '@base-ui/react/switch';
import { Checkbox } from '@base-ui/react/checkbox';
import { Check, Minus } from "./control-icons";
import {
  componentBoxShadow,
  componentEffectStyle,
  type ComponentStyle,
} from "../../lib/theme-model";

export type ChoiceVisualState = {
  checked: boolean;
  disabled: boolean;
  indeterminate?: boolean;
  hovered: boolean;
  focused: boolean;
};
type ChoiceAppearance =
  | ComponentStyle
  | ((state: ChoiceVisualState) => ComponentStyle);

/** Cast shadows from the mark's pixels, never from its rectangular layout box. */
export function CheckboxMark({
  appearance,
  children,
  style,
  ...props
}: ComponentProps<'span'> & { appearance?: ComponentStyle }) {
  const id = useId();
  const layers = appearance?.resolvedShadowLayers ?? [];
  const extent = Math.max(
    0,
    ...layers.map(
      (layer) =>
        Math.max(Math.abs(layer.x), Math.abs(layer.y)) +
        Math.abs(layer.spread) +
        layer.blur * 2,
    ),
  );
  const margin =
    (100 * extent) / Math.max(1, (appearance?.controlSize ?? 16) * 0.7);
  const order = layers.map((layer, index) => ({ ...layer, index })).reverse();
  return (
    <span
      {...props}
      style={{
        color: appearance?.foreground,
        filter: layers.length ? `url(#${id})` : undefined,
        ...style,
      }}
    >
      {layers.length > 0 && (
        <svg
          aria-hidden="true"
          focusable="false"
          style={{ position: 'absolute', width: 0, height: 0 }}
        >
          <defs>
            <filter
              id={id}
              x={`${-margin}%`}
              y={`${-margin}%`}
              width={`${100 + margin * 2}%`}
              height={`${100 + margin * 2}%`}
              colorInterpolationFilters="sRGB"
            >
              {layers.map((layer, index) => (
                <Fragment key={index}>
                  <feMorphology
                    in="SourceAlpha"
                    operator={
                      layer.spread < 0 !== layer.inside ? 'erode' : 'dilate'
                    }
                    radius={Math.abs(layer.spread)}
                    result={`spread-${index}`}
                  />
                  <feGaussianBlur
                    in={`spread-${index}`}
                    stdDeviation={layer.blur / 2}
                    result={`blur-${index}`}
                  />
                  <feOffset
                    in={`blur-${index}`}
                    dx={layer.x}
                    dy={layer.y}
                    result={`offset-${index}`}
                  />
                  {layer.inside && (
                    <feComposite
                      in="SourceAlpha"
                      in2={`offset-${index}`}
                      operator="out"
                      result={`inner-${index}`}
                    />
                  )}
                  <feFlood floodColor={layer.color} result={`color-${index}`} />
                  <feComposite
                    in={`color-${index}`}
                    in2={`${layer.inside ? 'inner' : 'offset'}-${index}`}
                    operator="in"
                    result={`shadow-${index}`}
                  />
                </Fragment>
              ))}
              <feMerge>
                {order
                  .filter((layer) => !layer.inside)
                  .map((layer) => (
                    <feMergeNode
                      key={layer.index}
                      in={`shadow-${layer.index}`}
                    />
                  ))}
                <feMergeNode in="SourceGraphic" />
                {order
                  .filter((layer) => layer.inside)
                  .map((layer) => (
                    <feMergeNode
                      key={layer.index}
                      in={`shadow-${layer.index}`}
                    />
                  ))}
              </feMerge>
            </filter>
          </defs>
        </svg>
      )}
      {children}
    </span>
  );
}

export function ThemedCheckbox({
  appearance,
  className,
  style,
  children,
  indicatorStyle,
  indicatorAppearance,
  onFocus,
  onBlur,
  onPointerEnter,
  onPointerLeave,
  ...props
}: React.ComponentProps<typeof Checkbox.Root> & {
  appearance: ChoiceAppearance;
  indicatorStyle?: Checkbox.Indicator.Props['style'];
  indicatorAppearance?: (state: Checkbox.Indicator.State) => ComponentStyle;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <Checkbox.Root
      data-slot="checkbox"
      {...props}
      className={(state) =>
        [
          'themed-checkbox',
          typeof className === 'function' ? className(state) : className,
        ]
          .filter(Boolean)
          .join(' ')
      }
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        onPointerLeave?.(event);
      }}
      style={(state) => {
        const resolved =
          typeof appearance === 'function'
            ? appearance({ ...state, hovered, focused })
            : appearance;
        const unselected =
          typeof appearance === 'function'
            ? appearance({
                ...state,
                checked: false,
                indeterminate: false,
                hovered,
                focused,
              })
            : undefined;
        // Keep the selected paint available while its layer shrinks away.
        const selected =
          typeof appearance === 'function'
            ? appearance({ ...state, checked: true, hovered, focused })
            : appearance;
        return {
          ...componentEffectStyle(resolved),
          backgroundImage: unselected?.backgroundImage,
          backgroundColor: unselected?.background,
          width: resolved.controlSize,
          height: resolved.controlSize,
          borderWidth: 0,
          borderStyle: 'none',
          borderRadius: componentRadius(resolved),
          boxShadow: resolved.borderInset
            ? resolved.shadow
            : componentBoxShadow(resolved),
          // Inset edges sit above the animated fill instead of behind it.
          '--control-inset-shadow': resolved.borderInset
            ? componentBoxShadow({ ...resolved, shadow: 'none' })
            : 'none',
          '--control-fill': selected.background,
          '--control-fill-image': selected.backgroundImage ?? 'none',
          '--control-gap': `${resolved.gap}px`,
          '--control-ink': resolved.foreground,
          '--control-icon-size': `${resolved.controlSize * 0.7}px`,
          ...(typeof style === 'function' ? style(state) : style),
        } as CSSProperties;
      }}
    >
      {children === undefined ? (
        <Checkbox.Indicator
          keepMounted
          data-slot="checkbox-indicator"
          style={indicatorStyle}
          render={(indicatorProps, state) => (
            <CheckboxMark
              {...indicatorProps}
              appearance={indicatorAppearance?.(state)}
            >
              {state.indeterminate ? (
                <Minus aria-hidden="true" />
              ) : (
                <Check aria-hidden="true" />
              )}
            </CheckboxMark>
          )}
        />
      ) : (
        children
      )}
    </Checkbox.Root>
  );
}

export function ThemedSwitch({
  appearance,
  className,
  style,
  children,
  thumbStyle,
  onFocus,
  onBlur,
  onPointerEnter,
  onPointerLeave,
  ...props
}: React.ComponentProps<typeof Switch.Root> & {
  appearance: ChoiceAppearance;
  thumbStyle?: Switch.Thumb.Props['style'];
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <Switch.Root
      data-slot="switch"
      {...props}
      className={(state) =>
        [
          'themed-switch',
          typeof className === 'function' ? className(state) : className,
        ]
          .filter(Boolean)
          .join(' ')
      }
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        onPointerLeave?.(event);
      }}
      style={(state) => {
        const resolved =
          typeof appearance === 'function'
            ? appearance({ ...state, hovered, focused })
            : appearance;
        const inset = resolved.controlSize / 8;
        const thumbSize = Math.max(0, resolved.controlSize - inset * 2);
        return {
          ...componentEffectStyle(resolved),
          backgroundImage: resolved.backgroundImage,
          backgroundColor:
            typeof appearance === 'function' ? resolved.background : undefined,
          width: resolved.controlSize * 1.75,
          height: resolved.controlSize,
          borderWidth: 0,
          borderStyle: 'none',
          borderRadius: componentRadius(resolved),
          boxShadow: componentBoxShadow(resolved),
          '--control-fill': resolved.background,
          '--control-gap': `${resolved.gap}px`,
          '--control-ink': resolved.foreground,
          '--switch-inset': `${inset}px`,
          '--switch-thumb-size': `${thumbSize}px`,
          '--switch-travel': `${resolved.controlSize * 0.75}px`,
          ...(typeof style === 'function' ? style(state) : style),
        } as CSSProperties;
      }}
    >
      {children === undefined ? (
        <Switch.Thumb className="themed-switch-thumb" style={thumbStyle} />
      ) : (
        children
      )}
    </Switch.Root>
  );
}
