import { StoryContext, StoryObj } from '@storybook/react-vite';
/** The type of a story's play function. */
type PlayFunction = NonNullable<StoryObj["play"]>;
/** If the server does not answer within this time, it is "too slow". */
export declare const SERVER_TIMEOUT_MS = 15000;
/**
 * Runs before the story's test. If the server does not answer, or is too
 * slow, the test is skipped and the reason is written to the log.
 */
export declare function serverCheckBeforeEach({ args }: StoryContext): Promise<void>;
/**
 * Wraps a play function. If the play function fails, the server is checked
 * again:
 * - server has a problem now (down, error, or slower than SLOW_ANSWER_MS):
 *   the test fails with a message that says it is the server, and the
 *   original error below it.
 * - server is fine: the widget has a real problem, so the original error is
 *   thrown as it is.
 */
export declare function withServerCheck(play: PlayFunction): PlayFunction;
export {};
