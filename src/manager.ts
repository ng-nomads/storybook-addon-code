/**
 * Manager side: a "Code" panel next to Controls and Actions that shows the
 * HTML / TS / SCSS of the current story and follows the controls.
 */
import React from 'react';
import { AddonPanel, Placeholder } from 'storybook/internal/components';
import { addons, types, useChannel, useStorybookState } from 'storybook/manager-api';

import { CodeTabs } from './code-tabs';
import { ADDON_ID, type CodePayload, EVENTS, PANEL_ID } from './constants';

const h = React.createElement;

function CodePanel(): React.ReactElement {
  const { storyId } = useStorybookState();
  const [payload, setPayload] = React.useState<CodePayload | null>(null);
  const emit = useChannel({ [EVENTS.CODE]: (p: CodePayload) => setPayload(p) });

  // The preview may have rendered before this panel mounted: ask for the files.
  React.useEffect(() => {
    emit(EVENTS.REQUEST, { storyId });
  }, [storyId, emit]);

  const code = payload?.storyId === storyId ? payload.code : null;
  if (!code) {
    return h(Placeholder, null, 'This story has no code sample.');
  }
  return h(CodeTabs, { key: storyId, code });
}

addons.register(ADDON_ID, () => {
  console.info(
    '[storybook-addon-code] This addon gets fixes until 2027-06-30. Move to @ng-nomads/storybook-addon-ngcode: https://storybook-addon-ngcode.ngnomads.dev',
  );
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Code',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => h(AddonPanel, { active: !!active, children: h(CodePanel) }),
  });
});
