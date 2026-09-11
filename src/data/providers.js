export const providerBrands = [
  { id: "hubspot", label: "HubSpot", icon: "hubspot" },
  { id: "openai", label: "OpenAI", icon: "openai" },
  { id: "meta", label: "Meta", icon: "meta" },
  { id: "gemini", label: "Gemini", icon: "gemini" },
];

export const providerNodes = [
  { id: "n-hubspot", icon: "hubspot", label: "HubSpot", x: 37.5, y: 18, labelPos: "top" },
  { id: "n-openai", icon: "openai", label: "OpenAI", x: 46.2, y: 14.5, labelPos: "top" },
  { id: "n-meta", icon: "meta", label: "Meta", x: 53.8, y: 14.5, labelPos: "top" },
  { id: "n-gemini", icon: "gemini", label: "Gemini", x: 62.5, y: 18, labelPos: "top" },
  { id: "w-hubspot", icon: "hubspot", label: "HubSpot", x: 21, y: 29, labelPos: "top" },
  { id: "w-openai", icon: "openai", label: "OpenAI", x: 7.5, y: 39, labelPos: "left" },
  { id: "w-meta", icon: "meta", label: "Meta", x: 7.5, y: 61, labelPos: "left" },
  { id: "w-gemini", icon: "gemini", label: "Gemini", x: 21, y: 71, labelPos: "bottom" },
  { id: "e-hubspot", icon: "hubspot", label: "HubSpot", x: 79, y: 29, labelPos: "top" },
  { id: "e-openai", icon: "openai", label: "OpenAI", x: 92.5, y: 39, labelPos: "right" },
  { id: "e-meta", icon: "meta", label: "Meta", x: 92.5, y: 61, labelPos: "right" },
  { id: "e-gemini", icon: "gemini", label: "Gemini", x: 79, y: 71, labelPos: "bottom" },
  { id: "s-hubspot", icon: "hubspot", label: "HubSpot", x: 37.5, y: 82, labelPos: "bottom" },
  { id: "s-openai", icon: "openai", label: "OpenAI", x: 46.2, y: 85.5, labelPos: "bottom" },
  { id: "s-meta", icon: "meta", label: "Meta", x: 53.8, y: 85.5, labelPos: "bottom" },
  { id: "s-gemini", icon: "gemini", label: "Gemini", x: 62.5, y: 82, labelPos: "bottom" },
];

export const providerJunctions = [
  { id: "jn", x: 50, y: 28 },
  { id: "js", x: 50, y: 72 },
  { id: "jw", x: 28, y: 50 },
  { id: "je", x: 72, y: 50 },
];

export const providerLinks = [
  ["hub", "jn"],
  ["hub", "js"],
  ["hub", "jw"],
  ["hub", "je"],
  ["jn", "n-hubspot"],
  ["jn", "n-openai"],
  ["jn", "n-meta"],
  ["jn", "n-gemini"],
  ["js", "s-hubspot"],
  ["js", "s-openai"],
  ["js", "s-meta"],
  ["js", "s-gemini"],
  ["jw", "w-hubspot"],
  ["jw", "w-openai"],
  ["jw", "w-meta"],
  ["jw", "w-gemini"],
  ["je", "e-hubspot"],
  ["je", "e-openai"],
  ["je", "e-meta"],
  ["je", "e-gemini"],
];
