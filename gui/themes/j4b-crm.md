# J4B CRM

Generated from the current project, including edits awaiting autosave. Return to the [theme index](../themes.md). Install the selected fonts and icons using the setup below; assets are acquired separately from their official sources.

## Font and icon setup

Follow [asset installation](../assets.md) when implementing this theme. Download and configure the selected free assets from their official sources; no font files or icon artwork are bundled. Weights below are the authored requests: load matching static faces or a variable range and report any unavailable weight. Register the exact family aliases below, or map the role tokens to the loader’s actual family.

| Selected font | Roles | Weights | Family stack | Setup |
| --- | --- | --- | --- | --- |
| <code>Timeless Grotesk</code> (free) | display, body, data | 400, 500, 600 | <code>"Timeless Grotesk", sans-serif</code> | Download and load [Timeless Grotesk](https://timeless.co/type) in the app. Use the vendor’s Grotesk cut; if using Timeless Sans variable files, pin STYL to 0, with ital 0 for upright or 100 for required italic faces. |

### Icons

Selected: [Lucide](https://lucide.dev/guide/react/getting-started), outlined. Install and wire the selected free pack (React: <code>lucide-react</code>); reuse it if already installed. Use the official adapter for other frameworks.

Preserve icon size, color, weight, style, and accessible names. Match the selected style only where the pack supports it; Lucide’s official pack supplies outlines, so report a filled-style gap rather than claiming exact filled artwork. Keep existing package versions and add only missing packages using the receiving project’s package manager.

## Foundations

These foundations describe the captured theme resolved by the bundled GraphicalProvider. The name below is document.theme.name, an internal style identity used by the components; displayName is the project’s visible name. Preserve it and the provider’s resolved --theme-name even when they differ from each other or from the project’s display name. Use document.name for visible labels.

```json
{
  "name": "Atlas",
  "text": {
    "l": {
      "size": 23,
      "lineHeight": 31
    },
    "m": {
      "size": 16,
      "lineHeight": 23
    },
    "s": {
      "size": 14,
      "lineHeight": 19
    },
    "xl": {
      "size": 35,
      "lineHeight": 39
    },
    "xs": {
      "size": 12,
      "lineHeight": 16
    },
    "xxl": {
      "size": 47,
      "lineHeight": 50
    },
    "xxs": {
      "size": 10,
      "lineHeight": 14
    }
  },
  "fonts": {
    "body": {
      "family": "\"Timeless Grotesk\", sans-serif",
      "weights": {
        "heavy": 600,
        "medium": 500,
        "regular": 400
      }
    },
    "data": {
      "family": "\"Timeless Grotesk\", sans-serif",
      "weights": {
        "heavy": 600,
        "medium": 500,
        "regular": 400
      }
    },
    "display": {
      "family": "\"Timeless Grotesk\", sans-serif",
      "weights": {
        "heavy": 600,
        "medium": 500,
        "regular": 400
      }
    }
  },
  "border": {
    "l": 0,
    "m": 0,
    "s": 0,
    "none": 0
  },
  "radius": {
    "l": 19,
    "m": 14,
    "s": 10,
    "xl": 28,
    "xs": 5,
    "full": 9999,
    "zero": 0
  },
  "shadows": {
    "l": {
      "x": 0,
      "y": 16,
      "blur": 48,
      "color": {
        "dark": "neutral-1",
        "light": "neutral-10"
      },
      "spread": 0,
      "opacity": 0
    },
    "m": {
      "x": 0,
      "y": 8,
      "blur": 24,
      "color": {
        "dark": "neutral-1",
        "light": "neutral-10"
      },
      "spread": 0,
      "opacity": 12
    },
    "s": {
      "x": 0,
      "y": 2,
      "blur": 4,
      "color": {
        "dark": "neutral-1",
        "light": "neutral-10"
      },
      "spread": 0,
      "opacity": 0
    }
  },
  "spacing": {
    "l": 22,
    "m": 15,
    "s": 11,
    "xl": 29,
    "xs": 7,
    "xxl": 44,
    "xxs": 4,
    "zero": 0
  },
  "animation": {
    "type": "spring",
    "large": {
      "type": "spring",
      "bounce": 0.3,
      "easing": [
        0.16,
        1,
        0.3,
        1
      ],
      "duration": 280,
      "visualDuration": 0.36
    },
    "bounce": 0.2,
    "easing": [
      0.16,
      1,
      0.3,
      1
    ],
    "duration": 160,
    "popupScale": 0.96,
    "pressDistance": 1,
    "visualDuration": 0.2
  },
  "iconStyle": "outlined",
  "iconFamily": "Lucide",
  "neutralTone": "cool",
  "buttonRadius": "s",
  "colorEmphasis": 69.2193928112919,
  "letterSpacing": {
    "l": 0.01,
    "m": 0,
    "s": -0.01,
    "xl": 0.02,
    "xs": -0.02
  },
  "primaryForeground": {
    "dark": "neutral-2",
    "light": "neutral-2"
  },
  "adjustmentBaseline": {
    "text": {
      "l": {
        "size": 24,
        "lineHeight": 32
      },
      "m": {
        "size": 16,
        "lineHeight": 24
      },
      "s": {
        "size": 14,
        "lineHeight": 20
      },
      "xl": {
        "size": 36,
        "lineHeight": 40
      },
      "xs": {
        "size": 12,
        "lineHeight": 16
      },
      "xxl": {
        "size": 48,
        "lineHeight": 52
      },
      "xxs": {
        "size": 10,
        "lineHeight": 14
      }
    },
    "textM": 16,
    "spacing": {
      "l": 24,
      "m": 16,
      "s": 12,
      "xl": 32,
      "xs": 8,
      "xxl": 48,
      "xxs": 4,
      "zero": 0
    },
    "version": 1,
    "character": {
      "border": {
        "l": 0,
        "m": 0,
        "s": 0,
        "none": 0
      },
      "radius": {
        "l": 17.84,
        "m": 12.16,
        "s": 8.16,
        "xl": 27.52,
        "xs": 4.08,
        "full": 9999,
        "zero": 0
      },
      "profile": "atlas",
      "weights": {
        "body": {
          "heavy": 600,
          "medium": 500,
          "regular": 400
        },
        "data": {
          "heavy": 600,
          "medium": 500,
          "regular": 400
        },
        "display": {
          "heavy": 600,
          "medium": 500,
          "regular": 400
        }
      },
      "buttonRadius": "s",
      "colorEmphasis": 52
    }
  },
  "primaryActionColor": "color-1",
  "displayName": "J4B CRM"
}
```

## light CSS variables

GraphicalProvider already defines these variables for this mode and carries them into portalled components. Use this table to verify the integration. Preserve its internal --theme-name value; do not rename it to match the project title. Keep application styles linked to these variables.

| Variable | Value |
| --- | --- |
| `--theme-name` | Felt |
| `--theme-icon-family` | Lucide |
| `--theme-icon-style` | outlined |
| `--theme-hugeicons-variant` | stroke-standard |
| `--theme-icon-weight` | initial |
| `--theme-icon-stroke-width` | initial |
| `--theme-icon-thin-display` | initial |
| `--theme-icon-light-display` | initial |
| `--theme-icon-regular-display` | initial |
| `--theme-icon-bold-display` | initial |
| `--toolbar-divider-bleed` | 0 |
| `--focus-ring-outline` | initial |
| `--icon-stroke-width` | var(--theme-icon-stroke-width, 2) |
| `--icon-light-display` | var(--theme-icon-light-display, none) |
| `--icon-regular-display` | var(--theme-icon-regular-display, inline) |
| `--icon-bold-display` | var(--theme-icon-bold-display, none) |
| `--motion-duration` | 400ms |
| `--motion-easing` | linear(0, 0.2375, 0.5904, 0.8358, 0.9599, 1.0061, 1.0152, 1.0116, 1.0062, 1.0025, 1.0006, 0.9999, 1) |
| `--motion-type` | spring |
| `--motion-visual-duration` | 0.2 |
| `--motion-bounce` | 0.2 |
| `--motion-enabled` | 1 |
| `--motion-small-iterations` | infinite |
| `--motion-large-duration` | 600ms |
| `--motion-large-easing` | linear(0, 0.0846, 0.2691, 0.4778, 0.6674, 0.8179, 0.9249, 0.9926, 1.0293, 1.0442, 1.0452, 1.0388, 1.0296, 1.0202, 1.0121, 1.0061, 1.0019, 0.9995, 0.9983, 1) |
| `--motion-large-type` | spring |
| `--motion-large-visual-duration` | 0.36 |
| `--motion-large-bounce` | 0.3 |
| `--motion-large-iterations` | infinite |
| `--motion-popup-scale` | 0.96 |
| `--motion-press-distance` | 1px |
| `--option-badge-background` | #0088ff |
| `--option-badge-foreground` | #fbfbfc |
| `--navigation-active-foreground` | #fbfbfc |
| `--emphasis-chart-fill` | #0088ff33 |
| `--emphasis-balance-background` | #ffd0b0 |
| `--emphasis-rewards-background` | #f3f4f6 |
| `--emphasis-icon-background` | #f3f4f6 |
| `--emphasis-icon-foreground` | #000000 |
| `--emphasis-type-background` | #f3f4f6 |
| `--emphasis-type-foreground` | #000000 |
| `--navigation-active-background` | #0088ff |
| `--surface-raised-image` | none |
| `--surface-raised-shadow` | 0 0 0 0 transparent |
| `--surface-recessed-image` | none |
| `--surface-recessed-shadow` | 0 0 0 0 transparent |
| `--space-zero` | 0px |
| `--space-xxs` | 4px |
| `--space-xs` | 7px |
| `--space-s` | 11px |
| `--space-m` | 15px |
| `--space-l` | 22px |
| `--space-xl` | 29px |
| `--space-xxl` | 44px |
| `--tracking-xs` | -0.02em |
| `--tracking-s` | -0.01em |
| `--tracking-m` | 0em |
| `--tracking-l` | 0.01em |
| `--tracking-xl` | 0.02em |
| `--size-xxs` | 10px |
| `--line-xxs` | 14px |
| `--letter-spacing-xxs` | 0.02em |
| `--display-size-xxs` | 10px |
| `--display-line-xxs` | 14px |
| `--display-letter-spacing-xxs` | 0.02em |
| `--size-xs` | 12px |
| `--line-xs` | 16px |
| `--letter-spacing-xs` | 0.01em |
| `--display-size-xs` | 12px |
| `--display-line-xs` | 16px |
| `--display-letter-spacing-xs` | 0.01em |
| `--size-s` | 14px |
| `--line-s` | 19px |
| `--letter-spacing-s` | 0.01em |
| `--display-size-s` | 14px |
| `--display-line-s` | 19px |
| `--display-letter-spacing-s` | 0.01em |
| `--size-m` | 16px |
| `--line-m` | 23px |
| `--letter-spacing-m` | 0em |
| `--display-size-m` | 16px |
| `--display-line-m` | 23px |
| `--display-letter-spacing-m` | 0em |
| `--size-l` | 23px |
| `--line-l` | 31px |
| `--letter-spacing-l` | -0.01em |
| `--display-size-l` | 23px |
| `--display-line-l` | 31px |
| `--display-letter-spacing-l` | -0.01em |
| `--size-xl` | 35px |
| `--line-xl` | 39px |
| `--letter-spacing-xl` | -0.01em |
| `--display-size-xl` | 35px |
| `--display-line-xl` | 39px |
| `--display-letter-spacing-xl` | -0.01em |
| `--size-xxl` | 47px |
| `--line-xxl` | 50px |
| `--letter-spacing-xxl` | -0.02em |
| `--display-size-xxl` | 47px |
| `--display-line-xxl` | 50px |
| `--display-letter-spacing-xxl` | -0.02em |
| `--radius-zero` | 0px |
| `--radius-xs` | 5px |
| `--radius-s` | 10px |
| `--radius-m` | 14px |
| `--radius-l` | 19px |
| `--radius-xl` | 28px |
| `--radius-full` | 9999px |
| `--border-none` | 0px |
| `--border-s` | 0px |
| `--border-m` | 0px |
| `--border-l` | 0px |
| `--border-default-color` | #e5e7eb33 |
| `--border-shadow-none` | 0 0 0 0 transparent |
| `--border-shadow-s` | 0 0 0 0 transparent |
| `--border-shadow-m` | 0 0 0 0 transparent |
| `--border-shadow-l` | 0 0 0 0 transparent |
| `--font-body` | "Timeless Grotesk", sans-serif |
| `--weight-body-regular` | 400 |
| `--weight-body-medium` | 500 |
| `--weight-body-heavy` | 600 |
| `--font-display` | "Timeless Grotesk", sans-serif |
| `--weight-display-regular` | 400 |
| `--weight-display-medium` | 500 |
| `--weight-display-heavy` | 600 |
| `--font-data` | "Timeless Grotesk", sans-serif |
| `--weight-data-regular` | 400 |
| `--weight-data-medium` | 500 |
| `--weight-data-heavy` | 600 |
| `--color-none` | transparent |
| `--color-1` | #0088ff |
| `--color-1-translucent` | #0088ff66 |
| `--color-1-transparent` | #0088ff33 |
| `--color-2` | #07376b |
| `--color-2-translucent` | #07376b66 |
| `--color-2-transparent` | #07376b33 |
| `--color-3` | #d4f5a4 |
| `--color-3-translucent` | #d4f5a466 |
| `--color-3-transparent` | #d4f5a433 |
| `--color-4` | #ffd0b0 |
| `--color-4-translucent` | #ffd0b066 |
| `--color-4-transparent` | #ffd0b033 |
| `--neutral-1` | #ffffff |
| `--neutral-1-translucent` | #ffffff66 |
| `--neutral-1-transparent` | #ffffff33 |
| `--neutral-2` | #fbfbfc |
| `--neutral-2-translucent` | #fbfbfc66 |
| `--neutral-2-transparent` | #fbfbfc33 |
| `--neutral-3` | #f3f4f6 |
| `--neutral-3-translucent` | #f3f4f666 |
| `--neutral-3-transparent` | #f3f4f633 |
| `--neutral-4` | #e5e7eb |
| `--neutral-4-translucent` | #e5e7eb66 |
| `--neutral-4-transparent` | #e5e7eb33 |
| `--neutral-5` | #c8ced5 |
| `--neutral-5-translucent` | #c8ced566 |
| `--neutral-5-transparent` | #c8ced533 |
| `--neutral-6` | #9ca2a9 |
| `--neutral-6-translucent` | #9ca2a966 |
| `--neutral-6-transparent` | #9ca2a933 |
| `--neutral-7` | #787e84 |
| `--neutral-7-translucent` | #787e8466 |
| `--neutral-7-transparent` | #787e8433 |
| `--neutral-8` | #51565c |
| `--neutral-8-translucent` | #51565c66 |
| `--neutral-8-transparent` | #51565c33 |
| `--neutral-9` | #2f3439 |
| `--neutral-9-translucent` | #2f343966 |
| `--neutral-9-transparent` | #2f343933 |
| `--neutral-10` | #000000 |
| `--neutral-10-translucent` | #00000066 |
| `--neutral-10-transparent` | #00000033 |
| `--success` | #00906c |
| `--success-translucent` | #00906c66 |
| `--success-transparent` | #00906c33 |
| `--warning` | #ffea00 |
| `--warning-translucent` | #ffea0066 |
| `--warning-transparent` | #ffea0033 |
| `--error` | #fc032d |
| `--error-translucent` | #fc032d66 |
| `--error-transparent` | #fc032d33 |
| `--on-color-1` | #fbfbfc |
| `--on-color-2` | #ffffff |
| `--on-color-3` | #000000 |
| `--on-color-4` | #000000 |
| `--on-success` | #000000 |
| `--on-warning` | #000000 |
| `--on-error` | #000000 |
| `--on-neutral-1` | #000000 |
| `--on-neutral-2` | #000000 |
| `--on-neutral-3` | #000000 |
| `--on-neutral-4` | #000000 |
| `--on-neutral-5` | #000000 |
| `--on-neutral-6` | #000000 |
| `--on-neutral-7` | #000000 |
| `--on-neutral-8` | #ffffff |
| `--on-neutral-9` | #ffffff |
| `--on-neutral-10` | #ffffff |
| `--shadow-none` | none |
| `--shadow-s` | 0px 2px 4px 0px #00000000 |
| `--shadow-m` | 0px 2px 6px 0px #0000000d, 0px 8px 24px 0px #00000013 |
| `--shadow-l` | 0px 16px 48px 0px #00000000 |
| `--cte-canvas` | #ffffff |
| `--cte-surface` | #fbfbfc |
| `--cte-surface-muted` | #f3f4f6 |
| `--cte-text` | #000000 |
| `--cte-text-muted` | #787e84 |
| `--cte-border` | #e5e7eb33 |
| `--cte-accent` | #0088ff |
| `--cte-accent-text` | #fbfbfc |
| `--cte-danger` | #fc032d |
| `--cte-focus` | #0088ff |
| `--cte-font` | "Timeless Grotesk", sans-serif |
| `--cte-font-size` | 14px |
| `--cte-font-weight` | 400 |
| `--cte-line-height` | 19px |
| `--cte-letter-spacing` | 0.01em |
| `--cte-detail-font-size` | 12px |
| `--cte-detail-line-height` | 16px |
| `--cte-detail-letter-spacing` | 0.01em |

## dark CSS variables

GraphicalProvider already defines these variables for this mode and carries them into portalled components. Use this table to verify the integration. Preserve its internal --theme-name value; do not rename it to match the project title. Keep application styles linked to these variables.

| Variable | Value |
| --- | --- |
| `--theme-name` | Felt |
| `--theme-icon-family` | Lucide |
| `--theme-icon-style` | outlined |
| `--theme-hugeicons-variant` | stroke-standard |
| `--theme-icon-weight` | initial |
| `--theme-icon-stroke-width` | initial |
| `--theme-icon-thin-display` | initial |
| `--theme-icon-light-display` | initial |
| `--theme-icon-regular-display` | initial |
| `--theme-icon-bold-display` | initial |
| `--toolbar-divider-bleed` | 0 |
| `--focus-ring-outline` | initial |
| `--icon-stroke-width` | var(--theme-icon-stroke-width, 2) |
| `--icon-light-display` | var(--theme-icon-light-display, none) |
| `--icon-regular-display` | var(--theme-icon-regular-display, inline) |
| `--icon-bold-display` | var(--theme-icon-bold-display, none) |
| `--motion-duration` | 400ms |
| `--motion-easing` | linear(0, 0.2375, 0.5904, 0.8358, 0.9599, 1.0061, 1.0152, 1.0116, 1.0062, 1.0025, 1.0006, 0.9999, 1) |
| `--motion-type` | spring |
| `--motion-visual-duration` | 0.2 |
| `--motion-bounce` | 0.2 |
| `--motion-enabled` | 1 |
| `--motion-small-iterations` | infinite |
| `--motion-large-duration` | 600ms |
| `--motion-large-easing` | linear(0, 0.0846, 0.2691, 0.4778, 0.6674, 0.8179, 0.9249, 0.9926, 1.0293, 1.0442, 1.0452, 1.0388, 1.0296, 1.0202, 1.0121, 1.0061, 1.0019, 0.9995, 0.9983, 1) |
| `--motion-large-type` | spring |
| `--motion-large-visual-duration` | 0.36 |
| `--motion-large-bounce` | 0.3 |
| `--motion-large-iterations` | infinite |
| `--motion-popup-scale` | 0.96 |
| `--motion-press-distance` | 1px |
| `--option-badge-background` | #0088ff |
| `--option-badge-foreground` | #fbfbfc |
| `--navigation-active-foreground` | #fbfbfc |
| `--emphasis-chart-fill` | #0088ff33 |
| `--emphasis-balance-background` | #ffd0b0 |
| `--emphasis-rewards-background` | #272b31 |
| `--emphasis-icon-background` | #272b31 |
| `--emphasis-icon-foreground` | #ffffff |
| `--emphasis-type-background` | #272b31 |
| `--emphasis-type-foreground` | #ffffff |
| `--navigation-active-background` | #0088ff |
| `--surface-raised-image` | none |
| `--surface-raised-shadow` | 0 0 0 0 transparent |
| `--surface-recessed-image` | none |
| `--surface-recessed-shadow` | 0 0 0 0 transparent |
| `--space-zero` | 0px |
| `--space-xxs` | 4px |
| `--space-xs` | 7px |
| `--space-s` | 11px |
| `--space-m` | 15px |
| `--space-l` | 22px |
| `--space-xl` | 29px |
| `--space-xxl` | 44px |
| `--tracking-xs` | -0.02em |
| `--tracking-s` | -0.01em |
| `--tracking-m` | 0em |
| `--tracking-l` | 0.01em |
| `--tracking-xl` | 0.02em |
| `--size-xxs` | 10px |
| `--line-xxs` | 14px |
| `--letter-spacing-xxs` | 0.02em |
| `--display-size-xxs` | 10px |
| `--display-line-xxs` | 14px |
| `--display-letter-spacing-xxs` | 0.02em |
| `--size-xs` | 12px |
| `--line-xs` | 16px |
| `--letter-spacing-xs` | 0.01em |
| `--display-size-xs` | 12px |
| `--display-line-xs` | 16px |
| `--display-letter-spacing-xs` | 0.01em |
| `--size-s` | 14px |
| `--line-s` | 19px |
| `--letter-spacing-s` | 0.01em |
| `--display-size-s` | 14px |
| `--display-line-s` | 19px |
| `--display-letter-spacing-s` | 0.01em |
| `--size-m` | 16px |
| `--line-m` | 23px |
| `--letter-spacing-m` | 0em |
| `--display-size-m` | 16px |
| `--display-line-m` | 23px |
| `--display-letter-spacing-m` | 0em |
| `--size-l` | 23px |
| `--line-l` | 31px |
| `--letter-spacing-l` | -0.01em |
| `--display-size-l` | 23px |
| `--display-line-l` | 31px |
| `--display-letter-spacing-l` | -0.01em |
| `--size-xl` | 35px |
| `--line-xl` | 39px |
| `--letter-spacing-xl` | -0.01em |
| `--display-size-xl` | 35px |
| `--display-line-xl` | 39px |
| `--display-letter-spacing-xl` | -0.01em |
| `--size-xxl` | 47px |
| `--line-xxl` | 50px |
| `--letter-spacing-xxl` | -0.02em |
| `--display-size-xxl` | 47px |
| `--display-line-xxl` | 50px |
| `--display-letter-spacing-xxl` | -0.02em |
| `--radius-zero` | 0px |
| `--radius-xs` | 5px |
| `--radius-s` | 10px |
| `--radius-m` | 14px |
| `--radius-l` | 19px |
| `--radius-xl` | 28px |
| `--radius-full` | 9999px |
| `--border-none` | 0px |
| `--border-s` | 0px |
| `--border-m` | 0px |
| `--border-l` | 0px |
| `--border-default-color` | #393e4333 |
| `--border-shadow-none` | 0 0 0 0 transparent |
| `--border-shadow-s` | 0 0 0 0 transparent |
| `--border-shadow-m` | 0 0 0 0 transparent |
| `--border-shadow-l` | 0 0 0 0 transparent |
| `--font-body` | "Timeless Grotesk", sans-serif |
| `--weight-body-regular` | 400 |
| `--weight-body-medium` | 500 |
| `--weight-body-heavy` | 600 |
| `--font-display` | "Timeless Grotesk", sans-serif |
| `--weight-display-regular` | 400 |
| `--weight-display-medium` | 500 |
| `--weight-display-heavy` | 600 |
| `--font-data` | "Timeless Grotesk", sans-serif |
| `--weight-data-regular` | 400 |
| `--weight-data-medium` | 500 |
| `--weight-data-heavy` | 600 |
| `--color-none` | transparent |
| `--color-1` | #0088ff |
| `--color-1-translucent` | #0088ff66 |
| `--color-1-transparent` | #0088ff33 |
| `--color-2` | #07376b |
| `--color-2-translucent` | #07376b66 |
| `--color-2-transparent` | #07376b33 |
| `--color-3` | #d4f5a4 |
| `--color-3-translucent` | #d4f5a466 |
| `--color-3-transparent` | #d4f5a433 |
| `--color-4` | #ffd0b0 |
| `--color-4-translucent` | #ffd0b066 |
| `--color-4-transparent` | #ffd0b033 |
| `--neutral-1` | #000000 |
| `--neutral-1-translucent` | #00000066 |
| `--neutral-1-transparent` | #00000033 |
| `--neutral-2` | #1c2026 |
| `--neutral-2-translucent` | #1c202666 |
| `--neutral-2-transparent` | #1c202633 |
| `--neutral-3` | #272b31 |
| `--neutral-3-translucent` | #272b3166 |
| `--neutral-3-transparent` | #272b3133 |
| `--neutral-4` | #393e43 |
| `--neutral-4-translucent` | #393e4366 |
| `--neutral-4-transparent` | #393e4333 |
| `--neutral-5` | #52575d |
| `--neutral-5-translucent` | #52575d66 |
| `--neutral-5-transparent` | #52575d33 |
| `--neutral-6` | #7e848a |
| `--neutral-6-translucent` | #7e848a66 |
| `--neutral-6-transparent` | #7e848a33 |
| `--neutral-7` | #a6acb3 |
| `--neutral-7-translucent` | #a6acb366 |
| `--neutral-7-transparent` | #a6acb333 |
| `--neutral-8` | #cad0d7 |
| `--neutral-8-translucent` | #cad0d766 |
| `--neutral-8-transparent` | #cad0d733 |
| `--neutral-9` | #f3f4f6 |
| `--neutral-9-translucent` | #f3f4f666 |
| `--neutral-9-transparent` | #f3f4f633 |
| `--neutral-10` | #ffffff |
| `--neutral-10-translucent` | #ffffff66 |
| `--neutral-10-transparent` | #ffffff33 |
| `--success` | #00906c |
| `--success-translucent` | #00906c66 |
| `--success-transparent` | #00906c33 |
| `--warning` | #ffea00 |
| `--warning-translucent` | #ffea0066 |
| `--warning-transparent` | #ffea0033 |
| `--error` | #fc032d |
| `--error-translucent` | #fc032d66 |
| `--error-transparent` | #fc032d33 |
| `--on-color-1` | #1c2026 |
| `--on-color-2` | #ffffff |
| `--on-color-3` | #000000 |
| `--on-color-4` | #000000 |
| `--on-success` | #000000 |
| `--on-warning` | #000000 |
| `--on-error` | #000000 |
| `--on-neutral-1` | #ffffff |
| `--on-neutral-2` | #ffffff |
| `--on-neutral-3` | #ffffff |
| `--on-neutral-4` | #ffffff |
| `--on-neutral-5` | #ffffff |
| `--on-neutral-6` | #000000 |
| `--on-neutral-7` | #000000 |
| `--on-neutral-8` | #000000 |
| `--on-neutral-9` | #000000 |
| `--on-neutral-10` | #000000 |
| `--shadow-none` | none |
| `--shadow-s` | 0px 2px 4px 0px #00000000 |
| `--shadow-m` | 0px 2px 6px 0px #0000000d, 0px 8px 24px 0px #00000013 |
| `--shadow-l` | 0px 16px 48px 0px #00000000 |
| `--cte-canvas` | #000000 |
| `--cte-surface` | #1c2026 |
| `--cte-surface-muted` | #272b31 |
| `--cte-text` | #ffffff |
| `--cte-text-muted` | #a6acb3 |
| `--cte-border` | #393e4333 |
| `--cte-accent` | #0088ff |
| `--cte-accent-text` | #1c2026 |
| `--cte-danger` | #fc032d |
| `--cte-focus` | #0088ff |
| `--cte-font` | "Timeless Grotesk", sans-serif |
| `--cte-font-size` | 14px |
| `--cte-font-weight` | 400 |
| `--cte-line-height` | 19px |
| `--cte-letter-spacing` | 0.01em |
| `--cte-detail-font-size` | 12px |
| `--cte-detail-line-height` | 16px |
| `--cte-detail-letter-spacing` | 0.01em |

## Authored component assignments

These are project edits. The [component reference](j4b-crm-components.md) includes the effective assignments with defaults and shared parts resolved.

```json
{
  "componentTokens": {
    "button:ghost:rest": {
      "paddingX": "l",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "button:danger:rest": {
      "paddingX": "l",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "input:default:rest": {
      "paddingX": "m",
      "background": "neutral-3",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "button:outline:rest": {
      "paddingX": "l",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "button:primary:rest": {
      "paddingX": "l",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "select:default:rest": {
      "paddingX": "m",
      "background": "neutral-3",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "button:secondary:rest": {
      "paddingX": "l",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "combobox:default:rest": {
      "paddingX": "m",
      "background": "neutral-3",
      "paddingTop": "s",
      "paddingBottom": "s"
    },
    "menu:default:part:option:rest": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    },
    "slider:default:part:thumb:rest": {
      "controlSize": "l"
    },
    "slider:default:part:track:rest": {
      "controlSize": "xl"
    },
    "switch:default:part:control:rest": {
      "controlSize": "xl"
    },
    "combobox:default:part:option:rest": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    },
    "menu:default:part:option:selected": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    },
    "otp-field:default:part:input:rest": {
      "paddingX": "s",
      "paddingTop": "xs",
      "paddingLeft": "s",
      "paddingRight": "s",
      "paddingBottom": "xs"
    },
    "checkbox:default:part:control:rest": {
      "controlSize": "l"
    },
    "autocomplete:default:part:input:rest": {
      "paddingX": "s",
      "paddingTop": "s",
      "paddingLeft": "s",
      "paddingRight": "s",
      "paddingBottom": "s"
    },
    "autocomplete:default:part:option:rest": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    },
    "combobox:default:part:option:selected": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    },
    "autocomplete:default:part:popover:rest": {
      "radius": "s"
    },
    "autocomplete:default:part:option:selected": {
      "paddingX": "xs",
      "paddingTop": "xs",
      "paddingLeft": "xs",
      "paddingRight": "xs",
      "paddingBottom": "xs"
    }
  },
  "componentVariants": {}
}
```
