/**
 * Preview side: a global decorator that sends the files of the rendered story to the
 * manager, from `parameters.code` or else `parameters.docs.source.code` as HTML.
 */
import type { DecoratorFunction, Renderer } from 'storybook/internal/types';
import { addons } from 'storybook/preview-api';

import { type CodeFiles, type CodeParameter, type CodePayload, EVENTS, PARAM_KEY } from './constants';

/** The last files sent per story, replayed when the panel asks after a late mount. */
const sent = new Map<string, CodeFiles>();

const channel = addons.getChannel();

channel.on(EVENTS.REQUEST, ({ storyId }: { storyId: string }) => {
  const payload: CodePayload = { storyId, code: sent.get(storyId) ?? null };
  channel.emit(EVENTS.CODE, payload);
});

const filesOf = (parameters: Record<string, any>, args: Record<string, unknown>): CodeFiles | null => {
  const sample: CodeParameter | undefined = parameters[PARAM_KEY] ?? parameters['docs']?.sampleCode;
  if (typeof sample === 'function') return sample(args);
  if (sample) return sample;
  const html = parameters['docs']?.source?.code;
  return typeof html === 'string' && html.trim() ? { html } : null;
};

/** Sends the files of the story on every render, so the panel follows the controls. */
export const withCode: DecoratorFunction<Renderer> = (storyFn, context) => {
  const code = filesOf(context.parameters, context.args as Record<string, unknown>);
  if (code) sent.set(context.id, code);
  else sent.delete(context.id);
  const payload: CodePayload = { storyId: context.id, code };
  channel.emit(EVENTS.CODE, payload);
  return storyFn();
};

export const decorators = [withCode];
