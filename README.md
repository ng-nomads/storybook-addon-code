# @ng-nomads/storybook-addon-code

A Storybook addon that shows the HTML, TS and SCSS of each story in a "Code" panel, with a copy button, for developers who document Angular (or other) component libraries.

Site: [storybook-addon-code.ngnomads.dev](https://storybook-addon-code.ngnomads.dev)

> **Moving to [@ng-nomads/storybook-addon-ngcode](https://storybook-addon-ngcode.ngnomads.dev).** It does everything this addon does, and for Angular stories it also makes the template and the host component from the component and its args. This addon gets bug fixes until 2027-06-30, and then it is deprecated. To move, replace the package name in `package.json` and `.storybook/main.ts`. See [Moving from storybook-addon-code](https://github.com/ng-nomads/storybook-addon-ngcode#moving-from-storybook-addon-code).

## Quick start

1. Install: `npm install --save-dev @ng-nomads/storybook-addon-code`
2. Register it in `.storybook/main.ts`:

   ```ts
   const config: StorybookConfig = {
     addons: ['@ng-nomads/storybook-addon-code'],
   };
   ```

3. Add the files to a story:

   ```ts
   export const Default: Story = {
     parameters: { code: { html: '<my-button label="Save" />' } },
   };
   ```

Open the story. A "Code" panel appears next to Controls, with one tab for each file and a copy button on each tab. The panel follows the controls, so a Playground story always shows the code that matches the screen.

Works with Storybook 11 and any framework. For Storybook 9 or 10, use version 0.1. Made for Angular libraries, where a sample is a template, a component class and a stylesheet.

## Contents

- [Turn off the built-in code panel](#turn-off-the-built-in-code-panel)
- [Story parameters](#story-parameters)
- [Tabs on a docs page](#tabs-on-a-docs-page)
- [API](#api)
- [Contributing](#contributing)

## Turn off the built-in code panel

The "Code" panel of this addon replaces the code panel of Storybook. Turn the Storybook panel off in `.storybook/preview.ts`:

```ts
export default {
  parameters: {
    docs: { codePanel: false },
  },
};
```

## Story parameters

Set `parameters.code` on a story or a component. Any subset of the three files is fine; a tab appears only for the files present.

```ts
export const Default: Story = {
  parameters: {
    code: {
      html: '<my-button label="Save" (clicked)="onSave()" />',
      ts: `import { Component } from '@angular/core';
import { MyButton } from 'my-lib';

@Component({
  selector: 'app-save',
  imports: [MyButton],
  templateUrl: './save.component.html',
})
export class SaveComponent {
  onSave(): void {}
}`,
      scss: ':host { display: block; }',
    },
  },
};
```

For a Playground whose code depends on the controls, pass a function of the args. It is called on every render:

```ts
export const Playground: Story = {
  parameters: {
    code: (args) => ({
      html: `<my-button label="${args.label}" [disabled]="${args.disabled}" />`,
    }),
  },
};
```

Without `parameters.code`, the panel uses `parameters.docs.sampleCode` (same shape as `parameters.code`). If that is also missing, it uses `parameters.docs.source.code` and shows it as HTML, so stories that already set a source snippet keep working. A story with none of these shows "This story has no code sample."

## Tabs on a docs page

The tabs are exported for custom docs pages built with React, for example under each embedded sample:

```ts
import React from 'react';
import { CodeTabs, type CodeFiles } from '@ng-nomads/storybook-addon-code';

const files: CodeFiles = { html: '<my-button label="Save" />' };

React.createElement(CodeTabs, { code: files, collapsible: true });
```

With `collapsible: true` the code starts hidden; a tab opens it and the open tab closes it again.

## API

`parameters.code` and `parameters.docs.sampleCode` take a `CodeFiles` object or a function `(args) => CodeFiles`.

| Name | Type | Meaning |
| --- | --- | --- |
| `CodeFiles.html` | `string` (optional) | Template. Shown on the HTML tab. |
| `CodeFiles.ts` | `string` (optional) | Component class. Shown on the TS tab. |
| `CodeFiles.scss` | `string` (optional) | Stylesheet. Shown on the SCSS tab. |
| `CodeTabs` props `code` | `CodeFiles` | The files to show. A tab shows only for a file that is set. |
| `CodeTabs` props `collapsible` | `boolean`, default `false` | Start with the code hidden. A tab opens it, and the open tab closes it. |

Exports of `@ng-nomads/storybook-addon-code`:

| Export | Kind | Role |
| --- | --- | --- |
| `CodeTabs`, `CodeTabsProps` | React component, type | The tabs with a copy button each. |
| `CodeFiles`, `CodeFile`, `CodeParameter` | types | The contract of `parameters.code`. |
| `ADDON_ID`, `PANEL_ID`, `PARAM_KEY`, `CODE_TABS` | constants | Ids, the parameter key (`'code'`) and the tab list. |

Export of `@ng-nomads/storybook-addon-code/preview`: `withCode`, the decorator. Storybook registers it for you.

## Contributing

Source and issues: [github.com/ng-nomads/storybook-addon-code](https://github.com/ng-nomads/storybook-addon-code). Build with `npm run build`. Type check with `npm run check`.

## Requirements

- Node 20 or later.
- Storybook 11 and React 18 or 19 (the peer dependencies).

## License

MIT
