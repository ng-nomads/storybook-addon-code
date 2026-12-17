/**
 * The HTML / TS / SCSS tabs, each with its own copy icon, over Storybook's
 * highlighter. Used by the addon panel (manager) and by the Docs page under
 * each sample. Styled with the Storybook theme, so it reads correctly in both.
 */
import React from 'react';
import { CheckIcon, CopyIcon } from '@storybook/icons';
import { createCopyToClipboardFunction, SyntaxHighlighter } from 'storybook/internal/components';
import { styled } from 'storybook/theming/emotion';

import { CODE_TABS, type CodeFile, type CodeFiles } from './constants';

const h = React.createElement;

const Bar = styled.div(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  padding: '0 8px',
  borderBottom: `1px solid ${theme.appBorderColor}`,
  background: theme.background.app,
}));

const TabGroup = styled.div({
  display: 'flex',
  alignItems: 'center',
});

const Tab = styled.button<{ active: boolean }>(({ theme, active }) => ({
  font: 'inherit',
  fontSize: theme.typography.size.s2,
  fontWeight: active ? theme.typography.weight.bold : theme.typography.weight.regular,
  lineHeight: '20px',
  color: active ? theme.color.secondary : theme.color.defaultText,
  background: 'transparent',
  border: 0,
  borderBottom: `3px solid ${active ? theme.color.secondary : 'transparent'}`,
  padding: '10px 4px 7px 10px',
  cursor: 'pointer',
}));

const CopyButton = styled.button<{ done: boolean }>(({ theme, done }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: 4,
  marginRight: 6,
  border: 0,
  borderRadius: 4,
  background: 'transparent',
  color: done ? theme.color.positive : theme.color.mediumdark,
  cursor: 'pointer',
  '&:hover': { color: theme.color.secondary, background: theme.background.hoverable },
}));

const Code = styled.div(({ theme }) => ({
  background: theme.background.content,
  '& pre': { margin: 0 },
}));

export interface CodeTabsProps {
  code: CodeFiles;
  /** When true the code starts hidden; a tab opens it and the open tab closes it again. */
  collapsible?: boolean;
}

/** The tabs of the files present in `code`, the open one highlighted below. */
export function CodeTabs(props: CodeTabsProps): React.ReactElement {
  const tabs = CODE_TABS.filter((tab) => props.code[tab.file]);
  const [open, setOpen] = React.useState<CodeFile | null>(
    props.collapsible ? null : (tabs[0]?.file ?? null),
  );
  const [copied, setCopied] = React.useState<CodeFile | null>(null);
  const active = tabs.find((tab) => tab.file === open);

  const select = (file: CodeFile): void => {
    setOpen(props.collapsible && file === open ? null : file);
  };

  const copy = (file: CodeFile): void => {
    void createCopyToClipboardFunction()(props.code[file] ?? '').then(() => {
      setCopied(file);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  return h(
    'div',
    null,
    h(
      Bar,
      null,
      ...tabs.map((tab) =>
        h(
          TabGroup,
          { key: tab.file },
          h(
            Tab,
            {
              type: 'button',
              active: tab.file === open,
              'aria-pressed': tab.file === open,
              onClick: () => select(tab.file),
            },
            tab.label,
          ),
          h(
            CopyButton,
            {
              type: 'button',
              done: copied === tab.file,
              'aria-label': `Copy ${tab.label}`,
              title: copied === tab.file ? 'Copied' : `Copy ${tab.label}`,
              onClick: () => copy(tab.file),
            },
            h(copied === tab.file ? CheckIcon : CopyIcon, { size: 14 }),
          ),
        ),
      ),
    ),
    active &&
      h(
        Code,
        null,
        h(
          SyntaxHighlighter,
          {
            language: active.language,
            format: false,
            copyable: false,
            padded: true,
          },
          props.code[active.file] ?? '',
        ),
      ),
  );
}
