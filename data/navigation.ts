export const navigationItems = ["Home", "About", "Tech Stack", "Projects", "Education", "GitHub", "Contact"] as const;
export type NavigationItem = (typeof navigationItems)[number];
export const toSectionId = (label: string) => label.toLowerCase().replace(" ", "-");
