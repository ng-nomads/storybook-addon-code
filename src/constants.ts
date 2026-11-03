/**
 * Shared ids and types. The preview side emits the files of the current story over the
 * channel, the manager panel shows them, and a docs page can reuse the same tabs.
 */

export const ADDON_ID = 'ng-nomads/code';
export const PANEL_ID = `${ADDON_ID}/panel`;
export const PARAM_KEY = 'code';

export const EVENTS = {
  /** Preview → manager: the files of one story, sent on each render and on request. */
  CODE: `${ADDON_ID}/code`,
  /** Manager → preview: asks for the files of one story, e.g. after the panel mounts. */
  REQUEST: `${ADDON_ID}/request`,
} as const;

/** The files shown for one story. Any subset; tabs appear only for the files present. */
export interface CodeFiles {
  html?: string;
  ts?: string;
  scss?: string;
}

export type CodeFile = keyof CodeFiles;

/** `parameters.code`: the files, or a function of the story args for live samples. */
export type CodeParameter = CodeFiles | ((args: Record<string, unknown>) => CodeFiles);

export interface CodePayload {
  storyId: string;
  code: CodeFiles | null;
}

/** The tabs in display order, with the highlighter grammar of each (css stands in for scss). */
export const CODE_TABS: {
  file: CodeFile;
  label: string;
  language: 'html' | 'typescript' | 'css';
}[] = [
  { file: 'html', label: 'HTML', language: 'html' },
  { file: 'ts', label: 'TS', language: 'typescript' },
  { file: 'scss', label: 'SCSS', language: 'css' },
];
