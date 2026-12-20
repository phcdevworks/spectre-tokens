"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default,
  generateCssVariables: () => generateCssVariables,
  tokens: () => tokens
});
module.exports = __toCommonJS(index_exports);

// src/generated/tokens.ts
var coreTokens = {
  "component": {
    "card": {
      "text": "{colors.neutral.900}",
      "textMuted": "{colors.neutral.600}",
      "padding": {
        "sm": "1.5rem",
        "md": "2rem",
        "lg": "2.5rem"
      },
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "choiceCard": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "border": "{colors.neutral.300}",
      "hoverBorder": "{colors.neutral.400}",
      "selectedBg": "{colors.info.50}",
      "selectedBorder": "{colors.brand.600}",
      "disabledBg": "{colors.neutral.50}",
      "disabledText": "{colors.neutral.400}",
      "focusRing": "{buttons.primary.focusRing}"
    },
    "input": {
      "text": "{colors.neutral.900}",
      "placeholder": "{colors.neutral.600}"
    },
    "button": {
      "textDefault": "{colors.neutral.900}",
      "textOnPrimary": "{colors.white}"
    },
    "badge": {
      "neutralBg": "{colors.neutral.100}",
      "neutralBgHover": "{colors.neutral.200}",
      "neutralText": "{colors.neutral.700}",
      "brandBg": "{colors.brand.100}",
      "brandBgHover": "{colors.brand.200}",
      "brandText": "{colors.brand.800}",
      "infoBg": "{colors.info.100}",
      "infoBgHover": "{colors.info.200}",
      "infoText": "{colors.info.700}",
      "successBg": "{colors.success.100}",
      "successBgHover": "{colors.success.200}",
      "successText": "{colors.success.800}",
      "warningBg": "{colors.warning.100}",
      "warningBgHover": "{colors.warning.200}",
      "warningText": "{colors.warning.800}",
      "dangerBg": "{colors.error.100}",
      "dangerBgHover": "{colors.error.200}",
      "dangerText": "{colors.error.800}",
      "inverseBg": "{colors.white} / 0.16",
      "inverseBgHover": "{colors.white} / 0.24",
      "inverseText": "{colors.white}",
      "inverseBorder": "{colors.white} / 0.3",
      "dotBorder": "{colors.white}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "iconBox": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.200}",
      "iconDefault": "{colors.info.600}",
      "iconSuccess": "{colors.success.600}",
      "iconWarning": "{colors.warning.700}",
      "iconDanger": "{colors.error.600}",
      "bgBrand": "{colors.brand.50}",
      "iconBrand": "{colors.brand.600}"
    },
    "testimonial": {
      "bg": "{colors.white}",
      "bgHover": "{colors.neutral.50}",
      "border": "{colors.neutral.200}",
      "text": "{colors.neutral.700}",
      "authorName": "{colors.neutral.900}",
      "authorTitle": "{colors.neutral.600}",
      "quoteMark": "{colors.neutral.600}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "pricingCard": {
      "bg": "{colors.white}",
      "bgHover": "{colors.neutral.50}",
      "border": "{colors.neutral.200}",
      "featuredBg": "{colors.info.600}",
      "featuredText": "{colors.white}",
      "featuredBadgeBg": "{colors.warning.500}",
      "featuredBadgeText": "{colors.neutral.900}",
      "price": "{colors.neutral.900}",
      "priceDescription": "{colors.neutral.600}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "rating": {
      "starFilled": "{colors.warning.500}",
      "starEmpty": "{colors.neutral.200}",
      "text": "{colors.neutral.500}"
    },
    "nav": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "link": "{colors.neutral.700}",
      "linkHover": "{colors.brand.600}",
      "linkActive": "{colors.brand.700}",
      "border": "{colors.neutral.200}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "footer": {
      "bg": "{colors.neutral.900}",
      "text": "{colors.neutral.50}",
      "heading": "{colors.white}",
      "muted": "{colors.neutral.400}",
      "link": "{colors.neutral.300}",
      "linkHover": "{colors.brand.400}",
      "border": "{colors.neutral.700}",
      "divider": "{colors.neutral.800}",
      "chipBg": "{colors.neutral.800}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      },
      "light": {
        "bg": "{colors.neutral.100}",
        "text": "{colors.neutral.700}",
        "heading": "{colors.neutral.900}",
        "muted": "{colors.neutral.600}",
        "link": "{colors.neutral.700}",
        "linkHover": "{colors.brand.700}",
        "border": "{colors.neutral.200}",
        "divider": "{colors.neutral.200}",
        "chipBg": "{colors.neutral.200}",
        "accent": {
          "neutral": "{colors.neutral.600}",
          "brand": "{colors.brand.600}",
          "info": "{colors.info.600}",
          "success": "{colors.success.600}",
          "warning": "{colors.warning.600}",
          "danger": "{colors.error.600}",
          "cta": "{colors.brand.600}",
          "accent": "{colors.accent.600}"
        }
      }
    },
    "modal": {
      "bg": "{colors.white}",
      "shadow": "0 20px 48px -12px {colors.black} / 0.20",
      "border": "{colors.neutral.200}",
      "overlay": "{colors.black} / 0.6",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "toast": {
      "neutral": {
        "bg": "{colors.neutral.50}",
        "text": "{colors.neutral.800}",
        "border": "{colors.neutral.200}",
        "icon": "{colors.neutral.600}"
      },
      "success": {
        "bg": "{colors.success.50}",
        "text": "{colors.success.800}",
        "border": "{colors.success.200}",
        "icon": "{colors.success.600}"
      },
      "warning": {
        "bg": "{colors.warning.50}",
        "text": "{colors.warning.800}",
        "border": "{colors.warning.200}",
        "icon": "{colors.warning.600}"
      },
      "danger": {
        "bg": "{colors.error.50}",
        "text": "{colors.error.800}",
        "border": "{colors.error.200}",
        "icon": "{colors.error.600}"
      },
      "info": {
        "bg": "{colors.info.50}",
        "text": "{colors.info.800}",
        "border": "{colors.info.200}",
        "icon": "{colors.info.600}"
      },
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "tooltip": {
      "bg": "{colors.neutral.900}",
      "text": "{colors.white}",
      "border": "{colors.neutral.700}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "dropdown": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.200}",
      "item": {
        "default": "transparent",
        "hover": "{colors.neutral.100}",
        "active": "{colors.info.50}",
        "text": "{colors.neutral.900}",
        "disabledText": "{colors.neutral.400}",
        "selectedBg": "{colors.info.100}",
        "selectedText": "{colors.info.700}"
      },
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      },
      "header": "{colors.neutral.500}",
      "divider": "{colors.neutral.200}"
    },
    "tabs": {
      "list": {
        "bg": "{colors.white}",
        "border": "{colors.neutral.200}"
      },
      "item": {
        "text": "{colors.neutral.600}",
        "hover": {
          "bg": "{colors.neutral.100}"
        },
        "active": {
          "text": "{colors.neutral.900}",
          "indicator": "{colors.brand.600}"
        },
        "focus": {
          "ringColor": "{buttons.primary.focusRing}"
        },
        "disabled": {
          "text": "{colors.neutral.400}"
        }
      },
      "pill": {
        "active": {
          "bg": "{colors.brand.600}",
          "text": "{colors.white}"
        }
      },
      "panel": {
        "bg": "{colors.white}"
      }
    },
    "accordion": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "border": "{colors.neutral.200}",
      "header": {
        "hoverBg": "{colors.neutral.50}"
      },
      "icon": {
        "collapsed": "{colors.neutral.500}",
        "expanded": "{colors.neutral.900}"
      }
    },
    "breadcrumb": {
      "item": {
        "text": "{colors.neutral.600}",
        "hover": {
          "text": "{colors.brand.600}"
        },
        "active": {
          "text": "{colors.neutral.900}"
        }
      },
      "separator": "{colors.neutral.400}"
    },
    "listGroup": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.200}",
      "text": "{colors.neutral.700}",
      "heading": "{colors.neutral.900}",
      "muted": "{colors.neutral.500}",
      "item": {
        "hover": {
          "bg": "{colors.neutral.50}"
        },
        "active": {
          "bg": "{colors.brand.600}",
          "text": "{colors.white}"
        },
        "selected": {
          "bg": "{colors.info.50}"
        },
        "disabled": {
          "text": "{colors.neutral.400}"
        }
      },
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "offcanvas": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "border": "{colors.neutral.200}",
      "overlay": "{colors.black} / 0.6"
    },
    "carousel": {
      "indicator": {
        "default": "{colors.white} / 0.5",
        "active": "{colors.white}"
      },
      "control": {
        "icon": "{colors.white}",
        "bg": "{colors.black} / 0.3"
      },
      "caption": {
        "bg": "{colors.black} / 0.4",
        "text": "{colors.white}"
      }
    },
    "table": {
      "header": {
        "bg": "{colors.neutral.50}",
        "text": "{colors.neutral.700}"
      },
      "text": "{colors.neutral.900}",
      "divider": "{colors.neutral.200}",
      "stripeBg": "{colors.black} / 0.05",
      "hoverBg": "{colors.neutral.100}",
      "selectedBg": "{colors.info.50}",
      "row": {
        "neutral": {
          "bg": "{colors.neutral.100}",
          "text": "{colors.neutral.700}"
        },
        "info": {
          "bg": "{colors.info.100}",
          "text": "{colors.info.700}"
        },
        "success": {
          "bg": "{colors.success.100}",
          "text": "{colors.success.800}"
        },
        "warning": {
          "bg": "{colors.warning.100}",
          "text": "{colors.warning.800}"
        },
        "danger": {
          "bg": "{colors.error.100}",
          "text": "{colors.error.800}"
        }
      },
      "caption": {
        "text": "{colors.neutral.600}"
      },
      "footer": {
        "bg": "{colors.neutral.50}",
        "text": "{colors.neutral.900}"
      }
    },
    "alert": {
      "neutral": {
        "bg": "{colors.neutral.100}",
        "text": "{colors.neutral.700}",
        "border": "{colors.neutral.300}",
        "icon": "{colors.neutral.600}"
      },
      "brand": {
        "bg": "{colors.brand.50}",
        "text": "{colors.brand.700}",
        "border": "{colors.brand.200}",
        "icon": "{colors.brand.600}"
      },
      "info": {
        "bg": "{colors.info.50}",
        "text": "{colors.info.700}",
        "border": "{colors.info.200}",
        "icon": "{colors.info.600}"
      },
      "success": {
        "bg": "{colors.success.50}",
        "text": "{colors.success.800}",
        "border": "{colors.success.200}",
        "icon": "{colors.success.600}"
      },
      "warning": {
        "bg": "{colors.warning.50}",
        "text": "{colors.warning.800}",
        "border": "{colors.warning.200}",
        "icon": "{colors.warning.600}"
      },
      "danger": {
        "bg": "{colors.error.50}",
        "text": "{colors.error.800}",
        "border": "{colors.error.200}",
        "icon": "{colors.error.600}"
      }
    },
    "pagination": {
      "item": {
        "text": "{colors.neutral.700}",
        "hover": {
          "bg": "{colors.neutral.100}"
        },
        "active": {
          "bg": "{colors.brand.600}",
          "text": "{colors.white}"
        },
        "disabled": {
          "text": "{colors.neutral.400}"
        }
      }
    },
    "stepper": {
      "step": {
        "pending": {
          "bg": "{colors.neutral.200}",
          "text": "{colors.neutral.600}"
        },
        "active": {
          "bg": "{colors.brand.600}",
          "text": "{colors.white}"
        },
        "done": {
          "bg": "{colors.success.700}",
          "text": "{colors.white}"
        }
      },
      "tone": {
        "brand": {
          "active": {
            "bg": "{colors.brand.600}",
            "text": "{colors.white}"
          },
          "done": {
            "bg": "{colors.success.700}",
            "text": "{colors.white}"
          }
        },
        "accent": {
          "active": {
            "bg": "{colors.accent.600}",
            "text": "{colors.white}"
          },
          "done": {
            "bg": "{colors.accent.800}",
            "text": "{colors.white}"
          }
        }
      },
      "connector": "{colors.neutral.200}",
      "label": {
        "text": "{colors.neutral.700}"
      }
    },
    "popover": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "muted": "{colors.neutral.600}",
      "border": "{colors.neutral.200}",
      "shadow": "0 12px 32px -8px {colors.black} / 0.18",
      "arrow": "{colors.white}"
    },
    "progress": {
      "track": {
        "bg": "{colors.neutral.200}"
      },
      "indicator": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}"
      },
      "label": {
        "text": "{colors.neutral.700}"
      }
    },
    "loadingIndicator": {
      "default": "{colors.neutral.600}",
      "muted": "{colors.neutral.400}",
      "inverse": "{colors.white}",
      "brand": "{colors.brand.600}",
      "info": "{colors.info.600}",
      "success": "{colors.success.600}",
      "warning": "{colors.warning.600}",
      "danger": "{colors.error.600}"
    },
    "switch": {
      "trackBg": "{colors.neutral.300}",
      "trackCheckedBg": "{colors.info.600}",
      "thumbBg": "{colors.white}",
      "trackDisabledBg": "{colors.neutral.100}",
      "thumbDisabledBg": "{colors.neutral.200}",
      "focusRing": "{buttons.primary.focusRing}"
    },
    "range": {
      "trackBg": "{colors.neutral.200}",
      "trackFilledBg": "{colors.info.600}",
      "thumbBg": "{colors.white}",
      "thumbBorder": "{colors.info.600}",
      "trackDisabledBg": "{colors.neutral.100}",
      "thumbDisabledBorder": "{colors.neutral.300}",
      "focusRing": "{buttons.primary.focusRing}"
    },
    "fileInput": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "text": "{colors.neutral.900}",
      "actionBg": "{colors.neutral.100}",
      "actionText": "{colors.neutral.700}",
      "disabledBg": "{colors.neutral.50}",
      "disabledBorder": "{colors.neutral.200}",
      "disabledText": "{colors.neutral.400}",
      "focusBorder": "{colors.info.600}",
      "borderInvalid": "{colors.error.500}",
      "bgInvalid": "{colors.error.50}",
      "borderSuccess": "{colors.success.600}",
      "bgSuccess": "{colors.success.50}"
    },
    "inputGroup": {
      "addonBg": "{colors.neutral.100}",
      "addonText": "{colors.neutral.600}",
      "addonBorder": "{colors.neutral.500}",
      "focusBorder": "{colors.info.600}",
      "disabledBg": "{colors.neutral.50}",
      "disabledText": "{colors.neutral.400}"
    },
    "datepicker": {
      "panel": {
        "bg": "{colors.white}",
        "border": "{colors.neutral.200}"
      },
      "header": {
        "text": "{colors.neutral.900}"
      },
      "weekday": {
        "text": "{colors.neutral.400}"
      }
    },
    "day": {
      "default": {
        "text": "{colors.neutral.900}",
        "hover": {
          "bg": "{colors.neutral.100}"
        }
      },
      "selected": {
        "bg": "{colors.brand.600}",
        "text": "{colors.white}"
      },
      "today": {
        "ringColor": "{buttons.primary.focusRing}"
      },
      "outsideMonth": {
        "text": "{colors.neutral.300}"
      },
      "disabled": {
        "text": "{colors.neutral.400}"
      }
    },
    "prose": {
      "blockquote": {
        "border": "{colors.neutral.600}",
        "text": "{colors.neutral.600}"
      },
      "code": {
        "bg": "{colors.neutral.100}",
        "text": "{colors.neutral.900}"
      },
      "codeBlock": {
        "bg": "{colors.neutral.100}",
        "text": "{colors.neutral.900}",
        "border": "{colors.neutral.200}"
      },
      "mark": {
        "bg": "{colors.warning.100}",
        "text": "{colors.warning.900}"
      },
      "hr": "{colors.neutral.200}",
      "kbd": {
        "bg": "{colors.neutral.100}",
        "border": "{colors.neutral.300}",
        "text": "{colors.neutral.900}"
      },
      "del": {
        "bg": "{colors.error.100}",
        "text": "{colors.error.800}"
      },
      "ins": {
        "bg": "{colors.success.100}",
        "text": "{colors.success.800}"
      },
      "marker": "{colors.neutral.600}",
      "markerAccent": "{colors.accent.600}",
      "figcaption": {
        "text": "{colors.neutral.600}"
      },
      "dt": {
        "text": "{colors.neutral.900}"
      },
      "dd": {
        "text": "{colors.neutral.700}"
      }
    },
    "externalAuthButton": {
      "bg": "{colors.white}",
      "text": "{colors.neutral.900}",
      "border": "{colors.neutral.300}",
      "hoverBg": "{colors.neutral.50}",
      "activeBg": "{colors.neutral.100}",
      "disabledBg": "{colors.neutral.50}",
      "disabledText": "{colors.neutral.400}",
      "focusRing": "{buttons.primary.focusRing}"
    },
    "checkbox": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "checkedBg": "{colors.info.600}",
      "checkedBorder": "{colors.info.600}",
      "text": "{colors.white}",
      "disabledBg": "{colors.neutral.50}",
      "disabledBorder": "{colors.neutral.200}"
    },
    "radio": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "checkedBg": "{colors.info.600}",
      "checkedBorder": "{colors.info.600}",
      "text": "{colors.white}",
      "disabledBg": "{colors.neutral.50}",
      "disabledBorder": "{colors.neutral.200}"
    },
    "select": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "text": "{colors.neutral.900}",
      "placeholderText": "{colors.neutral.600}",
      "disabledBg": "{colors.neutral.50}",
      "disabledBorder": "{colors.neutral.200}",
      "focusBorder": "{colors.info.600}",
      "borderInvalid": "{colors.error.500}",
      "bgInvalid": "{colors.error.50}",
      "borderSuccess": "{colors.success.600}",
      "bgSuccess": "{colors.success.50}",
      "option": {
        "hoverBg": "{colors.neutral.100}",
        "selectedBg": "{colors.info.50}",
        "selectedText": "{colors.info.800}",
        "disabledText": "{colors.neutral.400}"
      },
      "optgroup": {
        "labelText": "{colors.neutral.600}"
      }
    },
    "textarea": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "text": "{colors.neutral.900}",
      "placeholder": "{colors.neutral.600}",
      "disabledBg": "{colors.neutral.50}",
      "disabledBorder": "{colors.neutral.200}",
      "focusBorder": "{colors.info.600}",
      "borderInvalid": "{colors.error.500}",
      "bgInvalid": "{colors.error.50}",
      "borderSuccess": "{colors.success.600}",
      "bgSuccess": "{colors.success.50}"
    },
    "fieldset": {
      "border": "{colors.neutral.200}",
      "legendText": "{colors.neutral.900}"
    },
    "label": {
      "text": "{colors.neutral.900}",
      "disabledText": "{colors.neutral.400}",
      "requiredIndicatorText": "{colors.error.600}"
    },
    "skeleton": {
      "base": "{colors.neutral.200}",
      "shimmer": "{colors.neutral.100}"
    },
    "selection": {
      "bg": "{colors.brand.100}",
      "text": "{colors.neutral.900}"
    },
    "caret": {
      "color": "{colors.brand.600}"
    },
    "scrollbar": {
      "track": "{colors.neutral.100}",
      "thumb": "{colors.neutral.400}",
      "thumbHover": "{colors.neutral.500}"
    },
    "chart": {
      "bg": "{colors.white}",
      "grid": "{colors.neutral.200}",
      "axis": "{colors.neutral.500}",
      "label": "{colors.neutral.600}",
      "series": {
        "1": "{colors.brand.600}",
        "2": "{colors.palette.amber.600}",
        "3": "{colors.palette.violet.800}",
        "4": "{colors.palette.cyan.600}",
        "5": "{colors.palette.pink.600}",
        "6": "{colors.palette.emerald.800}",
        "7": "{colors.palette.lime.700}",
        "8": "{colors.palette.orange.800}"
      },
      "sequential": {
        "1": "{colors.brand.100}",
        "2": "{colors.brand.200}",
        "3": "{colors.brand.300}",
        "4": "{colors.brand.400}",
        "5": "{colors.brand.600}",
        "6": "{colors.brand.800}",
        "7": "{colors.brand.900}"
      },
      "diverging": {
        "1": "{colors.palette.red.700}",
        "2": "{colors.palette.red.400}",
        "3": "{colors.palette.red.200}",
        "4": "{colors.neutral.200}",
        "5": "{colors.palette.blue.200}",
        "6": "{colors.palette.blue.400}",
        "7": "{colors.palette.blue.700}"
      }
    },
    "quote": {
      "text": "{colors.neutral.700}",
      "attributionName": "{colors.neutral.900}",
      "attributionRole": "{colors.neutral.600}",
      "mark": "{colors.accent.600}",
      "border": "{colors.neutral.300}",
      "accent": {
        "neutral": "{colors.neutral.600}",
        "brand": "{colors.brand.600}",
        "info": "{colors.info.600}",
        "success": "{colors.success.600}",
        "warning": "{colors.warning.600}",
        "danger": "{colors.error.600}",
        "cta": "{colors.brand.600}",
        "accent": "{colors.accent.600}",
        "thickness": "0.25rem"
      }
    },
    "meter": {
      "track": "{colors.neutral.200}",
      "fill": {
        "optimum": "{colors.success.700}",
        "suboptimum": "{colors.warning.700}",
        "critical": "{colors.error.600}"
      }
    },
    "code": {
      "syntax": {
        "keyword": "{colors.accent.700}",
        "string": "{colors.success.800}",
        "number": "{colors.warning.800}",
        "comment": "{colors.neutral.600}",
        "function": "{colors.brand.700}",
        "variable": "{colors.error.700}",
        "type": "{colors.info.700}",
        "operator": "{colors.neutral.700}",
        "punctuation": "{colors.neutral.600}",
        "tag": "{colors.palette.pink.700}",
        "attribute": "{colors.palette.teal.800}"
      }
    },
    "proofing": {
      "spelling": "{colors.error.600}",
      "grammar": "{colors.info.600}"
    }
  },
  "buttons": {
    "primary": {
      "bg": "{colors.info.600}",
      "bgHover": "{colors.info.700}",
      "bgActive": "{colors.info.800}",
      "bgDisabled": "{colors.neutral.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.info.500} / 0.4",
      "focusVisible": "{colors.info.500} / 0.4"
    },
    "secondary": {
      "bg": "{colors.white}",
      "bgHover": "{colors.neutral.50}",
      "bgActive": "{colors.neutral.100}",
      "bgDisabled": "{colors.neutral.50}",
      "text": "{colors.info.700}",
      "textDisabled": "{colors.neutral.400}",
      "border": "{colors.info.700}",
      "borderDisabled": "{colors.neutral.200}",
      "focusRing": "{colors.info.500} / 0.4",
      "focusVisible": "{colors.info.500} / 0.4"
    },
    "ghost": {
      "bg": "transparent",
      "bgHover": "{colors.info.50}",
      "bgActive": "{colors.info.100}",
      "bgDisabled": "transparent",
      "text": "{colors.info.700}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.info.500} / 0.4",
      "focusVisible": "{colors.info.500} / 0.4"
    },
    "danger": {
      "bg": "{colors.error.600}",
      "bgHover": "{colors.error.700}",
      "bgActive": "{colors.error.800}",
      "bgDisabled": "{colors.error.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.error.500} / 0.4",
      "focusVisible": "{colors.error.500} / 0.4"
    },
    "success": {
      "bg": "{colors.success.700}",
      "bgHover": "{colors.success.800}",
      "bgActive": "{colors.success.900}",
      "bgDisabled": "{colors.success.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.success.500} / 0.4",
      "focusVisible": "{colors.success.500} / 0.4"
    },
    "warning": {
      "bg": "{colors.warning.800}",
      "bgHover": "{colors.warning.900}",
      "bgActive": "{colors.warning.900}",
      "bgDisabled": "{colors.warning.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.warning.500} / 0.4",
      "focusVisible": "{colors.warning.500} / 0.4"
    },
    "link": {
      "bg": "transparent",
      "bgHover": "transparent",
      "bgActive": "transparent",
      "bgDisabled": "transparent",
      "text": "{colors.info.600}",
      "textHover": "{colors.info.700}",
      "textActive": "{colors.info.800}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.info.500} / 0.4",
      "focusVisible": "{colors.info.500} / 0.4"
    },
    "light": {
      "bg": "{colors.neutral.100}",
      "bgHover": "{colors.neutral.200}",
      "bgActive": "{colors.neutral.300}",
      "bgDisabled": "{colors.neutral.50}",
      "text": "{colors.neutral.900}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.neutral.400} / 0.4",
      "focusVisible": "{colors.neutral.400} / 0.4"
    },
    "dark": {
      "bg": "{colors.neutral.900}",
      "bgHover": "{colors.neutral.800}",
      "bgActive": "{colors.neutral.700}",
      "bgDisabled": "{colors.neutral.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.neutral.500} / 0.4",
      "focusVisible": "{colors.neutral.500} / 0.4"
    },
    "cta": {
      "bg": "{colors.brand.600}",
      "bgHover": "{colors.brand.700}",
      "bgActive": "{colors.brand.800}",
      "bgDisabled": "{colors.brand.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "shadow": "0 4px 14px 0 {colors.brand.500} / 0.39",
      "focusRing": "{colors.brand.500} / 0.4"
    },
    "accent": {
      "bg": "{colors.accent.700}",
      "bgHover": "{colors.accent.800}",
      "bgActive": "{colors.accent.900}",
      "bgDisabled": "{colors.accent.200}",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "focusRing": "{colors.accent.500} / 0.4",
      "focusVisible": "{colors.accent.500} / 0.4"
    },
    "accentOutline": {
      "bg": "{colors.white}",
      "bgHover": "{colors.accent.50}",
      "bgActive": "{colors.accent.100}",
      "bgDisabled": "{colors.neutral.50}",
      "text": "{colors.accent.700}",
      "textDisabled": "{colors.neutral.400}",
      "border": "{colors.accent.700}",
      "borderDisabled": "{colors.neutral.200}",
      "focusRing": "{colors.accent.500} / 0.4",
      "focusVisible": "{colors.accent.500} / 0.4"
    },
    "inverse": {
      "bg": "{colors.white} / 0.12",
      "bgHover": "{colors.white} / 0.2",
      "bgActive": "{colors.white} / 0.28",
      "bgDisabled": "{colors.white} / 0.08",
      "text": "{colors.white}",
      "textDisabled": "{colors.neutral.400}",
      "border": "{colors.white} / 0.3",
      "borderDisabled": "{colors.white} / 0.16",
      "focusRing": "{colors.info.500} / 0.4",
      "focusVisible": "{colors.info.500} / 0.4"
    }
  },
  "forms": {
    "default": {
      "bg": "{colors.white}",
      "border": "{colors.neutral.500}",
      "text": "{colors.neutral.900}",
      "placeholder": "{colors.neutral.600}"
    },
    "hover": {
      "border": "{colors.info.600}"
    },
    "focus": {
      "border": "{colors.info.600}",
      "ring": "{colors.info.600}"
    },
    "focusVisible": {
      "border": "{colors.info.600}",
      "ring": "{colors.info.600}"
    },
    "valid": {
      "border": "{colors.success.600}",
      "bg": "{colors.success.50}",
      "text": "{colors.success.700}"
    },
    "invalid": {
      "border": "{colors.error.500}",
      "bg": "{colors.error.50}",
      "text": "{colors.error.700}"
    },
    "disabled": {
      "bg": "{colors.neutral.50}",
      "border": "{colors.neutral.200}",
      "text": "{colors.neutral.400}"
    }
  },
  "control": {
    "sm": {
      "height": "2rem",
      "paddingInline": "0.75rem",
      "iconSize": "{icons.sm}"
    },
    "md": {
      "height": "2.5rem",
      "paddingInline": "1rem",
      "iconSize": "{icons.md}"
    },
    "lg": {
      "height": "3rem",
      "paddingInline": "1.25rem",
      "iconSize": "{icons.lg}"
    },
    "compact": {
      "sm": {
        "height": "1.5rem",
        "paddingInline": "0.5rem",
        "iconSize": "{icons.xs}"
      },
      "md": {
        "height": "2rem",
        "paddingInline": "0.75rem",
        "iconSize": "{icons.sm}"
      },
      "lg": {
        "height": "2.5rem",
        "paddingInline": "1rem",
        "iconSize": "{icons.md}"
      }
    }
  },
  "modes": {
    "default": {
      "surface": {
        "page": "{colors.neutral.50}",
        "card": "{colors.white}",
        "input": "{colors.white}",
        "overlay": "{colors.black} / 0.6",
        "subtle": "{colors.neutral.100}",
        "hero": "linear-gradient(135deg, {colors.indigo.500} 0%, {colors.violet.600} 100%)",
        "hover": "{colors.neutral.100}",
        "selected": "{colors.info.50}",
        "active": "{colors.neutral.200}",
        "divider": "{colors.neutral.200}"
      },
      "text": {
        "onPage": {
          "default": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "subtle": "{colors.neutral.500}",
          "meta": "{colors.neutral.500}",
          "brand": "{colors.brand.600}",
          "accent": "{colors.accent.600}"
        },
        "onSurface": {
          "default": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "subtle": "{colors.neutral.500}",
          "meta": "{colors.neutral.500}",
          "brand": "{colors.brand.600}",
          "accent": "{colors.accent.600}"
        }
      },
      "forms": {
        "default": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.600}"
        }
      },
      "component": {
        "card": {
          "text": "{colors.neutral.900}",
          "textMuted": "{colors.neutral.600}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "choiceCard": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.300}",
          "hoverBorder": "{colors.neutral.400}",
          "selectedBg": "{colors.info.50}",
          "selectedBorder": "{colors.brand.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "input": {
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.600}"
        },
        "button": {
          "textDefault": "{colors.neutral.900}",
          "textOnPrimary": "{colors.white}"
        },
        "badge": {
          "neutralBg": "{colors.neutral.100}",
          "neutralBgHover": "{colors.neutral.200}",
          "neutralText": "{colors.neutral.700}",
          "brandBg": "{colors.brand.100}",
          "brandBgHover": "{colors.brand.200}",
          "brandText": "{colors.brand.800}",
          "infoBg": "{colors.info.100}",
          "infoBgHover": "{colors.info.200}",
          "infoText": "{colors.info.700}",
          "successBg": "{colors.success.100}",
          "successText": "{colors.success.700}",
          "warningBg": "{colors.warning.100}",
          "warningText": "{colors.warning.800}",
          "dangerBg": "{colors.error.100}",
          "dangerText": "{colors.error.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "iconBox": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.200}",
          "iconDefault": "{colors.info.600}",
          "iconSuccess": "{colors.success.600}",
          "iconWarning": "{colors.warning.700}",
          "iconDanger": "{colors.error.600}",
          "bgBrand": "{colors.brand.50}",
          "iconBrand": "{colors.brand.600}"
        },
        "testimonial": {
          "bg": "{colors.white}",
          "bgHover": "{colors.neutral.50}",
          "border": "{colors.neutral.200}",
          "text": "{colors.neutral.700}",
          "authorName": "{colors.neutral.900}",
          "authorTitle": "{colors.neutral.600}",
          "quoteMark": "{colors.neutral.600}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "pricingCard": {
          "bg": "{colors.white}",
          "bgHover": "{colors.neutral.50}",
          "border": "{colors.neutral.200}",
          "featuredBg": "{colors.info.600}",
          "featuredText": "{colors.white}",
          "featuredBadgeBg": "{colors.warning.500}",
          "featuredBadgeText": "{colors.neutral.900}",
          "price": "{colors.neutral.900}",
          "priceDescription": "{colors.neutral.600}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "rating": {
          "starFilled": "{colors.warning.500}",
          "starEmpty": "{colors.neutral.200}",
          "text": "{colors.neutral.500}"
        },
        "nav": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "link": "{colors.neutral.700}",
          "linkHover": "{colors.brand.600}",
          "linkActive": "{colors.brand.700}",
          "border": "{colors.neutral.200}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "footer": {
          "bg": "{colors.neutral.900}",
          "text": "{colors.neutral.50}",
          "heading": "{colors.white}",
          "muted": "{colors.neutral.400}",
          "link": "{colors.neutral.300}",
          "linkHover": "{colors.brand.400}",
          "border": "{colors.neutral.700}",
          "divider": "{colors.neutral.800}",
          "chipBg": "{colors.neutral.800}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          },
          "light": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.700}",
            "heading": "{colors.neutral.900}",
            "muted": "{colors.neutral.600}",
            "link": "{colors.neutral.700}",
            "linkHover": "{colors.brand.700}",
            "border": "{colors.neutral.200}",
            "divider": "{colors.neutral.200}",
            "chipBg": "{colors.neutral.200}",
            "accent": {
              "neutral": "{colors.neutral.600}",
              "brand": "{colors.brand.600}",
              "info": "{colors.info.600}",
              "success": "{colors.success.600}",
              "warning": "{colors.warning.600}",
              "danger": "{colors.error.600}",
              "cta": "{colors.brand.600}",
              "accent": "{colors.accent.600}"
            }
          }
        },
        "modal": {
          "bg": "{colors.white}",
          "shadow": "0 20px 48px -12px {colors.black} / 0.20",
          "border": "{colors.neutral.200}",
          "overlay": "{colors.black} / 0.6",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "toast": {
          "neutral": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.800}",
            "border": "{colors.neutral.200}",
            "icon": "{colors.neutral.600}"
          },
          "success": {
            "bg": "{colors.success.50}",
            "text": "{colors.success.800}",
            "border": "{colors.success.200}",
            "icon": "{colors.success.600}"
          },
          "warning": {
            "bg": "{colors.warning.50}",
            "text": "{colors.warning.800}",
            "border": "{colors.warning.200}",
            "icon": "{colors.warning.600}"
          },
          "danger": {
            "bg": "{colors.error.50}",
            "text": "{colors.error.800}",
            "border": "{colors.error.200}",
            "icon": "{colors.error.600}"
          },
          "info": {
            "bg": "{colors.info.50}",
            "text": "{colors.info.800}",
            "border": "{colors.info.200}",
            "icon": "{colors.info.600}"
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "tooltip": {
          "bg": "{colors.neutral.900}",
          "text": "{colors.white}",
          "border": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "dropdown": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.200}",
          "item": {
            "default": "transparent",
            "hover": "{colors.neutral.100}",
            "active": "{colors.info.50}",
            "text": "{colors.neutral.900}",
            "disabledText": "{colors.neutral.400}",
            "selectedBg": "{colors.info.100}",
            "selectedText": "{colors.info.700}"
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          },
          "header": "{colors.neutral.500}",
          "divider": "{colors.neutral.200}"
        },
        "tabs": {
          "list": {
            "bg": "{colors.white}",
            "border": "{colors.neutral.200}"
          },
          "item": {
            "text": "{colors.neutral.600}",
            "hover": {
              "bg": "{colors.neutral.100}"
            },
            "active": {
              "text": "{colors.neutral.900}",
              "indicator": "{colors.brand.600}"
            },
            "focus": {
              "ringColor": "{buttons.primary.focusRing}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          },
          "pill": {
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            }
          },
          "panel": {
            "bg": "{colors.white}"
          }
        },
        "accordion": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.200}",
          "header": {
            "hoverBg": "{colors.neutral.50}"
          },
          "icon": {
            "collapsed": "{colors.neutral.500}",
            "expanded": "{colors.neutral.900}"
          }
        },
        "breadcrumb": {
          "item": {
            "text": "{colors.neutral.600}",
            "hover": {
              "text": "{colors.brand.600}"
            },
            "active": {
              "text": "{colors.neutral.900}"
            }
          },
          "separator": "{colors.neutral.400}"
        },
        "listGroup": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.200}",
          "text": "{colors.neutral.700}",
          "heading": "{colors.neutral.900}",
          "muted": "{colors.neutral.500}",
          "item": {
            "hover": {
              "bg": "{colors.neutral.50}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "selected": {
              "bg": "{colors.info.50}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}",
            "thickness": "0.25rem"
          }
        },
        "offcanvas": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.200}",
          "overlay": "{colors.black} / 0.6"
        },
        "carousel": {
          "indicator": {
            "default": "{colors.white} / 0.5",
            "active": "{colors.white}"
          },
          "control": {
            "icon": "{colors.white}",
            "bg": "{colors.black} / 0.3"
          },
          "caption": {
            "bg": "{colors.black} / 0.4",
            "text": "{colors.white}"
          }
        },
        "table": {
          "header": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.700}"
          },
          "text": "{colors.neutral.900}",
          "divider": "{colors.neutral.200}",
          "stripeBg": "{colors.black} / 0.05",
          "hoverBg": "{colors.neutral.100}",
          "selectedBg": "{colors.info.50}",
          "row": {
            "neutral": {
              "bg": "{colors.neutral.100}",
              "text": "{colors.neutral.700}"
            },
            "info": {
              "bg": "{colors.info.100}",
              "text": "{colors.info.700}"
            },
            "success": {
              "bg": "{colors.success.100}",
              "text": "{colors.success.800}"
            },
            "warning": {
              "bg": "{colors.warning.100}",
              "text": "{colors.warning.800}"
            },
            "danger": {
              "bg": "{colors.error.100}",
              "text": "{colors.error.800}"
            }
          },
          "caption": {
            "text": "{colors.neutral.600}"
          },
          "footer": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.900}"
          }
        },
        "alert": {
          "neutral": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.700}",
            "border": "{colors.neutral.300}",
            "icon": "{colors.neutral.600}"
          },
          "brand": {
            "bg": "{colors.brand.50}",
            "text": "{colors.brand.700}",
            "border": "{colors.brand.200}",
            "icon": "{colors.brand.600}"
          },
          "info": {
            "bg": "{colors.info.50}",
            "text": "{colors.info.700}",
            "border": "{colors.info.200}",
            "icon": "{colors.info.600}"
          },
          "success": {
            "bg": "{colors.success.50}",
            "text": "{colors.success.800}",
            "border": "{colors.success.200}",
            "icon": "{colors.success.600}"
          },
          "warning": {
            "bg": "{colors.warning.50}",
            "text": "{colors.warning.800}",
            "border": "{colors.warning.200}",
            "icon": "{colors.warning.600}"
          },
          "danger": {
            "bg": "{colors.error.50}",
            "text": "{colors.error.800}",
            "border": "{colors.error.200}",
            "icon": "{colors.error.600}"
          }
        },
        "pagination": {
          "item": {
            "text": "{colors.neutral.700}",
            "hover": {
              "bg": "{colors.neutral.100}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          }
        },
        "stepper": {
          "step": {
            "pending": {
              "bg": "{colors.neutral.200}",
              "text": "{colors.neutral.600}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "done": {
              "bg": "{colors.success.700}",
              "text": "{colors.white}"
            }
          },
          "tone": {
            "brand": {
              "active": {
                "bg": "{colors.brand.600}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.success.700}",
                "text": "{colors.white}"
              }
            },
            "accent": {
              "active": {
                "bg": "{colors.accent.600}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.accent.800}",
                "text": "{colors.white}"
              }
            }
          },
          "connector": "{colors.neutral.200}",
          "label": {
            "text": "{colors.neutral.700}"
          }
        },
        "popover": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "border": "{colors.neutral.200}",
          "shadow": "0 12px 32px -8px {colors.black} / 0.18",
          "arrow": "{colors.white}"
        },
        "progress": {
          "track": {
            "bg": "{colors.neutral.200}"
          },
          "indicator": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}"
          },
          "label": {
            "text": "{colors.neutral.700}"
          }
        },
        "loadingIndicator": {
          "default": "{colors.neutral.600}",
          "muted": "{colors.neutral.400}",
          "inverse": "{colors.white}",
          "brand": "{colors.brand.600}",
          "info": "{colors.info.600}",
          "success": "{colors.success.600}",
          "warning": "{colors.warning.600}",
          "danger": "{colors.error.600}"
        },
        "switch": {
          "trackBg": "{colors.neutral.300}",
          "trackCheckedBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "trackDisabledBg": "{colors.neutral.100}",
          "thumbDisabledBg": "{colors.neutral.200}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "range": {
          "trackBg": "{colors.neutral.200}",
          "trackFilledBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "thumbBorder": "{colors.info.600}",
          "trackDisabledBg": "{colors.neutral.100}",
          "thumbDisabledBorder": "{colors.neutral.300}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "fileInput": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.500}",
          "text": "{colors.neutral.900}",
          "actionBg": "{colors.neutral.100}",
          "actionText": "{colors.neutral.700}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.200}",
          "disabledText": "{colors.neutral.400}",
          "focusBorder": "{colors.info.600}"
        },
        "inputGroup": {
          "addonBg": "{colors.neutral.100}",
          "addonText": "{colors.neutral.600}",
          "addonBorder": "{colors.neutral.500}",
          "focusBorder": "{colors.info.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}"
        },
        "datepicker": {
          "panel": {
            "bg": "{colors.white}",
            "border": "{colors.neutral.200}"
          },
          "header": {
            "text": "{colors.neutral.900}"
          },
          "weekday": {
            "text": "{colors.neutral.400}"
          }
        },
        "day": {
          "default": {
            "text": "{colors.neutral.900}",
            "hover": {
              "bg": "{colors.neutral.100}"
            }
          },
          "selected": {
            "bg": "{colors.brand.600}",
            "text": "{colors.white}"
          },
          "today": {
            "ringColor": "{buttons.primary.focusRing}"
          },
          "outsideMonth": {
            "text": "{colors.neutral.300}"
          },
          "disabled": {
            "text": "{colors.neutral.400}"
          }
        },
        "prose": {
          "blockquote": {
            "border": "{colors.neutral.600}",
            "text": "{colors.neutral.600}"
          },
          "code": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.900}"
          },
          "codeBlock": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.900}",
            "border": "{colors.neutral.200}"
          },
          "mark": {
            "bg": "{colors.warning.100}",
            "text": "{colors.warning.900}"
          },
          "hr": "{colors.neutral.200}",
          "kbd": {
            "bg": "{colors.neutral.100}",
            "border": "{colors.neutral.300}",
            "text": "{colors.neutral.900}"
          },
          "del": {
            "bg": "{colors.error.100}",
            "text": "{colors.error.800}"
          },
          "ins": {
            "bg": "{colors.success.100}",
            "text": "{colors.success.800}"
          },
          "marker": "{colors.neutral.600}",
          "markerAccent": "{colors.accent.600}",
          "figcaption": {
            "text": "{colors.neutral.600}"
          },
          "dt": {
            "text": "{colors.neutral.900}"
          },
          "dd": {
            "text": "{colors.neutral.700}"
          }
        },
        "externalAuthButton": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.300}",
          "hoverBg": "{colors.neutral.50}",
          "activeBg": "{colors.neutral.100}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "checkbox": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.500}",
          "checkedBg": "{colors.info.600}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.200}"
        },
        "radio": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.500}",
          "checkedBg": "{colors.info.600}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.200}"
        },
        "select": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.500}",
          "text": "{colors.neutral.900}",
          "placeholderText": "{colors.neutral.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.200}",
          "focusBorder": "{colors.info.600}",
          "option": {
            "hoverBg": "{colors.neutral.100}",
            "selectedBg": "{colors.info.50}",
            "selectedText": "{colors.info.800}",
            "disabledText": "{colors.neutral.400}"
          },
          "optgroup": {
            "labelText": "{colors.neutral.600}"
          }
        },
        "textarea": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.500}",
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.200}",
          "focusBorder": "{colors.info.600}"
        },
        "fieldset": {
          "border": "{colors.neutral.200}",
          "legendText": "{colors.neutral.900}"
        },
        "label": {
          "text": "{colors.neutral.900}",
          "disabledText": "{colors.neutral.400}",
          "requiredIndicatorText": "{colors.error.600}"
        },
        "skeleton": {
          "base": "{colors.neutral.200}",
          "shimmer": "{colors.neutral.100}"
        },
        "selection": {
          "bg": "{colors.brand.100}",
          "text": "{colors.neutral.900}"
        },
        "caret": {
          "color": "{colors.brand.600}"
        },
        "scrollbar": {
          "track": "{colors.neutral.100}",
          "thumb": "{colors.neutral.400}",
          "thumbHover": "{colors.neutral.500}"
        },
        "chart": {
          "bg": "{colors.white}",
          "grid": "{colors.neutral.200}",
          "axis": "{colors.neutral.500}",
          "label": "{colors.neutral.600}",
          "series": {
            "1": "{colors.brand.600}",
            "2": "{colors.palette.amber.600}",
            "3": "{colors.palette.violet.800}",
            "4": "{colors.palette.cyan.600}",
            "5": "{colors.palette.pink.600}",
            "6": "{colors.palette.emerald.800}",
            "7": "{colors.palette.lime.700}",
            "8": "{colors.palette.orange.800}"
          },
          "sequential": {
            "1": "{colors.brand.100}",
            "2": "{colors.brand.200}",
            "3": "{colors.brand.300}",
            "4": "{colors.brand.400}",
            "5": "{colors.brand.600}",
            "6": "{colors.brand.800}",
            "7": "{colors.brand.900}"
          },
          "diverging": {
            "1": "{colors.palette.red.700}",
            "2": "{colors.palette.red.400}",
            "3": "{colors.palette.red.200}",
            "4": "{colors.neutral.200}",
            "5": "{colors.palette.blue.200}",
            "6": "{colors.palette.blue.400}",
            "7": "{colors.palette.blue.700}"
          }
        },
        "quote": {
          "text": "{colors.neutral.700}",
          "attributionName": "{colors.neutral.900}",
          "attributionRole": "{colors.neutral.600}",
          "mark": "{colors.accent.600}",
          "border": "{colors.neutral.300}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "meter": {
          "track": "{colors.neutral.200}",
          "fill": {
            "optimum": "{colors.success.700}",
            "suboptimum": "{colors.warning.700}",
            "critical": "{colors.error.600}"
          }
        },
        "code": {
          "syntax": {
            "keyword": "{colors.accent.700}",
            "string": "{colors.success.800}",
            "number": "{colors.warning.800}",
            "comment": "{colors.neutral.600}",
            "function": "{colors.brand.700}",
            "variable": "{colors.error.700}",
            "type": "{colors.info.700}",
            "operator": "{colors.neutral.700}",
            "punctuation": "{colors.neutral.600}",
            "tag": "{colors.palette.pink.700}",
            "attribute": "{colors.palette.teal.800}"
          }
        },
        "proofing": {
          "spelling": "{colors.error.600}",
          "grammar": "{colors.info.600}"
        }
      }
    },
    "dark": {
      "decorative": {
        "gradient": {
          "action": "linear-gradient(135deg, {colors.brand.300} 0%, {colors.brand.500} 100%)",
          "wash": "radial-gradient(ellipse 80% 100% at 50% 0%, {colors.brand.900} 0%, {colors.neutral.900} 100%)"
        }
      },
      "action": {
        "onPage": "{colors.brand.400}",
        "onSurface": "{colors.brand.400}",
        "rail": "{colors.brand.400}"
      },
      "surface": {
        "page": "{colors.neutral.900}",
        "card": "{colors.neutral.800}",
        "input": "{colors.neutral.700}",
        "overlay": "{colors.black} / 0.6",
        "subtle": "{colors.neutral.800}",
        "hero": "linear-gradient(135deg, {colors.accent.700} 0%, {colors.accent.900} 100%)",
        "hover": "{colors.neutral.700}",
        "selected": "{colors.info.900}",
        "active": "{colors.neutral.600}",
        "divider": "{colors.neutral.700}"
      },
      "text": {
        "onPage": {
          "default": "{colors.neutral.50}",
          "muted": "{colors.neutral.300}",
          "subtle": "{colors.neutral.400}",
          "meta": "{colors.neutral.400}",
          "brand": "{colors.brand.400}",
          "accent": "{colors.accent.400}"
        },
        "onSurface": {
          "default": "{colors.neutral.100}",
          "muted": "{colors.neutral.300}",
          "subtle": "{colors.neutral.400}",
          "meta": "{colors.neutral.400}",
          "brand": "{colors.brand.400}",
          "accent": "{colors.accent.400}"
        }
      },
      "forms": {
        "default": {
          "bg": "{colors.neutral.700}",
          "text": "{colors.neutral.100}",
          "placeholder": "{colors.neutral.300}",
          "border": "{colors.neutral.300}"
        },
        "valid": {
          "border": "{colors.success.400}",
          "bg": "{colors.success.900}",
          "text": "{colors.success.200}"
        },
        "invalid": {
          "border": "{colors.error.400}",
          "bg": "{colors.error.900}",
          "text": "{colors.error.200}"
        },
        "disabled": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.400}"
        },
        "hover": {
          "border": "{colors.info.500}"
        },
        "focus": {
          "border": "{colors.info.500}",
          "ring": "{colors.info.500}"
        },
        "focusVisible": {
          "border": "{colors.info.500}",
          "ring": "{colors.info.500}"
        }
      },
      "component": {
        "card": {
          "text": "{colors.neutral.100}",
          "textMuted": "{colors.neutral.300}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "choiceCard": {
          "bg": "{colors.neutral.800}",
          "text": "{colors.neutral.100}",
          "border": "{colors.neutral.600}",
          "hoverBorder": "{colors.neutral.500}",
          "selectedBg": "{colors.info.900}",
          "selectedBorder": "{colors.brand.600}",
          "disabledBg": "{colors.neutral.900}",
          "disabledText": "{colors.neutral.600}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "input": {
          "text": "{colors.neutral.100}",
          "placeholder": "{colors.neutral.300}"
        },
        "button": {
          "textDefault": "{colors.neutral.100}",
          "textOnPrimary": "{colors.white}"
        },
        "badge": {
          "neutralBg": "{colors.neutral.700}",
          "neutralBgHover": "{colors.neutral.600}",
          "neutralText": "{colors.neutral.50}",
          "brandBg": "{colors.brand.900}",
          "brandBgHover": "{colors.brand.800}",
          "brandText": "{colors.brand.200}",
          "infoBg": "{colors.info.800}",
          "infoBgHover": "{colors.info.700}",
          "infoText": "{colors.info.100}",
          "successBg": "{colors.success.800}",
          "successBgHover": "{colors.success.700}",
          "successText": "{colors.success.100}",
          "warningBg": "{colors.warning.800}",
          "warningBgHover": "{colors.warning.800}",
          "warningText": "{colors.warning.100}",
          "dangerBg": "{colors.error.800}",
          "dangerBgHover": "{colors.error.700}",
          "dangerText": "{colors.error.100}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "iconBox": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.700}",
          "iconDefault": "{colors.info.400}",
          "iconSuccess": "{colors.success.400}",
          "iconWarning": "{colors.warning.400}",
          "iconDanger": "{colors.error.400}",
          "bgBrand": "{colors.brand.900}",
          "iconBrand": "{colors.brand.300}"
        },
        "testimonial": {
          "bg": "{colors.neutral.800}",
          "bgHover": "{colors.neutral.700}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.200}",
          "authorName": "{colors.neutral.100}",
          "authorTitle": "{colors.neutral.300}",
          "quoteMark": "{colors.neutral.300}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "pricingCard": {
          "bg": "{colors.neutral.800}",
          "bgHover": "{colors.neutral.700}",
          "border": "{colors.neutral.700}",
          "featuredBg": "{colors.info.600}",
          "featuredText": "{colors.white}",
          "featuredBadgeBg": "{colors.warning.500}",
          "featuredBadgeText": "{colors.neutral.900}",
          "price": "{colors.neutral.100}",
          "priceDescription": "{colors.neutral.300}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "rating": {
          "starFilled": "{colors.warning.400}",
          "starEmpty": "{colors.neutral.700}",
          "text": "{colors.neutral.400}"
        },
        "nav": {
          "bg": "{colors.neutral.900}",
          "text": "{colors.neutral.50}",
          "link": "{colors.neutral.300}",
          "linkHover": "{colors.brand.400}",
          "linkActive": "{colors.brand.300}",
          "border": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "footer": {
          "bg": "{colors.black}",
          "text": "{colors.neutral.50}",
          "heading": "{colors.white}",
          "muted": "{colors.neutral.400}",
          "link": "{colors.neutral.300}",
          "linkHover": "{colors.brand.300}",
          "border": "{colors.neutral.800}",
          "divider": "{colors.neutral.900}",
          "chipBg": "{colors.neutral.900}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          },
          "light": {
            "bg": "{colors.neutral.200}",
            "text": "{colors.neutral.800}",
            "heading": "{colors.neutral.900}",
            "muted": "{colors.neutral.600}",
            "link": "{colors.neutral.700}",
            "linkHover": "{colors.brand.700}",
            "border": "{colors.neutral.300}",
            "divider": "{colors.neutral.300}",
            "chipBg": "{colors.neutral.300}",
            "accent": {
              "neutral": "{colors.neutral.600}",
              "brand": "{colors.brand.600}",
              "info": "{colors.info.600}",
              "success": "{colors.success.600}",
              "warning": "{colors.warning.600}",
              "danger": "{colors.error.600}",
              "cta": "{colors.brand.600}",
              "accent": "{colors.accent.600}"
            }
          }
        },
        "modal": {
          "bg": "{colors.neutral.800}",
          "shadow": "0 20px 48px -12px {colors.black} / 0.20",
          "border": "{colors.neutral.700}",
          "overlay": "{colors.black} / 0.6",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "toast": {
          "neutral": {
            "bg": "{colors.neutral.800}",
            "text": "{colors.neutral.100}",
            "border": "{colors.neutral.700}",
            "icon": "{colors.neutral.400}"
          },
          "success": {
            "bg": "{colors.success.900}",
            "text": "{colors.success.100}",
            "border": "{colors.success.700}",
            "icon": "{colors.success.400}"
          },
          "warning": {
            "bg": "{colors.warning.900}",
            "text": "{colors.warning.100}",
            "border": "{colors.warning.700}",
            "icon": "{colors.warning.400}"
          },
          "danger": {
            "bg": "{colors.error.900}",
            "text": "{colors.error.100}",
            "border": "{colors.error.700}",
            "icon": "{colors.error.400}"
          },
          "info": {
            "bg": "{colors.info.900}",
            "text": "{colors.info.100}",
            "border": "{colors.info.700}",
            "icon": "{colors.info.400}"
          },
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "tooltip": {
          "bg": "{colors.neutral.50}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.300}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "dropdown": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.700}",
          "item": {
            "default": "transparent",
            "hover": "{colors.neutral.700}",
            "active": "{colors.info.900}",
            "text": "{colors.neutral.100}",
            "disabledText": "{colors.neutral.600}",
            "selectedBg": "{colors.info.900}",
            "selectedText": "{colors.info.300}"
          },
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          },
          "header": "{colors.neutral.500}",
          "divider": "{colors.neutral.700}"
        },
        "tabs": {
          "list": {
            "bg": "{colors.neutral.800}",
            "border": "{colors.neutral.700}"
          },
          "item": {
            "text": "{colors.neutral.300}",
            "hover": {
              "bg": "{colors.neutral.700}"
            },
            "active": {
              "text": "{colors.neutral.100}",
              "indicator": "{colors.brand.400}"
            },
            "focus": {
              "ringColor": "{buttons.primary.focusRing}"
            },
            "disabled": {
              "text": "{colors.neutral.600}"
            }
          },
          "pill": {
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            }
          },
          "panel": {
            "bg": "{colors.neutral.800}"
          }
        },
        "accordion": {
          "bg": "{colors.neutral.800}",
          "text": "{colors.neutral.100}",
          "border": "{colors.neutral.700}",
          "header": {
            "hoverBg": "{colors.neutral.700}"
          },
          "icon": {
            "collapsed": "{colors.neutral.400}",
            "expanded": "{colors.neutral.100}"
          }
        },
        "breadcrumb": {
          "item": {
            "text": "{colors.neutral.400}",
            "hover": {
              "text": "{colors.brand.400}"
            },
            "active": {
              "text": "{colors.neutral.100}"
            }
          },
          "separator": "{colors.neutral.600}"
        },
        "listGroup": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.300}",
          "heading": "{colors.neutral.100}",
          "muted": "{colors.neutral.400}",
          "item": {
            "hover": {
              "bg": "{colors.neutral.700}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "selected": {
              "bg": "{colors.info.900}"
            },
            "disabled": {
              "text": "{colors.neutral.600}"
            }
          },
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}",
            "thickness": "0.25rem"
          }
        },
        "offcanvas": {
          "bg": "{colors.neutral.800}",
          "text": "{colors.neutral.100}",
          "border": "{colors.neutral.700}",
          "overlay": "{colors.black} / 0.6"
        },
        "carousel": {
          "indicator": {
            "default": "{colors.white} / 0.5",
            "active": "{colors.white}"
          },
          "control": {
            "icon": "{colors.white}",
            "bg": "{colors.black} / 0.3"
          },
          "caption": {
            "bg": "{colors.black} / 0.4",
            "text": "{colors.white}"
          }
        },
        "table": {
          "header": {
            "bg": "{colors.neutral.700}",
            "text": "{colors.neutral.100}"
          },
          "text": "{colors.neutral.100}",
          "divider": "{colors.neutral.700}",
          "stripeBg": "{colors.white} / 0.06",
          "hoverBg": "{colors.neutral.700}",
          "selectedBg": "{colors.info.900}",
          "row": {
            "neutral": {
              "bg": "{colors.neutral.700}",
              "text": "{colors.neutral.100}"
            },
            "info": {
              "bg": "{colors.info.900}",
              "text": "{colors.info.200}"
            },
            "success": {
              "bg": "{colors.success.900}",
              "text": "{colors.success.200}"
            },
            "warning": {
              "bg": "{colors.warning.900}",
              "text": "{colors.warning.200}"
            },
            "danger": {
              "bg": "{colors.error.900}",
              "text": "{colors.error.200}"
            }
          },
          "caption": {
            "text": "{colors.neutral.300}"
          },
          "footer": {
            "bg": "{colors.neutral.800}",
            "text": "{colors.neutral.100}"
          }
        },
        "alert": {
          "neutral": {
            "bg": "{colors.neutral.800}",
            "text": "{colors.neutral.100}",
            "border": "{colors.neutral.600}",
            "icon": "{colors.neutral.400}"
          },
          "brand": {
            "bg": "{colors.brand.900}",
            "text": "{colors.brand.200}",
            "border": "{colors.brand.700}",
            "icon": "{colors.brand.400}"
          },
          "info": {
            "bg": "{colors.info.900}",
            "text": "{colors.info.200}",
            "border": "{colors.info.700}",
            "icon": "{colors.info.400}"
          },
          "success": {
            "bg": "{colors.success.900}",
            "text": "{colors.success.200}",
            "border": "{colors.success.700}",
            "icon": "{colors.success.400}"
          },
          "warning": {
            "bg": "{colors.warning.900}",
            "text": "{colors.warning.200}",
            "border": "{colors.warning.700}",
            "icon": "{colors.warning.400}"
          },
          "danger": {
            "bg": "{colors.error.900}",
            "text": "{colors.error.200}",
            "border": "{colors.error.700}",
            "icon": "{colors.error.400}"
          }
        },
        "pagination": {
          "item": {
            "text": "{colors.neutral.300}",
            "hover": {
              "bg": "{colors.neutral.700}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "disabled": {
              "text": "{colors.neutral.600}"
            }
          }
        },
        "stepper": {
          "step": {
            "pending": {
              "bg": "{colors.neutral.700}",
              "text": "{colors.neutral.300}"
            },
            "active": {
              "bg": "{colors.brand.600}",
              "text": "{colors.white}"
            },
            "done": {
              "bg": "{colors.success.700}",
              "text": "{colors.white}"
            }
          },
          "tone": {
            "brand": {
              "active": {
                "bg": "{colors.brand.600}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.success.700}",
                "text": "{colors.white}"
              }
            },
            "accent": {
              "active": {
                "bg": "{colors.accent.600}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.accent.800}",
                "text": "{colors.white}"
              }
            }
          },
          "connector": "{colors.neutral.700}",
          "label": {
            "text": "{colors.neutral.300}"
          }
        },
        "popover": {
          "bg": "{colors.neutral.800}",
          "text": "{colors.neutral.100}",
          "muted": "{colors.neutral.400}",
          "border": "{colors.neutral.700}",
          "shadow": "0 12px 32px -8px {colors.black} / 0.4",
          "arrow": "{colors.neutral.800}"
        },
        "progress": {
          "track": {
            "bg": "{colors.neutral.700}"
          },
          "indicator": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}"
          },
          "label": {
            "text": "{colors.neutral.300}"
          }
        },
        "loadingIndicator": {
          "default": "{colors.neutral.300}",
          "muted": "{colors.neutral.600}",
          "inverse": "{colors.white}",
          "brand": "{colors.brand.400}",
          "info": "{colors.info.400}",
          "success": "{colors.success.400}",
          "warning": "{colors.warning.400}",
          "danger": "{colors.error.400}"
        },
        "switch": {
          "trackBg": "{colors.neutral.600}",
          "trackCheckedBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "trackDisabledBg": "{colors.neutral.900}",
          "thumbDisabledBg": "{colors.neutral.700}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "range": {
          "trackBg": "{colors.neutral.700}",
          "trackFilledBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "thumbBorder": "{colors.info.600}",
          "trackDisabledBg": "{colors.neutral.900}",
          "thumbDisabledBorder": "{colors.neutral.700}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "fileInput": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.400}",
          "text": "{colors.neutral.50}",
          "actionBg": "{colors.neutral.700}",
          "actionText": "{colors.neutral.100}",
          "disabledBg": "{colors.neutral.900}",
          "disabledBorder": "{colors.neutral.700}",
          "disabledText": "{colors.neutral.600}",
          "focusBorder": "{colors.info.400}",
          "borderInvalid": "{colors.error.400}",
          "bgInvalid": "{colors.error.900}",
          "borderSuccess": "{colors.success.400}",
          "bgSuccess": "{colors.success.900}"
        },
        "inputGroup": {
          "addonBg": "{colors.neutral.700}",
          "addonText": "{colors.neutral.300}",
          "addonBorder": "{colors.neutral.400}",
          "focusBorder": "{colors.info.400}",
          "disabledBg": "{colors.neutral.900}",
          "disabledText": "{colors.neutral.600}"
        },
        "datepicker": {
          "panel": {
            "bg": "{colors.neutral.800}",
            "border": "{colors.neutral.700}"
          },
          "header": {
            "text": "{colors.neutral.100}"
          },
          "weekday": {
            "text": "{colors.neutral.500}"
          }
        },
        "day": {
          "default": {
            "text": "{colors.neutral.100}",
            "hover": {
              "bg": "{colors.neutral.700}"
            }
          },
          "selected": {
            "bg": "{colors.brand.600}",
            "text": "{colors.white}"
          },
          "today": {
            "ringColor": "{buttons.primary.focusRing}"
          },
          "outsideMonth": {
            "text": "{colors.neutral.600}"
          },
          "disabled": {
            "text": "{colors.neutral.600}"
          }
        },
        "prose": {
          "blockquote": {
            "border": "{colors.neutral.400}",
            "text": "{colors.neutral.300}"
          },
          "code": {
            "bg": "{colors.neutral.800}",
            "text": "{colors.neutral.50}"
          },
          "codeBlock": {
            "bg": "{colors.neutral.800}",
            "text": "{colors.neutral.50}",
            "border": "{colors.neutral.700}"
          },
          "mark": {
            "bg": "{colors.warning.900}",
            "text": "{colors.warning.200}"
          },
          "hr": "{colors.neutral.700}",
          "kbd": {
            "bg": "{colors.neutral.800}",
            "border": "{colors.neutral.600}",
            "text": "{colors.neutral.50}"
          },
          "del": {
            "bg": "{colors.error.900}",
            "text": "{colors.error.200}"
          },
          "ins": {
            "bg": "{colors.success.900}",
            "text": "{colors.success.200}"
          },
          "marker": "{colors.neutral.400}",
          "markerAccent": "{colors.accent.400}",
          "figcaption": {
            "text": "{colors.neutral.300}"
          },
          "dt": {
            "text": "{colors.neutral.50}"
          },
          "dd": {
            "text": "{colors.neutral.300}"
          }
        },
        "externalAuthButton": {
          "bg": "{colors.neutral.800}",
          "text": "{colors.neutral.50}",
          "border": "{colors.neutral.600}",
          "hoverBg": "{colors.neutral.700}",
          "activeBg": "{colors.neutral.600}",
          "disabledBg": "{colors.neutral.900}",
          "disabledText": "{colors.neutral.600}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "checkbox": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.400}",
          "checkedBg": "{colors.info.600}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.900}",
          "disabledBorder": "{colors.neutral.700}"
        },
        "radio": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.400}",
          "checkedBg": "{colors.info.600}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.900}",
          "disabledBorder": "{colors.neutral.700}"
        },
        "select": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.400}",
          "text": "{colors.neutral.50}",
          "placeholderText": "{colors.neutral.300}",
          "disabledBg": "{colors.neutral.900}",
          "disabledBorder": "{colors.neutral.700}",
          "focusBorder": "{colors.info.400}",
          "option": {
            "hoverBg": "{colors.neutral.700}",
            "selectedBg": "{colors.info.900}",
            "selectedText": "{colors.info.100}",
            "disabledText": "{colors.neutral.500}"
          },
          "optgroup": {
            "labelText": "{colors.neutral.300}"
          },
          "borderInvalid": "{colors.error.400}",
          "bgInvalid": "{colors.error.900}",
          "borderSuccess": "{colors.success.400}",
          "bgSuccess": "{colors.success.900}"
        },
        "textarea": {
          "bg": "{colors.neutral.800}",
          "border": "{colors.neutral.400}",
          "text": "{colors.neutral.50}",
          "placeholder": "{colors.neutral.300}",
          "disabledBg": "{colors.neutral.900}",
          "disabledBorder": "{colors.neutral.700}",
          "focusBorder": "{colors.info.400}",
          "borderInvalid": "{colors.error.400}",
          "bgInvalid": "{colors.error.900}",
          "borderSuccess": "{colors.success.400}",
          "bgSuccess": "{colors.success.900}"
        },
        "fieldset": {
          "border": "{colors.neutral.700}",
          "legendText": "{colors.neutral.50}"
        },
        "label": {
          "text": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.600}",
          "requiredIndicatorText": "{colors.error.400}"
        },
        "skeleton": {
          "base": "{colors.neutral.700}",
          "shimmer": "{colors.neutral.600}"
        },
        "selection": {
          "bg": "{colors.brand.800}",
          "text": "{colors.white}"
        },
        "caret": {
          "color": "{colors.brand.400}"
        },
        "scrollbar": {
          "track": "{colors.neutral.900}",
          "thumb": "{colors.neutral.600}",
          "thumbHover": "{colors.neutral.500}"
        },
        "chart": {
          "bg": "{colors.neutral.800}",
          "grid": "{colors.neutral.700}",
          "axis": "{colors.neutral.400}",
          "label": "{colors.neutral.300}",
          "series": {
            "1": "{colors.brand.400}",
            "2": "{colors.palette.amber.300}",
            "3": "{colors.palette.violet.400}",
            "4": "{colors.palette.cyan.300}",
            "5": "{colors.palette.pink.300}",
            "6": "{colors.palette.teal.400}",
            "7": "{colors.palette.lime.300}",
            "8": "{colors.palette.orange.400}"
          },
          "sequential": {
            "1": "{colors.brand.900}",
            "2": "{colors.brand.800}",
            "3": "{colors.brand.700}",
            "4": "{colors.brand.500}",
            "5": "{colors.brand.400}",
            "6": "{colors.brand.300}",
            "7": "{colors.brand.100}"
          },
          "diverging": {
            "1": "{colors.palette.red.300}",
            "2": "{colors.palette.red.500}",
            "3": "{colors.palette.red.800}",
            "4": "{colors.neutral.600}",
            "5": "{colors.palette.blue.800}",
            "6": "{colors.palette.blue.500}",
            "7": "{colors.palette.blue.300}"
          }
        },
        "quote": {
          "text": "{colors.neutral.200}",
          "attributionName": "{colors.neutral.100}",
          "attributionRole": "{colors.neutral.300}",
          "mark": "{colors.accent.400}",
          "border": "{colors.neutral.600}",
          "accent": {
            "neutral": "{colors.neutral.400}",
            "brand": "{colors.brand.400}",
            "info": "{colors.info.400}",
            "success": "{colors.success.400}",
            "warning": "{colors.warning.400}",
            "danger": "{colors.error.400}",
            "cta": "{colors.brand.400}",
            "accent": "{colors.accent.400}"
          }
        },
        "meter": {
          "track": "{colors.neutral.700}",
          "fill": {
            "optimum": "{colors.success.400}",
            "suboptimum": "{colors.warning.400}",
            "critical": "{colors.error.400}"
          }
        },
        "code": {
          "syntax": {
            "keyword": "{colors.accent.300}",
            "string": "{colors.success.300}",
            "number": "{colors.warning.300}",
            "comment": "{colors.neutral.400}",
            "function": "{colors.brand.300}",
            "variable": "{colors.error.300}",
            "type": "{colors.info.300}",
            "operator": "{colors.neutral.200}",
            "punctuation": "{colors.neutral.300}",
            "tag": "{colors.palette.pink.300}",
            "attribute": "{colors.palette.teal.300}"
          }
        },
        "proofing": {
          "spelling": "{colors.error.400}",
          "grammar": "{colors.info.400}"
        }
      },
      "link": {
        "default": "{colors.brand.400}",
        "hover": "{colors.brand.300}",
        "active": "{colors.brand.200}",
        "visited": "{colors.accent.300}",
        "underline": "{colors.brand.400} / 0.4",
        "underlineHover": "{colors.brand.300}"
      },
      "buttons": {
        "secondary": {
          "bg": "transparent",
          "bgHover": "{colors.neutral.800}",
          "bgActive": "{colors.neutral.700}",
          "bgDisabled": "transparent",
          "text": "{colors.info.300}",
          "textDisabled": "{colors.neutral.500}",
          "border": "{colors.info.400}",
          "borderDisabled": "{colors.neutral.700}",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        }
      }
    },
    "highContrast": {
      "decorative": {
        "gradient": {
          "action": "linear-gradient(135deg, {colors.brand.700} 0%, {colors.brand.900} 100%)",
          "actionSurface": "linear-gradient(135deg, {colors.brand.800} 0%, {colors.brand.900} 100%)",
          "wash": "radial-gradient(ellipse 80% 100% at 50% 0%, {colors.white} 0%, {colors.white} 100%)"
        }
      },
      "action": {
        "bg": "{colors.brand.800}",
        "bgHover": "{colors.brand.900}",
        "bgActive": "{colors.brand.900}",
        "text": "{colors.white}",
        "onPage": "{colors.brand.900}",
        "onSurface": "{colors.brand.900}",
        "rail": "{colors.brand.900}"
      },
      "surface": {
        "page": "{colors.white}",
        "card": "{colors.white}",
        "input": "{colors.white}",
        "overlay": "{colors.black} / 0.6",
        "subtle": "{colors.neutral.50}",
        "hero": "linear-gradient(135deg, {colors.indigo.500} 0%, {colors.violet.600} 100%)",
        "hover": "{colors.neutral.100}",
        "selected": "{colors.info.50}",
        "active": "{colors.neutral.200}",
        "divider": "{colors.neutral.700}"
      },
      "text": {
        "onPage": {
          "default": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "subtle": "{colors.neutral.600}",
          "meta": "{colors.neutral.600}",
          "brand": "{colors.brand.700}",
          "accent": "{colors.accent.700}"
        },
        "onSurface": {
          "default": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "subtle": "{colors.neutral.600}",
          "meta": "{colors.neutral.600}",
          "brand": "{colors.brand.700}",
          "accent": "{colors.accent.700}"
        },
        "onGradient": {
          "action": "{colors.white}"
        }
      },
      "forms": {
        "default": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.700}",
          "border": "{colors.neutral.700}"
        },
        "valid": {
          "border": "{colors.success.700}",
          "bg": "{colors.success.50}",
          "text": "{colors.success.900}"
        },
        "invalid": {
          "border": "{colors.error.700}",
          "bg": "{colors.error.50}",
          "text": "{colors.error.800}"
        },
        "disabled": {
          "bg": "{colors.neutral.50}",
          "border": "{colors.neutral.500}",
          "text": "{colors.neutral.500}"
        },
        "hover": {
          "border": "{colors.info.700}"
        },
        "focus": {
          "border": "{colors.info.700}",
          "ring": "{colors.info.700}"
        },
        "focusVisible": {
          "border": "{colors.info.700}",
          "ring": "{colors.info.700}"
        }
      },
      "component": {
        "card": {
          "text": "{colors.neutral.900}",
          "textMuted": "{colors.neutral.600}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "choiceCard": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.700}",
          "hoverBorder": "{colors.neutral.700}",
          "selectedBg": "{colors.info.50}",
          "selectedBorder": "{colors.brand.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "input": {
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.700}"
        },
        "button": {
          "textDefault": "{colors.neutral.900}",
          "textOnPrimary": "{colors.white}"
        },
        "badge": {
          "neutralBg": "{colors.neutral.100}",
          "neutralBgHover": "{colors.neutral.200}",
          "neutralText": "{colors.neutral.700}",
          "brandBg": "{colors.brand.100}",
          "brandBgHover": "{colors.brand.200}",
          "brandText": "{colors.brand.900}",
          "infoBg": "{colors.info.100}",
          "infoBgHover": "{colors.info.200}",
          "infoText": "{colors.info.800}",
          "successBg": "{colors.success.100}",
          "successText": "{colors.success.900}",
          "warningBg": "{colors.warning.100}",
          "warningText": "{colors.warning.900}",
          "dangerBg": "{colors.error.100}",
          "dangerText": "{colors.error.900}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "iconBox": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "iconDefault": "{colors.info.700}",
          "iconSuccess": "{colors.success.600}",
          "iconWarning": "{colors.warning.700}",
          "iconDanger": "{colors.error.800}",
          "bgBrand": "{colors.brand.50}",
          "iconBrand": "{colors.brand.800}"
        },
        "testimonial": {
          "bg": "{colors.white}",
          "bgHover": "{colors.neutral.50}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.700}",
          "authorName": "{colors.neutral.900}",
          "authorTitle": "{colors.neutral.700}",
          "quoteMark": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "pricingCard": {
          "bg": "{colors.white}",
          "bgHover": "{colors.neutral.50}",
          "border": "{colors.neutral.700}",
          "featuredBg": "{colors.info.700}",
          "featuredText": "{colors.white}",
          "featuredBadgeBg": "{colors.warning.500}",
          "featuredBadgeText": "{colors.neutral.900}",
          "price": "{colors.neutral.900}",
          "priceDescription": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "rating": {
          "starFilled": "{colors.warning.500}",
          "starEmpty": "{colors.neutral.200}",
          "text": "{colors.neutral.600}"
        },
        "nav": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "link": "{colors.neutral.700}",
          "linkHover": "{colors.brand.600}",
          "linkActive": "{colors.brand.700}",
          "border": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "footer": {
          "bg": "{colors.neutral.900}",
          "text": "{colors.neutral.50}",
          "heading": "{colors.white}",
          "muted": "{colors.neutral.300}",
          "link": "{colors.neutral.300}",
          "linkHover": "{colors.brand.300}",
          "border": "{colors.neutral.700}",
          "divider": "{colors.neutral.800}",
          "chipBg": "{colors.neutral.800}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          },
          "light": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.700}",
            "heading": "{colors.neutral.900}",
            "muted": "{colors.neutral.700}",
            "link": "{colors.neutral.700}",
            "linkHover": "{colors.brand.700}",
            "border": "{colors.neutral.700}",
            "divider": "{colors.neutral.700}",
            "chipBg": "{colors.neutral.200}",
            "accent": {
              "neutral": "{colors.neutral.600}",
              "brand": "{colors.brand.600}",
              "info": "{colors.info.600}",
              "success": "{colors.success.600}",
              "warning": "{colors.warning.600}",
              "danger": "{colors.error.600}",
              "cta": "{colors.brand.600}",
              "accent": "{colors.accent.600}"
            }
          }
        },
        "modal": {
          "bg": "{colors.white}",
          "shadow": "0 20px 48px -12px {colors.black} / 0.20",
          "border": "{colors.neutral.700}",
          "overlay": "{colors.black} / 0.6",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "toast": {
          "neutral": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.800}",
            "border": "{colors.neutral.700}",
            "icon": "{colors.neutral.600}"
          },
          "success": {
            "bg": "{colors.success.50}",
            "text": "{colors.success.900}",
            "border": "{colors.success.600}",
            "icon": "{colors.success.600}"
          },
          "warning": {
            "bg": "{colors.warning.50}",
            "text": "{colors.warning.900}",
            "border": "{colors.warning.600}",
            "icon": "{colors.warning.600}"
          },
          "danger": {
            "bg": "{colors.error.50}",
            "text": "{colors.error.800}",
            "border": "{colors.error.600}",
            "icon": "{colors.error.600}"
          },
          "info": {
            "bg": "{colors.info.50}",
            "text": "{colors.info.800}",
            "border": "{colors.info.600}",
            "icon": "{colors.info.600}"
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "tooltip": {
          "bg": "{colors.neutral.900}",
          "text": "{colors.white}",
          "border": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "dropdown": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "item": {
            "default": "transparent",
            "hover": "{colors.neutral.100}",
            "active": "{colors.info.50}",
            "text": "{colors.neutral.900}",
            "disabledText": "{colors.neutral.400}",
            "selectedBg": "{colors.info.100}",
            "selectedText": "{colors.info.800}"
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          },
          "header": "{colors.neutral.500}",
          "divider": "{colors.neutral.700}"
        },
        "tabs": {
          "list": {
            "bg": "{colors.white}",
            "border": "{colors.neutral.700}"
          },
          "item": {
            "text": "{colors.neutral.600}",
            "hover": {
              "bg": "{colors.neutral.100}"
            },
            "active": {
              "text": "{colors.neutral.900}",
              "indicator": "{colors.brand.600}"
            },
            "focus": {
              "ringColor": "{buttons.primary.focusRing}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          },
          "pill": {
            "active": {
              "bg": "{colors.brand.700}",
              "text": "{colors.white}"
            }
          },
          "panel": {
            "bg": "{colors.white}"
          }
        },
        "accordion": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.700}",
          "header": {
            "hoverBg": "{colors.neutral.50}"
          },
          "icon": {
            "collapsed": "{colors.neutral.500}",
            "expanded": "{colors.neutral.900}"
          }
        },
        "breadcrumb": {
          "item": {
            "text": "{colors.neutral.600}",
            "hover": {
              "text": "{colors.brand.600}"
            },
            "active": {
              "text": "{colors.neutral.900}"
            }
          },
          "separator": "{colors.neutral.400}"
        },
        "listGroup": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.700}",
          "heading": "{colors.neutral.900}",
          "muted": "{colors.neutral.500}",
          "item": {
            "hover": {
              "bg": "{colors.neutral.50}"
            },
            "active": {
              "bg": "{colors.brand.700}",
              "text": "{colors.white}"
            },
            "selected": {
              "bg": "{colors.info.50}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          },
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}",
            "thickness": "0.25rem"
          }
        },
        "offcanvas": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.700}",
          "overlay": "{colors.black} / 0.6"
        },
        "carousel": {
          "indicator": {
            "default": "{colors.white} / 0.5",
            "active": "{colors.white}"
          },
          "control": {
            "icon": "{colors.white}",
            "bg": "{colors.black} / 0.3"
          },
          "caption": {
            "bg": "{colors.black} / 0.4",
            "text": "{colors.white}"
          }
        },
        "table": {
          "header": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.700}"
          },
          "text": "{colors.neutral.900}",
          "divider": "{colors.neutral.700}",
          "stripeBg": "{colors.neutral.50}",
          "hoverBg": "{colors.neutral.100}",
          "selectedBg": "{colors.info.50}",
          "row": {
            "neutral": {
              "bg": "{colors.neutral.100}",
              "text": "{colors.neutral.700}"
            },
            "info": {
              "bg": "{colors.info.100}",
              "text": "{colors.info.800}"
            },
            "success": {
              "bg": "{colors.success.100}",
              "text": "{colors.success.900}"
            },
            "warning": {
              "bg": "{colors.warning.100}",
              "text": "{colors.warning.900}"
            },
            "danger": {
              "bg": "{colors.error.100}",
              "text": "{colors.error.900}"
            }
          },
          "caption": {
            "text": "{colors.neutral.700}"
          },
          "footer": {
            "bg": "{colors.neutral.50}",
            "text": "{colors.neutral.900}"
          }
        },
        "alert": {
          "neutral": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.700}",
            "border": "{colors.neutral.700}",
            "icon": "{colors.neutral.600}"
          },
          "brand": {
            "bg": "{colors.brand.50}",
            "text": "{colors.brand.700}",
            "border": "{colors.brand.600}",
            "icon": "{colors.brand.600}"
          },
          "info": {
            "bg": "{colors.info.50}",
            "text": "{colors.info.700}",
            "border": "{colors.info.600}",
            "icon": "{colors.info.600}"
          },
          "success": {
            "bg": "{colors.success.50}",
            "text": "{colors.success.900}",
            "border": "{colors.success.600}",
            "icon": "{colors.success.600}"
          },
          "warning": {
            "bg": "{colors.warning.50}",
            "text": "{colors.warning.900}",
            "border": "{colors.warning.600}",
            "icon": "{colors.warning.600}"
          },
          "danger": {
            "bg": "{colors.error.50}",
            "text": "{colors.error.800}",
            "border": "{colors.error.600}",
            "icon": "{colors.error.600}"
          }
        },
        "pagination": {
          "item": {
            "text": "{colors.neutral.700}",
            "hover": {
              "bg": "{colors.neutral.100}"
            },
            "active": {
              "bg": "{colors.brand.700}",
              "text": "{colors.white}"
            },
            "disabled": {
              "text": "{colors.neutral.400}"
            }
          }
        },
        "stepper": {
          "step": {
            "pending": {
              "bg": "{colors.neutral.200}",
              "text": "{colors.neutral.700}"
            },
            "active": {
              "bg": "{colors.brand.700}",
              "text": "{colors.white}"
            },
            "done": {
              "bg": "{colors.success.800}",
              "text": "{colors.white}"
            }
          },
          "tone": {
            "brand": {
              "active": {
                "bg": "{colors.brand.700}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.success.800}",
                "text": "{colors.white}"
              }
            },
            "accent": {
              "active": {
                "bg": "{colors.accent.700}",
                "text": "{colors.white}"
              },
              "done": {
                "bg": "{colors.accent.900}",
                "text": "{colors.white}"
              }
            }
          },
          "connector": "{colors.neutral.200}",
          "label": {
            "text": "{colors.neutral.700}"
          }
        },
        "popover": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "muted": "{colors.neutral.600}",
          "border": "{colors.neutral.700}",
          "shadow": "0 12px 32px -8px {colors.black} / 0.18",
          "arrow": "{colors.white}"
        },
        "progress": {
          "track": {
            "bg": "{colors.neutral.200}"
          },
          "indicator": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}"
          },
          "label": {
            "text": "{colors.neutral.700}"
          }
        },
        "loadingIndicator": {
          "default": "{colors.neutral.600}",
          "muted": "{colors.neutral.400}",
          "inverse": "{colors.white}",
          "brand": "{colors.brand.600}",
          "info": "{colors.info.600}",
          "success": "{colors.success.600}",
          "warning": "{colors.warning.600}",
          "danger": "{colors.error.600}"
        },
        "switch": {
          "trackBg": "{colors.neutral.300}",
          "trackCheckedBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "trackDisabledBg": "{colors.neutral.100}",
          "thumbDisabledBg": "{colors.neutral.200}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "range": {
          "trackBg": "{colors.neutral.200}",
          "trackFilledBg": "{colors.info.600}",
          "thumbBg": "{colors.white}",
          "thumbBorder": "{colors.info.600}",
          "trackDisabledBg": "{colors.neutral.100}",
          "thumbDisabledBorder": "{colors.neutral.700}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "fileInput": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.900}",
          "actionBg": "{colors.neutral.100}",
          "actionText": "{colors.neutral.700}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.700}",
          "disabledText": "{colors.neutral.400}",
          "focusBorder": "{colors.info.600}",
          "borderInvalid": "{colors.error.700}",
          "bgInvalid": "{colors.error.50}",
          "borderSuccess": "{colors.success.700}",
          "bgSuccess": "{colors.success.50}"
        },
        "inputGroup": {
          "addonBg": "{colors.neutral.100}",
          "addonText": "{colors.neutral.700}",
          "addonBorder": "{colors.neutral.700}",
          "focusBorder": "{colors.info.600}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}"
        },
        "datepicker": {
          "panel": {
            "bg": "{colors.white}",
            "border": "{colors.neutral.700}"
          },
          "header": {
            "text": "{colors.neutral.900}"
          },
          "weekday": {
            "text": "{colors.neutral.400}"
          }
        },
        "day": {
          "default": {
            "text": "{colors.neutral.900}",
            "hover": {
              "bg": "{colors.neutral.100}"
            }
          },
          "selected": {
            "bg": "{colors.brand.700}",
            "text": "{colors.white}"
          },
          "today": {
            "ringColor": "{buttons.primary.focusRing}"
          },
          "outsideMonth": {
            "text": "{colors.neutral.300}"
          },
          "disabled": {
            "text": "{colors.neutral.400}"
          }
        },
        "prose": {
          "blockquote": {
            "border": "{colors.neutral.600}",
            "text": "{colors.neutral.600}"
          },
          "code": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.900}"
          },
          "codeBlock": {
            "bg": "{colors.neutral.100}",
            "text": "{colors.neutral.900}",
            "border": "{colors.neutral.700}"
          },
          "mark": {
            "bg": "{colors.warning.100}",
            "text": "{colors.warning.900}"
          },
          "hr": "{colors.neutral.700}",
          "kbd": {
            "bg": "{colors.neutral.100}",
            "border": "{colors.neutral.700}",
            "text": "{colors.neutral.900}"
          },
          "del": {
            "bg": "{colors.error.100}",
            "text": "{colors.error.900}"
          },
          "ins": {
            "bg": "{colors.success.100}",
            "text": "{colors.success.900}"
          },
          "marker": "{colors.neutral.700}",
          "markerAccent": "{colors.accent.700}",
          "figcaption": {
            "text": "{colors.neutral.700}"
          },
          "dt": {
            "text": "{colors.neutral.900}"
          },
          "dd": {
            "text": "{colors.neutral.700}"
          }
        },
        "externalAuthButton": {
          "bg": "{colors.white}",
          "text": "{colors.neutral.900}",
          "border": "{colors.neutral.700}",
          "hoverBg": "{colors.neutral.50}",
          "activeBg": "{colors.neutral.100}",
          "disabledBg": "{colors.neutral.50}",
          "disabledText": "{colors.neutral.400}",
          "focusRing": "{buttons.primary.focusRing}"
        },
        "checkbox": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "checkedBg": "{colors.info.700}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.700}"
        },
        "radio": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "checkedBg": "{colors.info.700}",
          "checkedBorder": "{colors.info.600}",
          "text": "{colors.white}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.700}"
        },
        "select": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.900}",
          "placeholderText": "{colors.neutral.700}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.700}",
          "focusBorder": "{colors.info.600}",
          "option": {
            "hoverBg": "{colors.neutral.100}",
            "selectedBg": "{colors.info.50}",
            "selectedText": "{colors.info.900}",
            "disabledText": "{colors.neutral.500}"
          },
          "optgroup": {
            "labelText": "{colors.neutral.700}"
          },
          "borderInvalid": "{colors.error.700}",
          "bgInvalid": "{colors.error.50}",
          "borderSuccess": "{colors.success.700}",
          "bgSuccess": "{colors.success.50}"
        },
        "textarea": {
          "bg": "{colors.white}",
          "border": "{colors.neutral.700}",
          "text": "{colors.neutral.900}",
          "placeholder": "{colors.neutral.700}",
          "disabledBg": "{colors.neutral.50}",
          "disabledBorder": "{colors.neutral.700}",
          "focusBorder": "{colors.info.600}",
          "borderInvalid": "{colors.error.700}",
          "bgInvalid": "{colors.error.50}",
          "borderSuccess": "{colors.success.700}",
          "bgSuccess": "{colors.success.50}"
        },
        "fieldset": {
          "border": "{colors.neutral.700}",
          "legendText": "{colors.neutral.900}"
        },
        "label": {
          "text": "{colors.neutral.900}",
          "disabledText": "{colors.neutral.400}",
          "requiredIndicatorText": "{colors.error.600}"
        },
        "skeleton": {
          "base": "{colors.neutral.200}",
          "shimmer": "{colors.neutral.100}"
        },
        "selection": {
          "bg": "{colors.brand.100}",
          "text": "{colors.neutral.900}"
        },
        "caret": {
          "color": "{colors.brand.600}"
        },
        "scrollbar": {
          "track": "{colors.neutral.700}",
          "thumb": "{colors.neutral.400}",
          "thumbHover": "{colors.neutral.500}"
        },
        "chart": {
          "bg": "{colors.white}",
          "grid": "{colors.neutral.200}",
          "axis": "{colors.neutral.500}",
          "label": "{colors.neutral.600}",
          "series": {
            "1": "{colors.brand.600}",
            "2": "{colors.palette.amber.600}",
            "3": "{colors.palette.violet.800}",
            "4": "{colors.palette.cyan.600}",
            "5": "{colors.palette.pink.600}",
            "6": "{colors.palette.emerald.800}",
            "7": "{colors.palette.lime.700}",
            "8": "{colors.palette.orange.800}"
          },
          "sequential": {
            "1": "{colors.brand.100}",
            "2": "{colors.brand.200}",
            "3": "{colors.brand.300}",
            "4": "{colors.brand.400}",
            "5": "{colors.brand.600}",
            "6": "{colors.brand.800}",
            "7": "{colors.brand.900}"
          },
          "diverging": {
            "1": "{colors.palette.red.700}",
            "2": "{colors.palette.red.400}",
            "3": "{colors.palette.red.200}",
            "4": "{colors.neutral.200}",
            "5": "{colors.palette.blue.200}",
            "6": "{colors.palette.blue.400}",
            "7": "{colors.palette.blue.700}"
          }
        },
        "quote": {
          "text": "{colors.neutral.900}",
          "attributionName": "{colors.neutral.900}",
          "attributionRole": "{colors.neutral.700}",
          "mark": "{colors.accent.700}",
          "border": "{colors.neutral.700}",
          "accent": {
            "neutral": "{colors.neutral.600}",
            "brand": "{colors.brand.600}",
            "info": "{colors.info.600}",
            "success": "{colors.success.600}",
            "warning": "{colors.warning.600}",
            "danger": "{colors.error.600}",
            "cta": "{colors.brand.600}",
            "accent": "{colors.accent.600}"
          }
        },
        "meter": {
          "track": "{colors.neutral.200}",
          "fill": {
            "optimum": "{colors.success.800}",
            "suboptimum": "{colors.warning.800}",
            "critical": "{colors.error.700}"
          }
        },
        "code": {
          "syntax": {
            "keyword": "{colors.accent.800}",
            "string": "{colors.success.900}",
            "number": "{colors.warning.900}",
            "comment": "{colors.neutral.700}",
            "function": "{colors.brand.800}",
            "variable": "{colors.error.800}",
            "type": "{colors.info.800}",
            "operator": "{colors.neutral.800}",
            "punctuation": "{colors.neutral.700}",
            "tag": "{colors.palette.pink.900}",
            "attribute": "{colors.palette.teal.900}"
          }
        },
        "proofing": {
          "spelling": "{colors.error.700}",
          "grammar": "{colors.info.700}"
        }
      },
      "buttons": {
        "primary": {
          "bg": "{colors.info.700}",
          "bgHover": "{colors.info.800}",
          "bgActive": "{colors.info.900}",
          "bgDisabled": "{colors.neutral.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        },
        "secondary": {
          "bg": "{colors.white}",
          "bgHover": "{colors.neutral.50}",
          "bgActive": "{colors.neutral.100}",
          "bgDisabled": "{colors.neutral.50}",
          "text": "{colors.info.800}",
          "textDisabled": "{colors.neutral.400}",
          "border": "{colors.info.800}",
          "borderDisabled": "{colors.neutral.200}",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        },
        "ghost": {
          "bg": "transparent",
          "bgHover": "{colors.info.50}",
          "bgActive": "{colors.info.100}",
          "bgDisabled": "transparent",
          "text": "{colors.info.800}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        },
        "danger": {
          "bg": "{colors.error.800}",
          "bgHover": "{colors.error.900}",
          "bgActive": "{colors.error.900}",
          "bgDisabled": "{colors.error.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.error.500} / 0.4",
          "focusVisible": "{colors.error.500} / 0.4"
        },
        "success": {
          "bg": "{colors.success.800}",
          "bgHover": "{colors.success.900}",
          "bgActive": "{colors.success.900}",
          "bgDisabled": "{colors.success.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.success.500} / 0.4",
          "focusVisible": "{colors.success.500} / 0.4"
        },
        "warning": {
          "bg": "{colors.warning.900}",
          "bgHover": "{colors.palette.amber.950}",
          "bgActive": "{colors.palette.amber.950}",
          "bgDisabled": "{colors.warning.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.warning.500} / 0.4",
          "focusVisible": "{colors.warning.500} / 0.4"
        },
        "link": {
          "bg": "transparent",
          "bgHover": "transparent",
          "bgActive": "transparent",
          "bgDisabled": "transparent",
          "text": "{colors.info.700}",
          "textHover": "{colors.info.800}",
          "textActive": "{colors.info.900}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        },
        "light": {
          "bg": "{colors.neutral.100}",
          "bgHover": "{colors.neutral.200}",
          "bgActive": "{colors.neutral.300}",
          "bgDisabled": "{colors.neutral.50}",
          "text": "{colors.neutral.900}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.neutral.400} / 0.4",
          "focusVisible": "{colors.neutral.400} / 0.4"
        },
        "dark": {
          "bg": "{colors.neutral.900}",
          "bgHover": "{colors.neutral.800}",
          "bgActive": "{colors.neutral.700}",
          "bgDisabled": "{colors.neutral.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.neutral.500} / 0.4",
          "focusVisible": "{colors.neutral.500} / 0.4"
        },
        "cta": {
          "bg": "{colors.brand.700}",
          "bgHover": "{colors.brand.800}",
          "bgActive": "{colors.brand.900}",
          "bgDisabled": "{colors.brand.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "shadow": "0 4px 14px 0 {colors.brand.500} / 0.39",
          "focusRing": "{colors.brand.500} / 0.4"
        },
        "accent": {
          "bg": "{colors.accent.700}",
          "bgHover": "{colors.accent.800}",
          "bgActive": "{colors.accent.900}",
          "bgDisabled": "{colors.accent.200}",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "focusRing": "{colors.accent.500} / 0.4",
          "focusVisible": "{colors.accent.500} / 0.4"
        },
        "accentOutline": {
          "bg": "{colors.white}",
          "bgHover": "{colors.accent.50}",
          "bgActive": "{colors.accent.100}",
          "bgDisabled": "{colors.neutral.50}",
          "text": "{colors.accent.800}",
          "textDisabled": "{colors.neutral.400}",
          "border": "{colors.accent.800}",
          "borderDisabled": "{colors.neutral.200}",
          "focusRing": "{colors.accent.500} / 0.4",
          "focusVisible": "{colors.accent.500} / 0.4"
        },
        "inverse": {
          "bg": "{colors.white} / 0.12",
          "bgHover": "{colors.white} / 0.2",
          "bgActive": "{colors.white} / 0.28",
          "bgDisabled": "{colors.white} / 0.08",
          "text": "{colors.white}",
          "textDisabled": "{colors.neutral.400}",
          "border": "{colors.white} / 0.3",
          "borderDisabled": "{colors.white} / 0.16",
          "focusRing": "{colors.info.500} / 0.4",
          "focusVisible": "{colors.info.500} / 0.4"
        }
      },
      "link": {
        "default": "{colors.brand.700}",
        "hover": "{colors.brand.800}",
        "active": "{colors.brand.900}",
        "visited": "{colors.accent.700}",
        "onInverse": "{colors.neutral.300}",
        "onInverseHover": "{colors.brand.300}",
        "underline": "{colors.brand.700}",
        "underlineHover": "{colors.brand.800}"
      }
    }
  },
  "colors": {
    "brand": {
      "50": "#eef4ff",
      "100": "#d9e7ff",
      "200": "#b9d2ff",
      "300": "#8ab6ff",
      "400": "#5a92ff",
      "500": "#336df4",
      "600": "#1f57db",
      "700": "#1946b4",
      "800": "#173b8f",
      "900": "#16336f"
    },
    "neutral": {
      "50": "#f7f8fb",
      "100": "#eef1f6",
      "200": "#d9dfeb",
      "300": "#b7c1d4",
      "400": "#8a96ad",
      "500": "#657287",
      "600": "#4b576a",
      "700": "#374253",
      "800": "#222b38",
      "900": "#141b24"
    },
    "accent": {
      "50": "#f6f2ff",
      "100": "#eee5ff",
      "200": "#ddccff",
      "300": "#c3a7ff",
      "400": "#a279ff",
      "500": "#854ff7",
      "600": "#7135dd",
      "700": "#5d28b8",
      "800": "#4d2393",
      "900": "#401f75"
    },
    "success": {
      "50": "#f0fdf4",
      "100": "#dcfce7",
      "200": "#bbf7d0",
      "300": "#86efac",
      "400": "#4ade80",
      "500": "#22c55e",
      "600": "#16a34a",
      "700": "#15803d",
      "800": "#166534",
      "900": "#14532d"
    },
    "warning": {
      "50": "#fffbea",
      "100": "#fff1c2",
      "200": "#ffe08a",
      "300": "#ffd24d",
      "400": "#ffc21a",
      "500": "#f5ad00",
      "600": "#d48806",
      "700": "#ad6800",
      "800": "#8f5200",
      "900": "#734000"
    },
    "error": {
      "50": "#fef2f2",
      "100": "#fee2e2",
      "200": "#fecaca",
      "300": "#fca5a5",
      "400": "#f87171",
      "500": "#ef4444",
      "600": "#dc2626",
      "700": "#b91c1c",
      "800": "#991b1b",
      "900": "#7f1d1d"
    },
    "info": {
      "50": "#f0f9ff",
      "100": "#e0f2fe",
      "200": "#bae6fd",
      "300": "#7dd3fc",
      "400": "#38bdf8",
      "500": "#0ea5e9",
      "600": "#0369a1",
      "700": "#075985",
      "800": "#0c4a6e",
      "900": "#082f49"
    },
    "indigo": {
      "500": "#5b6ee1",
      "600": "#4d61db"
    },
    "violet": {
      "600": "#6f3fd7"
    },
    "focus": {
      "primary": "{colors.brand.500}",
      "error": "{colors.error.500}",
      "info": "{colors.info.600}"
    },
    "white": "#ffffff",
    "black": "#000000",
    "palette": {
      "red": {
        "50": "#fef2f2",
        "100": "#ffe2e2",
        "200": "#ffc9c9",
        "300": "#ffa2a2",
        "400": "#ff6467",
        "500": "#fb2c36",
        "600": "#e7000b",
        "700": "#c10007",
        "800": "#9f0712",
        "900": "#82181a",
        "950": "#460809"
      },
      "orange": {
        "50": "#fff7ed",
        "100": "#ffedd4",
        "200": "#ffd6a7",
        "300": "#ffb86a",
        "400": "#ff8904",
        "500": "#ff6900",
        "600": "#f54900",
        "700": "#ca3500",
        "800": "#9f2d00",
        "900": "#7e2a0c",
        "950": "#441306"
      },
      "amber": {
        "50": "#fffbeb",
        "100": "#fef3c6",
        "200": "#fee685",
        "300": "#ffd230",
        "400": "#ffb900",
        "500": "#fe9a00",
        "600": "#e17100",
        "700": "#bb4d00",
        "800": "#973c00",
        "900": "#7b3306",
        "950": "#461901"
      },
      "yellow": {
        "50": "#fefce8",
        "100": "#fef9c2",
        "200": "#fff085",
        "300": "#ffdf20",
        "400": "#fdc700",
        "500": "#f0b100",
        "600": "#d08700",
        "700": "#a65f00",
        "800": "#894b00",
        "900": "#733e0a",
        "950": "#432004"
      },
      "lime": {
        "50": "#f7fee7",
        "100": "#ecfcca",
        "200": "#d8f999",
        "300": "#bbf451",
        "400": "#9ae600",
        "500": "#7ccf00",
        "600": "#5ea500",
        "700": "#497d00",
        "800": "#3c6300",
        "900": "#35530e",
        "950": "#192e03"
      },
      "green": {
        "50": "#f0fdf4",
        "100": "#dcfce7",
        "200": "#b9f8cf",
        "300": "#7bf1a8",
        "400": "#05df72",
        "500": "#00c950",
        "600": "#00a63e",
        "700": "#008236",
        "800": "#016630",
        "900": "#0d542b",
        "950": "#032e15"
      },
      "emerald": {
        "50": "#ecfdf5",
        "100": "#d0fae5",
        "200": "#a4f4cf",
        "300": "#5ee9b5",
        "400": "#00d492",
        "500": "#00bc7d",
        "600": "#009966",
        "700": "#007a55",
        "800": "#006045",
        "900": "#004f3b",
        "950": "#002c22"
      },
      "teal": {
        "50": "#f0fdfa",
        "100": "#cbfbf1",
        "200": "#96f7e4",
        "300": "#46ecd5",
        "400": "#00d5be",
        "500": "#00bba7",
        "600": "#009689",
        "700": "#00786f",
        "800": "#005f5a",
        "900": "#0b4f4a",
        "950": "#022f2e"
      },
      "cyan": {
        "50": "#ecfeff",
        "100": "#cefafe",
        "200": "#a2f4fd",
        "300": "#53eafd",
        "400": "#00d3f2",
        "500": "#00b8db",
        "600": "#0092b8",
        "700": "#007595",
        "800": "#005f78",
        "900": "#104e64",
        "950": "#053345"
      },
      "sky": {
        "50": "#f0f9ff",
        "100": "#dff2fe",
        "200": "#b8e6fe",
        "300": "#74d4ff",
        "400": "#00bcff",
        "500": "#00a6f4",
        "600": "#0084d1",
        "700": "#0069a8",
        "800": "#00598a",
        "900": "#024a70",
        "950": "#052f4a"
      },
      "blue": {
        "50": "#eff6ff",
        "100": "#dbeafe",
        "200": "#bedbff",
        "300": "#8ec5ff",
        "400": "#51a2ff",
        "500": "#2b7fff",
        "600": "#155dfc",
        "700": "#1447e6",
        "800": "#193cb8",
        "900": "#1c398e",
        "950": "#162456"
      },
      "indigo": {
        "50": "#eef2ff",
        "100": "#e0e7ff",
        "200": "#c6d2ff",
        "300": "#a3b3ff",
        "400": "#7c86ff",
        "500": "#615fff",
        "600": "#4f39f6",
        "700": "#432dd7",
        "800": "#372aac",
        "900": "#312c85",
        "950": "#1e1a4d"
      },
      "violet": {
        "50": "#f5f3ff",
        "100": "#ede9fe",
        "200": "#ddd6ff",
        "300": "#c4b4ff",
        "400": "#a684ff",
        "500": "#8e51ff",
        "600": "#7f22fe",
        "700": "#7008e7",
        "800": "#5d0ec0",
        "900": "#4d179a",
        "950": "#2f0d68"
      },
      "purple": {
        "50": "#faf5ff",
        "100": "#f3e8ff",
        "200": "#e9d4ff",
        "300": "#dab2ff",
        "400": "#c27aff",
        "500": "#ad46ff",
        "600": "#9810fa",
        "700": "#8200db",
        "800": "#6e11b0",
        "900": "#59168b",
        "950": "#3c0366"
      },
      "fuchsia": {
        "50": "#fdf4ff",
        "100": "#fae8ff",
        "200": "#f6cfff",
        "300": "#f4a8ff",
        "400": "#ed6aff",
        "500": "#e12afb",
        "600": "#c800de",
        "700": "#a800b7",
        "800": "#8a0194",
        "900": "#721378",
        "950": "#4b004f"
      },
      "pink": {
        "50": "#fdf2f8",
        "100": "#fce7f3",
        "200": "#fccee8",
        "300": "#fda5d5",
        "400": "#fb64b6",
        "500": "#f6339a",
        "600": "#e60076",
        "700": "#c6005c",
        "800": "#a3004c",
        "900": "#861043",
        "950": "#510424"
      },
      "rose": {
        "50": "#fff1f2",
        "100": "#ffe4e6",
        "200": "#ffccd3",
        "300": "#ffa1ad",
        "400": "#ff637e",
        "500": "#ff2056",
        "600": "#ec003f",
        "700": "#c70036",
        "800": "#a50036",
        "900": "#8b0836",
        "950": "#4d0218"
      },
      "slate": {
        "50": "#f8fafc",
        "100": "#f1f5f9",
        "200": "#e2e8f0",
        "300": "#cad5e2",
        "400": "#90a1b9",
        "500": "#62748e",
        "600": "#45556c",
        "700": "#314158",
        "800": "#1d293d",
        "900": "#0f172b",
        "950": "#020618"
      },
      "gray": {
        "50": "#f9fafb",
        "100": "#f3f4f6",
        "200": "#e5e7eb",
        "300": "#d1d5dc",
        "400": "#99a1af",
        "500": "#6a7282",
        "600": "#4a5565",
        "700": "#364153",
        "800": "#1e2939",
        "900": "#101828",
        "950": "#030712"
      },
      "zinc": {
        "50": "#fafafa",
        "100": "#f4f4f5",
        "200": "#e4e4e7",
        "300": "#d4d4d8",
        "400": "#9f9fa9",
        "500": "#71717b",
        "600": "#52525c",
        "700": "#3f3f46",
        "800": "#27272a",
        "900": "#18181b",
        "950": "#09090b"
      },
      "neutral": {
        "50": "#fafafa",
        "100": "#f5f5f5",
        "200": "#e5e5e5",
        "300": "#d4d4d4",
        "400": "#a1a1a1",
        "500": "#737373",
        "600": "#525252",
        "700": "#404040",
        "800": "#262626",
        "900": "#171717",
        "950": "#0a0a0a"
      },
      "stone": {
        "50": "#fafaf9",
        "100": "#f5f5f4",
        "200": "#e7e5e4",
        "300": "#d6d3d1",
        "400": "#a6a09b",
        "500": "#79716b",
        "600": "#57534d",
        "700": "#44403b",
        "800": "#292524",
        "900": "#1c1917",
        "950": "#0c0a09"
      },
      "mauve": {
        "50": "#fafafa",
        "100": "#f3f1f3",
        "200": "#e7e4e7",
        "300": "#d7d0d7",
        "400": "#a89ea9",
        "500": "#79697b",
        "600": "#594c5b",
        "700": "#463947",
        "800": "#2a212c",
        "900": "#1d161e",
        "950": "#0c090c"
      },
      "olive": {
        "50": "#fbfbf9",
        "100": "#f4f4f0",
        "200": "#e8e8e3",
        "300": "#d8d8d0",
        "400": "#abab9c",
        "500": "#7c7c67",
        "600": "#5b5b4b",
        "700": "#474739",
        "800": "#2b2b22",
        "900": "#1d1d16",
        "950": "#0c0c09"
      },
      "mist": {
        "50": "#f9fbfb",
        "100": "#f1f3f3",
        "200": "#e3e7e8",
        "300": "#d0d6d8",
        "400": "#9ca8ab",
        "500": "#67787c",
        "600": "#4b585b",
        "700": "#394447",
        "800": "#22292b",
        "900": "#161b1d",
        "950": "#090b0c"
      },
      "taupe": {
        "50": "#fbfaf9",
        "100": "#f3f1f1",
        "200": "#e8e4e3",
        "300": "#d8d2d0",
        "400": "#aba09c",
        "500": "#7c6d67",
        "600": "#5b4f4b",
        "700": "#473c39",
        "800": "#2b2422",
        "900": "#1d1816",
        "950": "#0c0a09"
      },
      "integration-ink": {
        "50": "#fafafb",
        "100": "#f5f5f6",
        "200": "#e7e8e9",
        "300": "#d3d4d6",
        "400": "#9ea0a3",
        "500": "#707376",
        "600": "#525457",
        "700": "#3e4143",
        "800": "#27292b",
        "900": "#16181a",
        "950": "#06080a"
      },
      "integration-gunmetal": {
        "50": "#f0f0f1",
        "100": "#eaebec",
        "200": "#dddedf",
        "300": "#c8cbcd",
        "400": "#93979a",
        "500": "#666b6e",
        "600": "#484c50",
        "700": "#35393c",
        "800": "#1f2225",
        "900": "#0c1014",
        "950": "#000104"
      },
      "integration-signal-blue": {
        "50": "#ebf0f9",
        "100": "#d8e3f8",
        "200": "#bfd4f9",
        "300": "#95bdf9",
        "400": "#4a9df7",
        "500": "#0083f7",
        "600": "#006dfa",
        "700": "#005ce8",
        "800": "#004bb8",
        "900": "#003f8a",
        "950": "#002552"
      },
      "integration-icy-blue": {
        "50": "#e4f0fa",
        "100": "#cbe5fb",
        "200": "#a4d8ff",
        "300": "#59c4ff",
        "400": "#00a8ff",
        "500": "#0090ff",
        "600": "#007cff",
        "700": "#006aff",
        "800": "#0055ce",
        "900": "#004699",
        "950": "#002a5a"
      },
      "phcdevworks-raspberry-red": {
        "50": "#fff3f4",
        "100": "#ffe7e8",
        "200": "#ffcfd2",
        "300": "#fea5ae",
        "400": "#fd6982",
        "500": "#fe2b67",
        "600": "#ee005a",
        "700": "#c8054b",
        "800": "#a4113e",
        "900": "#8a1635",
        "950": "#4d081a"
      },
      "phcdevworks-deep-space-blue": {
        "50": "#edf1f7",
        "100": "#dce5f1",
        "200": "#c4d5ec",
        "300": "#a1bee3",
        "400": "#6b9ed5",
        "500": "#2583ca",
        "600": "#006dc2",
        "700": "#005bb0",
        "800": "#004a8c",
        "900": "#003f6d",
        "950": "#012641"
      },
      "phcdevworks-paper": {
        "50": "#fcfaf7",
        "100": "#f7f5f2",
        "200": "#e9e5e0",
        "300": "#d9d3ca",
        "400": "#aca08b",
        "500": "#807056",
        "600": "#5e523d",
        "700": "#4a3f2d",
        "800": "#2b251b",
        "900": "#1f190e",
        "950": "#0e0a05"
      },
      "bradpotts-teal": {
        "50": "#f1fdfc",
        "100": "#cef9f7",
        "200": "#9cf4f0",
        "300": "#5ae8e5",
        "400": "#34d1cf",
        "500": "#2db7b6",
        "600": "#249394",
        "700": "#1c7578",
        "800": "#165d61",
        "900": "#174d50",
        "950": "#092e31"
      },
      "bradpotts-ink": {
        "50": "#f7fafb",
        "100": "#f0f6f8",
        "200": "#dfe9ee",
        "300": "#c6d7df",
        "400": "#85a5b3",
        "500": "#557987",
        "600": "#395966",
        "700": "#244552",
        "800": "#0f2d38",
        "900": "#001b25",
        "950": "#00090f"
      }
    }
  },
  "space": {
    "0": "0rem",
    "1": "0.0625rem",
    "2": "0.125rem",
    "4": "0.25rem",
    "6": "0.375rem",
    "8": "0.5rem",
    "10": "0.625rem",
    "12": "0.75rem",
    "14": "0.875rem",
    "16": "1rem",
    "20": "1.25rem",
    "24": "1.5rem",
    "28": "1.75rem",
    "32": "2rem",
    "40": "2.5rem",
    "48": "3rem",
    "56": "3.5rem",
    "64": "4rem",
    "72": "4.5rem",
    "80": "5rem",
    "96": "6rem",
    "128": "8rem",
    "160": "10rem",
    "192": "12rem",
    "240": "15rem"
  },
  "radii": {
    "none": "0",
    "sm": "2px",
    "md": "4px",
    "lg": "8px",
    "xl": "12px",
    "2xl": "16px",
    "3xl": "24px",
    "4xl": "32px",
    "pill": "999px"
  },
  "shadows": {
    "none": "none",
    "sm": "0 1px 2px 0 {colors.black} / 0.06",
    "md": "0 2px 6px -1px {colors.black} / 0.08",
    "lg": "0 6px 16px -4px {colors.black} / 0.12",
    "xl": "0 12px 24px -6px {colors.black} / 0.15",
    "2xl": "0 20px 48px -12px {colors.black} / 0.20",
    "inset": {
      "sm": "inset 0 1px 2px 0 {colors.black} / 0.06, inset 0 -1px 2px 0 {colors.black} / 0.06",
      "md": "inset 0 2px 6px -1px {colors.black} / 0.08, inset 0 -2px 6px -1px {colors.black} / 0.08",
      "lg": "inset 0 6px 16px -4px {colors.black} / 0.12, inset 0 -6px 16px -4px {colors.black} / 0.12",
      "xl": "inset 0 12px 24px -6px {colors.black} / 0.15, inset 0 -12px 24px -6px {colors.black} / 0.15",
      "2xl": "inset 0 20px 48px -12px {colors.black} / 0.20, inset 0 -20px 48px -12px {colors.black} / 0.20"
    }
  },
  "breakpoints": {
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px",
    "2xl": "1536px"
  },
  "zIndex": {
    "base": "0",
    "dropdown": "1000",
    "sticky": "1100",
    "fixed": "1200",
    "overlay": "1300",
    "modal": "1400",
    "popover": "1500",
    "tooltip": "1600",
    "toast": "1700"
  },
  "transitions": {
    "duration": {
      "reduced": "0.01ms",
      "instant": "75ms",
      "fast": "150ms",
      "base": "200ms",
      "relaxed": "250ms",
      "moderate": "300ms",
      "slow": "500ms",
      "slower": "700ms",
      "long": "1000ms",
      "slowest": "1200ms",
      "ambient": "7000ms"
    },
    "easing": {
      "linear": "linear",
      "in": "cubic-bezier(0.4, 0, 1, 1)",
      "out": "cubic-bezier(0, 0, 0.2, 1)",
      "inOut": "cubic-bezier(0.4, 0, 0.2, 1)",
      "spring": "cubic-bezier(0.4, 0, 0.2, 1)",
      "overshoot": "cubic-bezier(0.34, 1.56, 0.64, 1)"
    }
  },
  "animations": {
    "fadeIn": {
      "duration": "{transitions.duration.base}",
      "easing": "{transitions.easing.out}",
      "keyframes": "fade-in"
    },
    "fadeOut": {
      "duration": "{transitions.duration.fast}",
      "easing": "{transitions.easing.in}",
      "keyframes": "fade-out"
    },
    "slideUp": {
      "duration": "{transitions.duration.moderate}",
      "easing": "{transitions.easing.out}",
      "keyframes": "slide-up"
    },
    "slideDown": {
      "duration": "{transitions.duration.moderate}",
      "easing": "{transitions.easing.out}",
      "keyframes": "slide-down"
    },
    "scaleIn": {
      "duration": "{transitions.duration.base}",
      "easing": "{transitions.easing.overshoot}",
      "keyframes": "scale-in"
    },
    "bounce": {
      "duration": "{transitions.duration.moderate}",
      "easing": "{transitions.easing.spring}",
      "keyframes": "bounce"
    },
    "shake": {
      "duration": "{transitions.duration.relaxed}",
      "easing": "{transitions.easing.spring}",
      "keyframes": "shake"
    },
    "pulse": {
      "duration": "{transitions.duration.slowest}",
      "easing": "{transitions.easing.spring}",
      "keyframes": "pulse"
    },
    "reducedMotion": {
      "fadeIn": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "fade-in"
      },
      "fadeOut": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "fade-out"
      },
      "slideUp": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "slide-up"
      },
      "slideDown": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "slide-down"
      },
      "scaleIn": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "scale-in"
      },
      "bounce": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "bounce"
      },
      "shake": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "shake"
      },
      "pulse": {
        "duration": "{transitions.duration.reduced}",
        "easing": "{transitions.easing.linear}",
        "keyframes": "pulse"
      }
    }
  },
  "opacity": {
    "disabled": "0.38",
    "hover": "0.92",
    "active": "0.84",
    "loading": "0.6",
    "focus": "1",
    "overlay": "0.5",
    "tooltip": "0.95"
  },
  "aspectRatios": {
    "square": "1/1",
    "video": "16/9",
    "classic": "3/2",
    "portrait": "3/4",
    "landscape": "4/3",
    "ultrawide": "21/9",
    "hero": "2/1"
  },
  "icons": {
    "xs": "12px",
    "sm": "16px",
    "md": "20px",
    "lg": "24px",
    "xl": "32px",
    "2xl": "40px",
    "3xl": "48px"
  },
  "accessibility": {
    "focusRing": {
      "width": "2px",
      "offset": "2px",
      "style": "solid"
    },
    "reducedMotion": "{transitions.duration.reduced}",
    "forcedColors": "auto",
    "minTouchTarget": "44px",
    "minTextSize": "16px"
  },
  "border": {
    "width": {
      "none": "0",
      "base": "1px",
      "thick": "2px"
    },
    "style": {
      "none": "none",
      "solid": "solid",
      "dashed": "dashed",
      "dotted": "dotted"
    }
  },
  "tracking": {
    "tightest": "-0.075em",
    "tighter": "-0.05em",
    "tight": "-0.025em",
    "normal": "0em",
    "wide": "0.025em",
    "wider": "0.05em",
    "widest": "0.1em"
  },
  "leading": {
    "none": "1",
    "tight": "1.25",
    "snug": "1.375",
    "normal": "1.5",
    "relaxed": "1.625",
    "loose": "2"
  },
  "textDecoration": {
    "thickness": {
      "thin": "1px",
      "base": "2px",
      "thick": "3px"
    },
    "offset": {
      "sm": "0.125em",
      "md": "0.2em",
      "lg": "0.3em"
    }
  },
  "fontWeight": {
    "normal": 400,
    "medium": 500,
    "semibold": 600,
    "bold": 700,
    "extrabold": 800,
    "black": 900
  },
  "fontSize": {
    "12": "0.75rem",
    "14": "0.875rem",
    "16": "1rem",
    "18": "1.125rem",
    "20": "1.25rem",
    "24": "1.5rem",
    "30": "1.875rem",
    "36": "2.25rem",
    "48": "3rem",
    "60": "3.75rem",
    "72": "4.5rem",
    "96": "6rem",
    "128": "8rem"
  },
  "surface": {
    "page": "{colors.neutral.50}",
    "card": "{colors.white}",
    "input": "{colors.white}",
    "overlay": "{colors.black} / 0.6",
    "hover": "{colors.neutral.100}",
    "selected": "{colors.info.50}",
    "active": "{colors.neutral.200}",
    "divider": "{colors.neutral.200}",
    "inverse": "{colors.neutral.900}"
  },
  "link": {
    "default": "{colors.brand.600}",
    "hover": "{colors.brand.700}",
    "active": "{colors.brand.800}",
    "visited": "{colors.accent.700}",
    "onInverse": "{colors.neutral.300}",
    "onInverseHover": "{colors.brand.300}",
    "underline": "{colors.brand.600} / 0.4",
    "underlineHover": "{colors.brand.700}"
  },
  "action": {
    "bg": "{colors.brand.700}",
    "bgHover": "{colors.brand.800}",
    "bgActive": "{colors.brand.900}",
    "text": "{colors.white}",
    "focusRing": "{colors.brand.500} / 0.4",
    "onPage": "{colors.brand.700}",
    "onSurface": "{colors.brand.700}",
    "rail": "{colors.brand.700}"
  },
  "text": {
    "onPage": {
      "default": "{colors.neutral.900}",
      "muted": "{colors.neutral.600}",
      "subtle": "{colors.neutral.500}",
      "meta": "{colors.neutral.500}",
      "brand": "{colors.brand.600}",
      "accent": "{colors.accent.600}"
    },
    "onSurface": {
      "default": "{colors.neutral.900}",
      "muted": "{colors.neutral.600}",
      "subtle": "{colors.neutral.500}",
      "meta": "{colors.neutral.500}",
      "brand": "{colors.brand.600}",
      "accent": "{colors.accent.600}"
    },
    "onInverse": {
      "default": "{colors.neutral.50}",
      "muted": "{colors.neutral.300}",
      "brand": "{colors.brand.300}",
      "accent": "{colors.accent.300}"
    },
    "onGradient": {
      "action": "{colors.white}"
    }
  },
  "layout": {
    "section": {
      "padding": {
        "sm": "1.5rem",
        "md": "2rem",
        "lg": "3rem",
        "xl": "4rem",
        "2xl": "5rem",
        "3xl": "6rem",
        "4xl": "8rem"
      },
      "gap": {
        "sm": "1rem",
        "md": "1.5rem",
        "lg": "2rem",
        "xl": "2.5rem",
        "2xl": "3rem",
        "3xl": "4rem",
        "4xl": "5rem"
      }
    },
    "stack": {
      "gap": {
        "xxs": "0.125rem",
        "xs": "0.25rem",
        "sm": "0.5rem",
        "md": "1rem",
        "lg": "1.5rem",
        "xl": "2.5rem",
        "2xl": "3rem",
        "3xl": "4rem",
        "4xl": "5rem"
      }
    },
    "container": {
      "paddingInline": {
        "sm": "1rem",
        "md": "1.5rem",
        "lg": "2rem",
        "xl": "2.5rem",
        "2xl": "3rem",
        "3xl": "4rem",
        "4xl": "5rem"
      },
      "maxWidth": "72rem",
      "maxWidthProse": "65ch",
      "maxWidthWide": "80rem"
    },
    "hero": {
      "paddingTop": {
        "sm": "{layout.section.padding.2xl}",
        "md": "{layout.section.padding.3xl}",
        "lg": "{layout.section.padding.4xl}"
      },
      "paddingBottom": {
        "sm": "{layout.section.padding.xl}",
        "md": "{layout.section.padding.2xl}",
        "lg": "{layout.section.padding.3xl}"
      }
    },
    "sidebar": {
      "width": "16rem"
    },
    "prose": {
      "flow": {
        "listItem": "0.5rem",
        "headingAfter": "1rem",
        "paragraph": "1.5rem",
        "list": "1.5rem",
        "blockquote": "2rem",
        "figure": "2rem",
        "heading": "2.5rem",
        "hr": "3rem"
      }
    },
    "responsive": {
      "lg": {
        "section": {
          "padding": {
            "xl": "6rem",
            "2xl": "8rem",
            "3xl": "10rem",
            "4xl": "12rem"
          },
          "gap": {
            "xl": "3rem",
            "2xl": "4rem",
            "3xl": "6rem",
            "4xl": "8rem"
          }
        },
        "stack": {
          "gap": {
            "xl": "3rem",
            "2xl": "4rem",
            "3xl": "6rem",
            "4xl": "8rem"
          }
        },
        "container": {
          "paddingInline": {
            "xl": "3rem",
            "2xl": "4rem",
            "3xl": "6rem",
            "4xl": "8rem"
          }
        }
      }
    }
  },
  "elevation": {
    "flat": {
      "shadow": "{shadows.none}",
      "surface": "{surface.page}",
      "zIndex": "{zIndex.base}"
    },
    "raised": {
      "shadow": "{shadows.md}",
      "surface": "{surface.card}",
      "zIndex": "{zIndex.base}"
    },
    "overlay": {
      "shadow": "{shadows.lg}",
      "surface": "{surface.card}",
      "zIndex": "{zIndex.dropdown}"
    },
    "modal": {
      "shadow": "{shadows.2xl}",
      "surface": "{surface.card}",
      "zIndex": "{zIndex.modal}"
    }
  },
  "decorative": {
    "pattern": {
      "cell": {
        "sm": "{space.12}",
        "md": "{space.20}",
        "lg": "{space.32}",
        "xl": "{space.48}"
      },
      "dotRadius": {
        "sm": "{space.1}",
        "md": "{space.2}",
        "lg": "{space.4}"
      },
      "lineWeight": {
        "sm": "{space.1}",
        "md": "{space.2}",
        "lg": "{space.4}"
      },
      "opacity": {
        "subtle": "0.25",
        "muted": "0.5",
        "strong": "0.75"
      }
    },
    "fade": {
      "edge": {
        "solid": "0%",
        "clear": "100%"
      },
      "corner": {
        "solid": "0%",
        "clear": "50%"
      },
      "radial": {
        "solid": "25%",
        "clear": "75%"
      }
    },
    "shimmer": {
      "band": {
        "start": "35%",
        "peak": "50%",
        "end": "65%"
      },
      "travel": "60%"
    },
    "gradient": {
      "action": "linear-gradient(135deg, {colors.brand.500} 0%, {colors.brand.700} 100%)",
      "actionSurface": "linear-gradient(135deg, {colors.brand.700} 0%, {colors.brand.900} 100%)",
      "wash": "radial-gradient(ellipse 80% 100% at 50% 0%, {colors.brand.100} 0%, {colors.brand.50} 50%, {colors.neutral.50} 100%)"
    }
  },
  "font": {
    "xs": {
      "size": "0.75rem",
      "lineHeight": "1.25rem",
      "weight": 400,
      "letterSpacing": "0.02em"
    },
    "sm": {
      "size": "0.875rem",
      "lineHeight": "1.5rem",
      "weight": 400,
      "letterSpacing": "0em"
    },
    "md": {
      "size": "1rem",
      "lineHeight": "1.75rem",
      "weight": 500,
      "letterSpacing": "0em"
    },
    "lg": {
      "size": "1.125rem",
      "lineHeight": "1.875rem",
      "weight": 500,
      "letterSpacing": "0em"
    },
    "xl": {
      "size": "1.25rem",
      "lineHeight": "2rem",
      "weight": 600,
      "letterSpacing": "0em"
    },
    "2xl": {
      "size": "1.5rem",
      "lineHeight": "2.125rem",
      "weight": 600,
      "letterSpacing": "0em"
    },
    "3xl": {
      "size": "1.875rem",
      "lineHeight": "2.5rem",
      "weight": 700,
      "letterSpacing": "0em"
    },
    "4xl": {
      "size": "2.25rem",
      "lineHeight": "2.75rem",
      "weight": 700,
      "letterSpacing": "0em"
    },
    "5xl": {
      "size": "3rem",
      "lineHeight": "3.5rem",
      "weight": 800,
      "letterSpacing": "0em"
    },
    "6xl": {
      "size": "3.75rem",
      "lineHeight": "4.25rem",
      "weight": 800,
      "letterSpacing": "0em"
    },
    "7xl": {
      "size": "4.5rem",
      "lineHeight": "5rem",
      "weight": 900,
      "letterSpacing": "0em"
    },
    "8xl": {
      "size": "6rem",
      "lineHeight": "6.5rem",
      "weight": 900,
      "letterSpacing": "0em"
    },
    "9xl": {
      "size": "8rem",
      "lineHeight": "8.5rem",
      "weight": 900,
      "letterSpacing": "0em"
    }
  },
  "typography": {
    "families": {
      "sans": "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      "serif": "'Times New Roman', Times, serif",
      "mono": "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
      "heading": "{typography.families.sans}",
      "body": "{typography.families.sans}"
    },
    "scale": {
      "xs": {
        "fontSize": "0.75rem",
        "lineHeight": "1.25rem",
        "fontWeight": 400,
        "letterSpacing": "0.02em"
      },
      "sm": {
        "fontSize": "0.875rem",
        "lineHeight": "1.5rem",
        "fontWeight": 400,
        "letterSpacing": "0em"
      },
      "md": {
        "fontSize": "1rem",
        "lineHeight": "1.75rem",
        "fontWeight": 500,
        "letterSpacing": "0em"
      },
      "lg": {
        "fontSize": "1.125rem",
        "lineHeight": "1.875rem",
        "fontWeight": 500,
        "letterSpacing": "0em"
      },
      "xl": {
        "fontSize": "1.25rem",
        "lineHeight": "2rem",
        "fontWeight": 600,
        "letterSpacing": "0em"
      },
      "2xl": {
        "fontSize": "1.5rem",
        "lineHeight": "2.125rem",
        "fontWeight": 600,
        "letterSpacing": "0em"
      },
      "3xl": {
        "fontSize": "1.875rem",
        "lineHeight": "2.5rem",
        "fontWeight": 700,
        "letterSpacing": "0em"
      },
      "4xl": {
        "fontSize": "2.25rem",
        "lineHeight": "2.75rem",
        "fontWeight": 700,
        "letterSpacing": "0em"
      },
      "5xl": {
        "fontSize": "3rem",
        "lineHeight": "3.5rem",
        "fontWeight": 800,
        "letterSpacing": "0em"
      },
      "6xl": {
        "fontSize": "3.75rem",
        "lineHeight": "4.25rem",
        "fontWeight": 800,
        "letterSpacing": "0em"
      },
      "7xl": {
        "fontSize": "4.5rem",
        "lineHeight": "5rem",
        "fontWeight": 900,
        "letterSpacing": "0em"
      },
      "8xl": {
        "fontSize": "6rem",
        "lineHeight": "6.5rem",
        "fontWeight": 900,
        "letterSpacing": "0em"
      },
      "9xl": {
        "fontSize": "8rem",
        "lineHeight": "8.5rem",
        "fontWeight": 900,
        "letterSpacing": "0em"
      }
    },
    "heading": {
      "h1": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.4xl.fontSize}",
        "lineHeight": "{typography.scale.4xl.lineHeight}",
        "fontWeight": 800,
        "letterSpacing": "{typography.scale.4xl.letterSpacing}"
      },
      "h2": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.3xl.fontSize}",
        "lineHeight": "{typography.scale.3xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.3xl.letterSpacing}"
      },
      "h3": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.2xl.fontSize}",
        "lineHeight": "{typography.scale.2xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.2xl.letterSpacing}"
      },
      "h4": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.xl.fontSize}",
        "lineHeight": "{typography.scale.xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.xl.letterSpacing}"
      },
      "h5": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.xl.fontSize}",
        "lineHeight": "{typography.scale.xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.xl.letterSpacing}"
      },
      "h6": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.xl.fontSize}",
        "lineHeight": "{typography.scale.xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.xl.letterSpacing}"
      }
    },
    "body": {
      "fontFamily": "{typography.families.body}",
      "fontSize": "{typography.scale.md.fontSize}",
      "lineHeight": "{typography.scale.md.lineHeight}",
      "fontWeight": 400,
      "letterSpacing": "{typography.scale.md.letterSpacing}"
    },
    "display": {
      "1": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.4xl.fontSize}",
        "lineHeight": "{typography.scale.4xl.lineHeight}",
        "fontWeight": 800,
        "letterSpacing": "{typography.scale.4xl.letterSpacing}"
      },
      "2": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.4xl.fontSize}",
        "lineHeight": "{typography.scale.4xl.lineHeight}",
        "fontWeight": 800,
        "letterSpacing": "{typography.scale.4xl.letterSpacing}"
      },
      "3": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.4xl.fontSize}",
        "lineHeight": "{typography.scale.4xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.4xl.letterSpacing}"
      },
      "4": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.4xl.fontSize}",
        "lineHeight": "{typography.scale.4xl.lineHeight}",
        "fontWeight": 700,
        "letterSpacing": "{typography.scale.4xl.letterSpacing}"
      },
      "5": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.3xl.fontSize}",
        "lineHeight": "{typography.scale.3xl.lineHeight}",
        "fontWeight": 600,
        "letterSpacing": "{typography.scale.3xl.letterSpacing}"
      },
      "6": {
        "fontFamily": "{typography.families.heading}",
        "fontSize": "{typography.scale.2xl.fontSize}",
        "lineHeight": "{typography.scale.2xl.lineHeight}",
        "fontWeight": 600,
        "letterSpacing": "{typography.scale.2xl.letterSpacing}"
      }
    },
    "lead": {
      "fontFamily": "{typography.families.body}",
      "fontSize": "{typography.scale.xl.fontSize}",
      "lineHeight": "{typography.scale.xl.lineHeight}",
      "fontWeight": 400,
      "letterSpacing": "{typography.scale.xl.letterSpacing}"
    },
    "responsive": {
      "md": {
        "heading": {
          "h1": {
            "fontSize": "{typography.scale.6xl.fontSize}",
            "lineHeight": "{typography.scale.6xl.lineHeight}"
          },
          "h2": {
            "fontSize": "{typography.scale.5xl.fontSize}",
            "lineHeight": "{typography.scale.5xl.lineHeight}"
          },
          "h3": {
            "fontSize": "{typography.scale.4xl.fontSize}",
            "lineHeight": "{typography.scale.4xl.lineHeight}"
          },
          "h4": {
            "fontSize": "{typography.scale.3xl.fontSize}",
            "lineHeight": "{typography.scale.3xl.lineHeight}"
          },
          "h5": {
            "fontSize": "{typography.scale.2xl.fontSize}",
            "lineHeight": "{typography.scale.2xl.lineHeight}"
          }
        },
        "display": {
          "1": {
            "fontSize": "{typography.scale.7xl.fontSize}",
            "lineHeight": "{typography.scale.7xl.lineHeight}"
          },
          "2": {
            "fontSize": "{typography.scale.6xl.fontSize}",
            "lineHeight": "{typography.scale.6xl.lineHeight}"
          },
          "3": {
            "fontSize": "{typography.scale.5xl.fontSize}",
            "lineHeight": "{typography.scale.5xl.lineHeight}"
          }
        }
      }
    }
  }
};

// src/css.ts
var DEFAULT_PREFIX = "sp";
var DEFAULT_SELECTOR = ":root";
var LEGACY_COMPONENT_PREFIX_GROUPS = /* @__PURE__ */ new Set(["card", "input"]);
var formatKey = (segment) => segment.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase();
var toVariableName = (prefix, ...parts) => {
  const filtered = parts.filter(Boolean).map(formatKey);
  return `--${prefix}-${filtered.join("-")}`;
};
var isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var kebabCase = (segment) => formatKey(segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2"));
var LAYOUT_SCALES = [
  { path: ["section", "padding"], varParts: ["section", "padding"] },
  { path: ["section", "gap"], varParts: ["section", "gap"] },
  { path: ["stack", "gap"], varParts: ["stack", "gap"] },
  { path: ["container", "paddingInline"], varParts: ["container", "padding-inline"] },
  { path: ["prose", "flow"], varParts: ["prose", "flow"] }
];
var layoutScale = (node, [group, scale]) => {
  const groupNode = isPlainObject(node) ? node[group] : void 0;
  const scaleNode = isPlainObject(groupNode) ? groupNode[scale] : void 0;
  return isPlainObject(scaleNode) ? scaleNode : {};
};
var layoutResponsive = (layout) => {
  const responsive = isPlainObject(layout) ? layout.responsive : void 0;
  return isPlainObject(responsive) ? responsive : {};
};
var ROLE_FIELD_SUFFIXES = {
  fontFamily: "family",
  fontSize: "size",
  lineHeight: "line-height",
  fontWeight: "weight",
  letterSpacing: "letter-spacing"
};
var typographyResponsive = (typography) => {
  const responsive = isPlainObject(typography) ? typography.responsive : void 0;
  if (!isPlainObject(responsive)) return [];
  return Object.entries(responsive).flatMap(
    ([breakpoint, groups]) => Object.entries(groups).flatMap(([group, node]) => {
      const roles = Object.keys(node).some((key) => key in ROLE_FIELD_SUFFIXES) ? [[[group], node]] : Object.entries(node).map(([level, fields]) => [[group, level], fields]);
      return roles.flatMap(
        ([roleParts, fields]) => Object.entries(fields).map(([field, value]) => {
          const suffix = ROLE_FIELD_SUFFIXES[field];
          if (suffix === void 0) {
            throw new Error(`typography.responsive.${breakpoint}.${roleParts.join(".")}.${field} is not a typography role field`);
          }
          return { breakpoint, roleParts: [...roleParts], suffix, value };
        })
      );
    })
  );
};
var ACTION_SYSTEM_FAMILIES = ["brand", "accent", "info"];
var ACTION_EXCLUDED_PALETTE_FAMILIES = /* @__PURE__ */ new Set(["yellow", "integration-icy-blue"]);
var actionFamilies = (tokens2) => {
  const colors = tokens2.colors;
  const palette = isPlainObject(colors.palette) ? colors.palette : {};
  return Object.fromEntries([
    ...ACTION_SYSTEM_FAMILIES.map((name) => [name, colors[name]]),
    ...Object.entries(palette).filter(([name]) => !ACTION_EXCLUDED_PALETTE_FAMILIES.has(name))
  ]);
};
var actionSteps = (tokens2) => Object.keys(tokens2.colors.brand);
var resolveTokenReference = (tokens2, reference) => {
  const path = reference.slice(1, -1).split(".");
  let current = tokens2;
  for (const part of path) {
    if (current && typeof current === "object" && part in current) {
      current = current[part];
    } else {
      return reference;
    }
  }
  return typeof current === "string" || typeof current === "number" ? String(current) : reference;
};
var hexToRgba = (hex, opacity) => {
  const cleanHex = hex.replace("#", "");
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    const rh = cleanHex.charAt(0);
    const gh = cleanHex.charAt(1);
    const bh = cleanHex.charAt(2);
    r = parseInt(rh + rh, 16);
    g = parseInt(gh + gh, 16);
    b = parseInt(bh + bh, 16);
  } else if (cleanHex.length === 6) {
    r = parseInt(cleanHex.substring(0, 2), 16);
    g = parseInt(cleanHex.substring(2, 4), 16);
    b = parseInt(cleanHex.substring(4, 6), 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};
var resolveValue = (tokens2, value) => {
  let str = String(value);
  const regex = /\{([^}]+)\}/g;
  str = str.replace(regex, (match) => resolveTokenReference(tokens2, match));
  const opacityRegex = /(#[0-9a-fA-F]{3,6})\s*\/\s*([0-9.]+)/g;
  str = str.replace(opacityRegex, (match, hex, opacity) => hexToRgba(hex, opacity));
  return str;
};
var resolveSemanticValue = (value, tokens2, path) => {
  if (value === void 0) return void 0;
  if (typeof value === "string" || typeof value === "number") {
    return resolveValue(tokens2, value);
  }
  if (isPlainObject(value)) {
    if ("value" in value) {
      return resolveValue(tokens2, value.value);
    }
    if ("metadata" in value || "description" in value) {
      throw new Error(`Unsupported token value shape at "${path ?? "(unknown path)"}": expected a string, number, or { value } wrapper.`);
    }
    return void 0;
  }
  throw new Error(`Unsupported token value shape at "${path ?? "(unknown path)"}": ${JSON.stringify(value)}`);
};
var getPath = (source, path) => path.reduce((acc, key) => acc && typeof acc === "object" ? acc[key] : void 0, source);
var pickSemantic = (tokens2, ...candidates) => {
  for (const candidate of candidates) {
    const resolved = resolveSemanticValue(candidate, tokens2);
    if (resolved !== void 0) return resolved;
  }
  return void 0;
};
var createCssVariableMap = (tokens2, options = {}) => {
  const prefix = options.prefix ?? DEFAULT_PREFIX;
  const map = {};
  const baseTokens = tokens2;
  const assign = (name, value) => {
    const resolved = resolveSemanticValue(value, tokens2);
    if (resolved !== void 0) {
      map[name] = resolved;
      return;
    }
    if (value === void 0) return;
    map[name] = resolveValue(tokens2, value);
  };
  const assignColorGroup = (parts, value) => {
    if (typeof value === "string" || typeof value === "number") {
      assign(toVariableName(prefix, "color", ...parts), value);
      return;
    }
    Object.entries(value).forEach(([key, nested]) => {
      assignColorGroup([...parts, key], nested);
    });
  };
  Object.entries(baseTokens.colors).forEach(([group, scale]) => {
    assignColorGroup([group], scale);
  });
  actionSteps(tokens2).forEach((step) => {
    assign(toVariableName(prefix, "action", step), baseTokens.colors.brand[step]);
  });
  if (baseTokens.space) {
    Object.entries(baseTokens.space).forEach(([key, value]) => {
      assign(toVariableName(prefix, "space", key), value);
    });
  }
  if (baseTokens.layout) {
    const layout = baseTokens.layout;
    LAYOUT_SCALES.forEach(({ path, varParts }) => {
      Object.entries(layoutScale(layout, path)).forEach(([key, value]) => {
        assign(toVariableName(prefix, "layout", ...varParts, kebabCase(key)), value);
      });
    });
    const hero = layout.hero;
    if (hero) {
      Object.entries(hero).forEach(([edge, steps]) => {
        Object.entries(steps).forEach(([key, value]) => {
          const step = value.match(/^\{layout\.section\.padding\.([^}]+)\}$/)?.[1];
          assign(
            toVariableName(prefix, "layout", "hero", kebabCase(edge), key),
            step ? `var(${toVariableName(prefix, "layout", "section", "padding", step)})` : value
          );
        });
      });
    }
    Object.entries(layoutResponsive(layout)).forEach(([breakpoint, scales]) => {
      LAYOUT_SCALES.forEach(({ path, varParts }) => {
        Object.entries(layoutScale(scales, path)).forEach(([key, value]) => {
          assign(toVariableName(prefix, "layout", "responsive", breakpoint, ...varParts, kebabCase(key)), value);
        });
      });
    });
    const container = layout.container;
    if (container?.maxWidth) {
      assign(toVariableName(prefix, "layout", "container", "max-width"), container.maxWidth);
    }
    if (container?.maxWidthProse) {
      assign(toVariableName(prefix, "layout", "container", "max-width-prose"), container.maxWidthProse);
    }
    if (container?.maxWidthWide) {
      assign(toVariableName(prefix, "layout", "container", "max-width-wide"), container.maxWidthWide);
    }
    const sidebar = layout.sidebar;
    if (sidebar?.width) {
      assign(toVariableName(prefix, "layout", "sidebar", "width"), sidebar.width);
    }
  }
  const control = baseTokens.control;
  if (isPlainObject(control)) {
    const assignControlSizes = (sizes, parts) => {
      Object.entries(sizes).forEach(([size, fields]) => {
        if (size === "compact" || !isPlainObject(fields)) return;
        Object.entries(fields).forEach(([field, value]) => {
          assign(toVariableName(prefix, "control", ...parts, size, kebabCase(field)), value);
        });
      });
    };
    assignControlSizes(control, []);
    if (isPlainObject(control.compact)) assignControlSizes(control.compact, ["compact"]);
  }
  const elevation = baseTokens.elevation;
  if (isPlainObject(elevation)) {
    const elevationVarParts = { shadows: ["shadow"], surface: ["surface"], zIndex: ["z-index"] };
    Object.entries(elevation).forEach(([level, fields]) => {
      Object.entries(fields).forEach(([field, value]) => {
        const [namespace, ...rest] = value.match(/^\{([^}]+)\}$/)?.[1]?.split(".") ?? [];
        const varParts = namespace ? elevationVarParts[namespace] : void 0;
        assign(
          toVariableName(prefix, "elevation", level, kebabCase(field)),
          varParts ? `var(${toVariableName(prefix, ...varParts, ...rest.map(kebabCase))})` : value
        );
      });
    });
  }
  const border = baseTokens.border;
  if (border?.width) {
    Object.entries(border.width).forEach(([key, value]) => {
      assign(toVariableName(prefix, "border", "width", key), value);
    });
  }
  if (border?.style) {
    Object.entries(border.style).forEach(([key, value]) => {
      assign(toVariableName(prefix, "border", "style", key), value);
    });
  }
  Object.entries(baseTokens.radii).forEach(([key, value]) => {
    assign(toVariableName(prefix, "radius", key), value);
  });
  const tracking = baseTokens.tracking;
  if (tracking) {
    Object.entries(tracking).forEach(([key, value]) => {
      assign(toVariableName(prefix, "tracking", key), value);
    });
  }
  const leading = baseTokens.leading;
  if (leading) {
    Object.entries(leading).forEach(([key, value]) => {
      assign(toVariableName(prefix, "leading", key), value);
    });
  }
  const fontWeight = baseTokens.fontWeight;
  if (fontWeight) {
    Object.entries(fontWeight).forEach(([key, value]) => {
      assign(toVariableName(prefix, "font-weight", key), value);
    });
  }
  const fontSize = baseTokens.fontSize;
  if (fontSize) {
    Object.entries(fontSize).forEach(([key, value]) => {
      assign(toVariableName(prefix, "font-size", key), value);
    });
  }
  const textDecoration = baseTokens.textDecoration;
  if (textDecoration) {
    Object.entries(textDecoration).forEach(([group, scale]) => {
      Object.entries(scale).forEach(([key, value]) => {
        assign(toVariableName(prefix, "text-decoration", group, key), value);
      });
    });
  }
  const icons = baseTokens.icons;
  if (icons) {
    Object.entries(icons).forEach(([key, value]) => {
      assign(toVariableName(prefix, "icon", key), value);
    });
  }
  const aspectRatios = baseTokens.aspectRatios;
  if (aspectRatios) {
    Object.entries(aspectRatios).forEach(([key, value]) => {
      assign(toVariableName(prefix, "aspect-ratio", key), value);
    });
  }
  const familyReference = (value) => {
    const key = typeof value === "string" ? value.match(/^\{typography\.families\.([^}]+)\}$/)?.[1] : void 0;
    return key === void 0 ? void 0 : `var(${toVariableName(prefix, "font-family", key)})`;
  };
  Object.entries(baseTokens.typography.families).forEach(([key, value]) => {
    assign(toVariableName(prefix, "font-family", key), familyReference(value) ?? value);
  });
  const typographyScale = baseTokens.typography?.scale ?? {};
  const fontScale = baseTokens.font;
  if (fontScale && Object.keys(fontScale).length > 0) {
    Object.entries(fontScale).forEach(([key, entry]) => {
      assign(toVariableName(prefix, "font", key, "size"), entry.size);
      assign(toVariableName(prefix, "font", key, "line-height"), entry.lineHeight);
      assign(toVariableName(prefix, "font", key, "weight"), entry.weight);
    });
  } else {
    Object.entries(typographyScale).forEach(([key, entry]) => {
      assign(toVariableName(prefix, "font", key, "size"), entry.fontSize);
      assign(toVariableName(prefix, "font", key, "line-height"), entry.lineHeight);
      assign(toVariableName(prefix, "font", key, "weight"), entry.fontWeight);
    });
  }
  Object.entries(typographyScale).forEach(([key, entry]) => {
    const scaleEntry = entry;
    assign(toVariableName(prefix, "font", key, "letter-spacing"), scaleEntry.letterSpacing);
  });
  const assignRole = (rolePrefixParts, entry) => {
    Object.entries(ROLE_FIELD_SUFFIXES).forEach(([field, suffix]) => {
      const value = entry[field];
      assign(toVariableName(prefix, ...rolePrefixParts, suffix), field === "fontFamily" && familyReference(value) || value);
    });
  };
  const heading = baseTokens.typography?.heading;
  if (heading) {
    Object.entries(heading).forEach(([level, entry]) => {
      assignRole(["heading", level], entry);
    });
  }
  const body = baseTokens.typography?.body;
  if (body) {
    assignRole(["body"], body);
  }
  const display = baseTokens.typography?.display;
  if (display) {
    Object.entries(display).forEach(([level, entry]) => {
      assignRole(["display", level], entry);
    });
  }
  const lead = baseTokens.typography?.lead;
  if (lead) {
    assignRole(["lead"], lead);
  }
  typographyResponsive(baseTokens.typography).forEach(({ breakpoint, roleParts, suffix, value }) => {
    assign(toVariableName(prefix, "typography", "responsive", breakpoint, ...roleParts, suffix), value);
  });
  Object.entries(baseTokens.shadows).forEach(([key, value]) => {
    if (typeof value === "string") {
      assign(toVariableName(prefix, "shadow", key), value);
      return;
    }
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      assign(toVariableName(prefix, "shadow", key, nestedKey), nestedValue);
    });
  });
  Object.entries(baseTokens.breakpoints).forEach(([key, value]) => {
    assign(toVariableName(prefix, "breakpoint", key), value);
  });
  Object.entries(baseTokens.zIndex).forEach(([key, value]) => {
    assign(toVariableName(prefix, "z-index", key), value);
  });
  Object.entries(baseTokens.transitions.duration).forEach(([key, value]) => {
    assign(toVariableName(prefix, "duration", key), value);
  });
  Object.entries(baseTokens.transitions.easing).forEach(([key, value]) => {
    assign(toVariableName(prefix, "easing", key), value);
  });
  Object.entries(baseTokens.opacity).forEach(([key, value]) => {
    assign(toVariableName(prefix, "opacity", key), value);
  });
  const decorative = baseTokens.decorative;
  if (isPlainObject(decorative)) {
    const assignDecorative = (node, parts) => {
      if (!isPlainObject(node)) {
        assign(toVariableName(prefix, ...parts.map(kebabCase)), node);
        return;
      }
      Object.entries(node).forEach(([key, nested]) => assignDecorative(nested, [...parts, key]));
    };
    Object.entries(decorative).filter(([group]) => group !== "gradient").forEach(([group, node]) => assignDecorative(node, [group]));
  }
  assign(toVariableName(prefix, "focus-ring-width"), baseTokens.accessibility.focusRing.width);
  assign(toVariableName(prefix, "focus-ring-offset"), baseTokens.accessibility.focusRing.offset);
  assign(toVariableName(prefix, "focus-ring-style"), baseTokens.accessibility.focusRing.style);
  assign(toVariableName(prefix, "min-touch-target"), baseTokens.accessibility.minTouchTarget);
  assign(toVariableName(prefix, "min-text-size"), baseTokens.accessibility.minTextSize);
  assign(toVariableName(prefix, "reduced-motion"), baseTokens.accessibility.reducedMotion);
  assign(toVariableName(prefix, "forced-colors"), baseTokens.accessibility.forcedColors);
  Object.entries(baseTokens.buttons).forEach(([variant, states]) => {
    Object.entries(states).forEach(([state, value]) => {
      assign(toVariableName(prefix, "button", variant, state), value);
    });
  });
  Object.entries(baseTokens.forms).forEach(([state, properties]) => {
    Object.entries(properties).forEach(([prop, value]) => {
      if (value) assign(toVariableName(prefix, "form", state, prop), value);
    });
  });
  if (baseTokens.animations) {
    Object.entries(baseTokens.animations).forEach(
      ([name, animation]) => {
        if (name === "reducedMotion") {
          Object.entries(animation).forEach(([subName, subAnimation]) => {
            assign(toVariableName(prefix, "animation", "reduced-motion", subName, "duration"), subAnimation.duration);
            assign(toVariableName(prefix, "animation", "reduced-motion", subName, "easing"), subAnimation.easing);
            assign(toVariableName(prefix, "animation", "reduced-motion", subName, "keyframes"), subAnimation.keyframes);
          });
        } else {
          const entry = animation;
          assign(toVariableName(prefix, "animation", name, "duration"), entry.duration);
          assign(toVariableName(prefix, "animation", name, "easing"), entry.easing);
          assign(toVariableName(prefix, "animation", name, "keyframes"), entry.keyframes);
        }
      }
    );
  }
  return map;
};
var generateCssVariables = (tokens2, options = {}) => {
  const selector = options.selector ?? DEFAULT_SELECTOR;
  const prefix = options.prefix ?? DEFAULT_PREFIX;
  const declarations = createCssVariableMap(tokens2, { ...options, prefix });
  const defaultMode = tokens2.modes?.default ?? {};
  const darkMode = tokens2.modes?.dark ?? {};
  const highContrastMode = tokens2.modes?.highContrast ?? {};
  const surfaceAliases = tokens2.surface ?? {};
  const textAliases = tokens2.text ?? {};
  const componentAliases = tokens2.component ?? {};
  const linkTokens = tokens2.link ?? {};
  const componentVarParts = (group, kebabGroup, path) => LEGACY_COMPONENT_PREFIX_GROUPS.has(group) ? ["component", kebabGroup, ...path] : [kebabGroup, ...path];
  const baseLines = [];
  const darkLines = [];
  const highContrastLines = [];
  const modeScopedNames = /* @__PURE__ */ new Set();
  const addBase = (name, value) => {
    if (value === void 0) return;
    modeScopedNames.add(name);
    baseLines.push(`  ${name}: ${value};`);
  };
  const addDark = (name, value) => {
    if (value !== void 0) darkLines.push(`  ${name}: ${value};`);
  };
  const addHighContrast = (name, value) => {
    if (value !== void 0) highContrastLines.push(`  ${name}: ${value};`);
  };
  const walkSemanticGroup = (namespace, varPartsFor, aliasSrc) => {
    const defaultNode = defaultMode[namespace];
    const darkNode = darkMode[namespace];
    const highContrastNode = highContrastMode[namespace];
    const paths = /* @__PURE__ */ new Set();
    const collectPaths = (node, path) => {
      if (node === void 0) return;
      const leaf = resolveSemanticValue(node, tokens2, [namespace, ...path].join("."));
      if (leaf !== void 0) {
        paths.add(path.join("."));
        return;
      }
      if (isPlainObject(node)) {
        Object.keys(node).forEach((key) => collectPaths(node[key], [...path, key]));
      }
    };
    collectPaths(defaultNode, []);
    collectPaths(darkNode, []);
    collectPaths(highContrastNode, []);
    collectPaths(aliasSrc, []);
    paths.forEach((joinedPath) => {
      const path = joinedPath.split(".");
      const varName = toVariableName(prefix, ...varPartsFor(path));
      const aliasCandidate = getPath(aliasSrc, path);
      const baseValue = pickSemantic(tokens2, getPath(defaultNode, path), aliasCandidate);
      const darkValue = pickSemantic(tokens2, getPath(darkNode, path), getPath(defaultNode, path), aliasCandidate);
      const highContrastValue = pickSemantic(tokens2, getPath(highContrastNode, path), getPath(defaultNode, path), aliasCandidate);
      addBase(varName, baseValue);
      addDark(varName, darkValue);
      addHighContrast(varName, highContrastValue);
    });
  };
  const kebabPathSegment = (segment) => formatKey(segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2"));
  walkSemanticGroup(
    "surface",
    (path) => ["surface", ...path.map(kebabPathSegment)],
    surfaceAliases
  );
  walkSemanticGroup(
    "text",
    (path) => {
      const [scope, ...rest] = path;
      return ["text", ...kebabPathSegment(scope).split("-"), ...rest.map(kebabPathSegment)];
    },
    textAliases
  );
  walkSemanticGroup(
    "component",
    (path) => {
      const [group, ...rest] = path;
      return componentVarParts(group, kebabPathSegment(group), rest.map(kebabPathSegment));
    },
    componentAliases
  );
  walkSemanticGroup(
    "forms",
    (path) => ["form", ...path],
    void 0
  );
  const darkLink = getPath(darkMode, ["link"]);
  const highContrastLink = getPath(highContrastMode, ["link"]);
  Object.entries(linkTokens).forEach(([key, value]) => {
    const varName = toVariableName(prefix, "link", kebabPathSegment(key));
    addBase(varName, pickSemantic(tokens2, value));
    addDark(varName, pickSemantic(tokens2, getPath(darkLink, [key]), value));
    addHighContrast(varName, pickSemantic(tokens2, getPath(highContrastLink, [key]), value));
  });
  const actionValue = (value) => {
    const match = typeof value === "string" ? value.match(/^\{colors\.brand\.([^}]+)\}(?:\s*\/\s*([0-9.]+))?$/) : null;
    if (!match) return pickSemantic(tokens2, value);
    const ramp = `var(${toVariableName(prefix, "action", match[1])})`;
    return match[2] === void 0 ? ramp : `color-mix(in srgb, ${ramp} ${Math.round(Number(match[2]) * 1e3) / 10}%, transparent)`;
  };
  const darkAction = getPath(darkMode, ["action"]);
  const highContrastAction = getPath(highContrastMode, ["action"]);
  Object.entries(tokens2.action ?? {}).forEach(([key, value]) => {
    const varName = toVariableName(prefix, "action", kebabPathSegment(key));
    addBase(varName, actionValue(value));
    addDark(varName, actionValue(getPath(darkAction, [key]) ?? value));
    addHighContrast(varName, actionValue(getPath(highContrastAction, [key]) ?? value));
  });
  const gradientValue = (value) => {
    const raw = isPlainObject(value) && "value" in value ? value.value : value;
    if (typeof raw !== "string") return pickSemantic(tokens2, value);
    return resolveValue(
      tokens2,
      raw.replace(/\{colors\.brand\.([^}]+)\}/g, (_, step) => `var(${toVariableName(prefix, "action", step)})`)
    );
  };
  const decorativeGradients = getPath(tokens2, ["decorative", "gradient"]);
  const darkGradients = getPath(darkMode, ["decorative", "gradient"]);
  const highContrastGradients = getPath(highContrastMode, ["decorative", "gradient"]);
  Object.entries(isPlainObject(decorativeGradients) ? decorativeGradients : {}).forEach(([key, value]) => {
    const varName = toVariableName(prefix, "gradient", kebabPathSegment(key));
    addBase(varName, gradientValue(value));
    addDark(varName, gradientValue(getPath(darkGradients, [key]) ?? value));
    addHighContrast(varName, gradientValue(getPath(highContrastGradients, [key]) ?? value));
  });
  const addButtonOverrides = (mode, add) => {
    const buttons = getPath(mode, ["buttons"]);
    if (!isPlainObject(buttons)) return;
    Object.entries(buttons).forEach(([variant, states]) => {
      Object.entries(states).forEach(([state, value]) => {
        add(toVariableName(prefix, "button", variant, state), pickSemantic(tokens2, value));
      });
    });
  };
  addButtonOverrides(darkMode, addDark);
  addButtonOverrides(highContrastMode, addHighContrast);
  const mapLines = Object.entries(declarations).filter(([name]) => !modeScopedNames.has(name)).map(([name, value]) => `  ${name}: ${value};`);
  const rootBlock = `${selector} {
${[...baseLines, ...mapLines].join("\n")}
}`;
  const toEntries = (lines) => new Map(
    lines.map((line) => {
      const separator = line.indexOf(":");
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim().replace(/;$/, "")];
    })
  );
  const baseEntries = toEntries(baseLines);
  const darkEntries = toEntries(darkLines);
  const highContrastEntries = toEntries(highContrastLines);
  const rootValues = new Map([...Object.entries(declarations), ...baseEntries]);
  const modeVarying = [.../* @__PURE__ */ new Set([...baseEntries.keys(), ...darkEntries.keys(), ...highContrastEntries.keys()])];
  const modeVaryingSet = new Set(modeVarying);
  const dependentLines = [...rootValues].filter(
    ([name, value]) => !modeVaryingSet.has(name) && Array.from(value.matchAll(/var\((--[a-z0-9-]+)/g)).some((match) => modeVaryingSet.has(match[1]))
  ).map(([name, value]) => `${name}: ${value};`);
  const modeLines = (entries) => [
    ...modeVarying.flatMap((name) => {
      const value = entries.get(name) ?? rootValues.get(name);
      return value === void 0 ? [] : [`${name}: ${value};`];
    }),
    ...dependentLines
  ];
  const themeSelectors = (theme) => [
    `${selector}[data-spectre-theme="${theme}"]`,
    `${selector} [data-spectre-theme="${theme}"]`
  ];
  const modeBlock = (selectors, lines, indent = "") => `${indent}${selectors.join(`,
${indent}`)} {
${lines.map((line) => `${indent}  ${line}`).join("\n")}
${indent}}`;
  const darkBlock = modeBlock(themeSelectors("dark"), modeLines(darkEntries));
  const highContrastBlock = modeBlock(themeSelectors("high-contrast"), modeLines(highContrastEntries));
  const lightBlock = modeBlock([...themeSelectors("light"), ...themeSelectors("system")], modeLines(baseEntries));
  const systemDarkBlock = `@media (prefers-color-scheme: dark) {
${modeBlock(themeSelectors("system"), modeLines(darkEntries), "  ")}
}`;
  const steps = actionSteps(tokens2);
  const actionBlocks = Object.entries(actionFamilies(tokens2)).map(([name, scale]) => {
    const lines = steps.map((step) => {
      if (scale[step] === void 0) throw new Error(`Action family "${name}" has no ${step} step`);
      return `  ${toVariableName(prefix, "action", step)}: ${resolveValue(tokens2, scale[step])};`;
    });
    return `${selector}[data-spectre-action="${name}"] {
${lines.join("\n")}
}`;
  });
  const control = tokens2.control;
  const compact = isPlainObject(control) && isPlainObject(control.compact) ? control.compact : {};
  const densityLines = Object.entries(compact).flatMap(
    ([size, fields]) => Object.keys(fields).map((field) => {
      const name = toVariableName(prefix, "control", size, kebabCase(field));
      return `  ${name}: var(${toVariableName(prefix, "control", "compact", size, kebabCase(field))});`;
    })
  );
  const densityBlocks = densityLines.length > 0 ? [`[data-spectre-density="compact"] {
${densityLines.join("\n")}
}`] : [];
  const breakpoints = tokens2.breakpoints;
  const responsiveLines = /* @__PURE__ */ new Map();
  const addResponsive = (namespace, breakpoint, name, source) => {
    if (breakpoints[breakpoint] === void 0) {
      throw new Error(`${namespace}.responsive.${breakpoint} does not name a breakpoints entry`);
    }
    responsiveLines.set(breakpoint, [...responsiveLines.get(breakpoint) ?? [], `    ${name}: var(${source});`]);
  };
  Object.entries(layoutResponsive(tokens2.layout)).forEach(([breakpoint, scales]) => {
    LAYOUT_SCALES.forEach(({ path, varParts }) => {
      Object.keys(layoutScale(scales, path)).forEach((key) => {
        addResponsive(
          "layout",
          breakpoint,
          toVariableName(prefix, "layout", ...varParts, kebabCase(key)),
          toVariableName(prefix, "layout", "responsive", breakpoint, ...varParts, kebabCase(key))
        );
      });
    });
  });
  typographyResponsive(tokens2.typography).forEach(({ breakpoint, roleParts, suffix }) => {
    addResponsive(
      "typography",
      breakpoint,
      toVariableName(prefix, ...roleParts, suffix),
      toVariableName(prefix, "typography", "responsive", breakpoint, ...roleParts, suffix)
    );
  });
  const responsiveBlocks = Object.keys(breakpoints).filter((breakpoint) => responsiveLines.has(breakpoint)).map(
    (breakpoint) => `@media (min-width: ${resolveValue(tokens2, breakpoints[breakpoint])}) {
  ${selector} {
${responsiveLines.get(breakpoint).join("\n")}
  }
}`
  );
  return [
    rootBlock,
    darkBlock,
    highContrastBlock,
    lightBlock,
    systemDarkBlock,
    ...actionBlocks,
    ...densityBlocks,
    ...responsiveBlocks
  ].join("\n") + "\n";
};

// src/index.ts
var tokens = coreTokens;
var index_default = tokens;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  generateCssVariables,
  tokens
});
