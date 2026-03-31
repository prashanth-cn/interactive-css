export interface CSSProperty {
  id: string;
  name: string;
  category: string;
  description: string;
  values: string[];
  defaultValue: string;
}

export const CSS_PROPERTIES: CSSProperty[] = [
  // Layout
  {
    id: "display",
    name: "display",
    category: "Layout",
    description: "Specifies how an element is displayed.",
    values: ["block", "inline", "inline-block", "flex", "grid", "none", "contents", "list-item"],
    defaultValue: "block",
  },
  {
    id: "position",
    name: "position",
    category: "Layout",
    description: "Specifies the type of positioning method used for an element.",
    values: ["static", "relative", "fixed", "absolute", "sticky"],
    defaultValue: "static",
  },
  {
    id: "overflow",
    name: "overflow",
    category: "Layout",
    description: "Specifies what happens if content overflows an element's box.",
    values: ["visible", "hidden", "scroll", "auto"],
    defaultValue: "visible",
  },
  {
    id: "visibility",
    name: "visibility",
    category: "Layout",
    description: "Specifies whether or not an element is visible.",
    values: ["visible", "hidden", "collapse"],
    defaultValue: "visible",
  },
  {
    id: "z-index",
    name: "z-index",
    category: "Layout",
    description: "Sets the stack order of a positioned element.",
    values: ["auto", "0", "1", "10", "100", "-1"],
    defaultValue: "auto",
  },

  // Flexbox
  {
    id: "flex-direction",
    name: "flex-direction",
    category: "Flexbox",
    description: "Specifies the direction of the flexible items.",
    values: ["row", "row-reverse", "column", "column-reverse"],
    defaultValue: "row",
  },
  {
    id: "flex-wrap",
    name: "flex-wrap",
    category: "Flexbox",
    description: "Specifies whether the flexible items should wrap or not.",
    values: ["nowrap", "wrap", "wrap-reverse"],
    defaultValue: "nowrap",
  },
  {
    id: "justify-content",
    name: "justify-content",
    category: "Flexbox",
    description: "Aligns the flexible container's items on the main axis.",
    values: ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"],
    defaultValue: "flex-start",
  },
  {
    id: "align-items",
    name: "align-items",
    category: "Flexbox",
    description: "Specifies the default alignment for items inside the flexible container.",
    values: ["stretch", "center", "flex-start", "flex-end", "baseline"],
    defaultValue: "stretch",
  },
  {
    id: "align-content",
    name: "align-content",
    category: "Flexbox",
    description: "Modifies the behavior of the flex-wrap property. It aligns the flex lines.",
    values: ["stretch", "center", "flex-start", "flex-end", "space-between", "space-around"],
    defaultValue: "stretch",
  },

  // Grid
  {
    id: "grid-auto-flow",
    name: "grid-auto-flow",
    category: "Grid",
    description: "Controls how the auto-placement algorithm works.",
    values: ["row", "column", "dense", "row dense", "column dense"],
    defaultValue: "row",
  },
  {
    id: "justify-items",
    name: "justify-items",
    category: "Grid",
    description: "Aligns grid items along the inline (row) axis.",
    values: ["stretch", "start", "end", "center"],
    defaultValue: "stretch",
  },
  {
    id: "align-self",
    name: "align-self",
    category: "Grid/Flex",
    description: "Allows the default alignment specified by align-items to be overridden for individual items.",
    values: ["auto", "stretch", "center", "flex-start", "flex-end", "baseline"],
    defaultValue: "auto",
  },

  // Spacing
  {
    id: "margin",
    name: "margin",
    category: "Spacing",
    description: "Sets the margin area on all four sides of an element.",
    values: ["0px", "10px", "20px", "40px", "auto"],
    defaultValue: "0px",
  },
  {
    id: "padding",
    name: "padding",
    category: "Spacing",
    description: "Sets the padding area on all four sides of an element.",
    values: ["0px", "10px", "20px", "40px"],
    defaultValue: "10px",
  },
  {
    id: "gap",
    name: "gap",
    category: "Spacing",
    description: "Sets the gaps (gutters) between rows and columns.",
    values: ["0px", "8px", "16px", "24px", "32px"],
    defaultValue: "8px",
  },

  // Sizing
  {
    id: "width",
    name: "width",
    category: "Sizing",
    description: "Sets the width of an element.",
    values: ["auto", "50%", "100%", "200px", "max-content", "min-content", "fit-content"],
    defaultValue: "auto",
  },
  {
    id: "height",
    name: "height",
    category: "Sizing",
    description: "Sets the height of an element.",
    values: ["auto", "50px", "100px", "200px", "max-content"],
    defaultValue: "auto",
  },
  {
    id: "aspect-ratio",
    name: "aspect-ratio",
    category: "Sizing",
    description: "Sets a preferred aspect ratio for the box.",
    values: ["auto", "1 / 1", "16 / 9", "4 / 3", "21 / 9"],
    defaultValue: "auto",
  },

  // Typography
  {
    id: "text-align",
    name: "text-align",
    category: "Typography",
    description: "Specifies the horizontal alignment of text in an element.",
    values: ["left", "right", "center", "justify"],
    defaultValue: "left",
  },
  {
    id: "text-decoration",
    name: "text-decoration",
    category: "Typography",
    description: "Specifies the decoration added to text.",
    values: ["none", "underline", "overline", "line-through"],
    defaultValue: "none",
  },
  {
    id: "text-transform",
    name: "text-transform",
    category: "Typography",
    description: "Controls the capitalization of text.",
    values: ["none", "capitalize", "uppercase", "lowercase"],
    defaultValue: "none",
  },
  {
    id: "font-weight",
    name: "font-weight",
    category: "Typography",
    description: "Sets how thick or thin characters in text should be displayed.",
    values: ["normal", "bold", "lighter", "bolder", "100", "400", "700", "900"],
    defaultValue: "normal",
  },
  {
    id: "font-style",
    name: "font-style",
    category: "Typography",
    description: "Specifies the font style for a text.",
    values: ["normal", "italic", "oblique"],
    defaultValue: "normal",
  },
  {
    id: "white-space",
    name: "white-space",
    category: "Typography",
    description: "Specifies how white-space inside an element is handled.",
    values: ["normal", "nowrap", "pre", "pre-wrap", "pre-line"],
    defaultValue: "normal",
  },

  // Backgrounds
  {
    id: "background-color",
    name: "background-color",
    category: "Backgrounds",
    description: "Sets the background color of an element.",
    values: ["transparent", "red", "blue", "green", "yellow", "#3b82f6", "hsl(217, 91%, 60%)"],
    defaultValue: "transparent",
  },
  {
    id: "background-size",
    name: "background-size",
    category: "Backgrounds",
    description: "Specifies the size of the background images.",
    values: ["auto", "cover", "contain", "50%", "100px 100px"],
    defaultValue: "auto",
  },
  {
    id: "background-repeat",
    name: "background-repeat",
    category: "Backgrounds",
    description: "Sets if/how a background image will be repeated.",
    values: ["repeat", "repeat-x", "repeat-y", "no-repeat", "space", "round"],
    defaultValue: "repeat",
  },

  // Borders
  {
    id: "border-style",
    name: "border-style",
    category: "Borders",
    description: "Sets the style of an element's four borders.",
    values: ["none", "hidden", "dotted", "dashed", "solid", "double", "groove", "ridge", "inset", "outset"],
    defaultValue: "solid",
  },
  {
    id: "border-width",
    name: "border-width",
    category: "Borders",
    description: "Sets the width of an element's four borders.",
    values: ["thin", "medium", "thick", "1px", "4px", "8px"],
    defaultValue: "medium",
  },
  {
    id: "border-radius",
    name: "border-radius",
    category: "Borders",
    description: "Defines the radius of the element's corners.",
    values: ["0px", "4px", "8px", "16px", "9999px", "50%"],
    defaultValue: "0px",
  },

  // Effects
  {
    id: "opacity",
    name: "opacity",
    category: "Effects",
    description: "Sets the opacity level for an element.",
    values: ["1", "0.8", "0.5", "0.2", "0"],
    defaultValue: "1",
  },
  {
    id: "box-shadow",
    name: "box-shadow",
    category: "Effects",
    description: "Attaches one or more shadows to an element.",
    values: ["none", "0 1px 3px rgba(0,0,0,0.12)", "0 4px 6px rgba(0,0,0,0.1)", "0 10px 15px rgba(0,0,0,0.1)", "inset 0 2px 4px rgba(0,0,0,0.06)"],
    defaultValue: "none",
  },
  {
    id: "cursor",
    name: "cursor",
    category: "Effects",
    description: "Specifies the mouse cursor to be displayed when pointing over an element.",
    values: ["auto", "pointer", "move", "text", "wait", "help", "not-allowed", "crosshair"],
    defaultValue: "auto",
  },

  // Transitions
  {
    id: "transition-timing-function",
    name: "transition-timing-function",
    category: "Transitions",
    description: "Specifies the speed curve of the transition effect.",
    values: ["ease", "linear", "ease-in", "ease-out", "ease-in-out", "cubic-bezier(0.1, 0.7, 1.0, 0.1)"],
    defaultValue: "ease",
  },

  // Transforms
  {
    id: "transform",
    name: "transform",
    category: "Transforms",
    description: "Applies a 2D or 3D transformation to an element.",
    values: ["none", "rotate(45deg)", "scale(1.5)", "skew(20deg)", "translate(20px, 20px)", "rotateY(180deg)"],
    defaultValue: "none",
  },

  // Content
  {
    id: "object-fit",
    name: "object-fit",
    category: "Content",
    description: "Specifies how the content of a replaced element should be fitted to its box.",
    values: ["fill", "contain", "cover", "none", "scale-down"],
    defaultValue: "fill",
  }
];
