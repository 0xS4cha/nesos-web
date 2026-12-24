import all from "../widgets.json";
import type { Widget } from "./widgets";

/** Every widget with its samples. Only for the widget pages: it is long. */
export const widgets = all as unknown as Widget[];
export const widgetOf = (id: string) => widgets.find((widget) => widget.id === id);
export const codeOf = (id: string) => `https://github.com/0xS4cha/nesos-widgets/blob/main/widgets/${id}/${id}.sh`;
