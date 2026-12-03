/**
 * Server checks for stories that load real data from an OLS server.
 * When the server is down or slow, the test shows that it is the server,
 * not the widget.
 *
 * How to use it in a story:
 *
 *   export const MyStory: Story = {
 *     args: { api: "https://www.ebi.ac.uk/ols4/api/", ontologyId: "iao" },
 *     beforeEach: serverCheckBeforeEach,
 *     play: withServerCheck(myPlay),
 *   };
 *
 * Only for OLS APIs: the check asks `{api}ontologies/{ontologyId}`, so `api`
 * must end with "/". Other APIs (e.g. Skosmos, JSKOS) don't have this path,
 * so the test would be skipped by mistake.
 */
import type { StoryContext, StoryObj } from "@storybook/react-vite";

/** The type of a story's play function. */
type PlayFunction = NonNullable<StoryObj["play"]>;

/** If the server does not answer within this time, it is "too slow". */
export const SERVER_TIMEOUT_MS = 15000;

/**
 * Only after a failed play function: if the server needs longer than this to
 * answer one request, the failure is most likely the server's fault.
 * A healthy server answers in well under a second.
 */
const SLOW_ANSWER_MS = 3000;

/**
 * Sends one small request to the server of the story.
 * Returns a message if the server has a problem, or nothing if it is fine.
 * `downReason` is the start of the message when the server is down.
 */
async function checkServer(
  args: StoryContext["args"],
  downReason: string,
): Promise<string | undefined> {
  // without an ontologyId, ask for the first ontology of the list instead
  const url = args.ontologyId
    ? `${args.api}ontologies/${args.ontologyId}`
    : `${args.api}ontologies?size=1`;

  let response: Response;
  try {
    // stop waiting after SERVER_TIMEOUT_MS
    response = await fetch(url, {
      signal: AbortSignal.timeout(SERVER_TIMEOUT_MS),
    });
  } catch (error: any) {
    if (error.name === "TimeoutError") {
      // the server did not answer in time
      return `Server too slow: ${url} did not answer within ${SERVER_TIMEOUT_MS / 1000} seconds`;
    }
    // no answer at all, e.g. the server is down
    return `${downReason}: ${url}: ${error.message}`;
  }

  // the server answered, but with an error, e.g. 404 or 500
  if (!response.ok) {
    return `${downReason}: ${url} returned ${response.status}`;
  }

  // the server is fine
  return undefined;
}

/**
 * Runs before the story's test. If the server does not answer, or is too
 * slow, the test is skipped and the reason is written to the log.
 */
export async function serverCheckBeforeEach({ args }: StoryContext) {
  const problem = await checkServer(
    args,
    "Server was down before the test started",
  );
  if (problem) {
    skipTest(problem);
  }
}

/** Writes the message to the log and skips the running Vitest test. */
function skipTest(message: string) {
  console.warn(message);

  // The Vitest test that is running now (see .storybook/vitest.setup.ts).
  // It is not there when the story is opened in the Storybook UI.
  const test = (globalThis as any).__vitestTestContext;
  if (test) test.skip(message);
}

/**
 * Wraps a play function. If the play function fails, the server is checked
 * again:
 * - server has a problem now (down, error, or slower than SLOW_ANSWER_MS):
 *   the test fails with a message that says it is the server, and the
 *   original error below it.
 * - server is fine: the widget has a real problem, so the original error is
 *   thrown as it is.
 */
export function withServerCheck(play: PlayFunction): PlayFunction {
  return async (context) => {
    try {
      await play(context);
    } catch (error) {
      const args: StoryContext["args"] = context.args;
      const start = Date.now();
      let problem = await checkServer(args, "A request failed during the test");
      const seconds = (Date.now() - start) / 1000;
      // the server answered, but so slowly that the widget could not load
      if (!problem && seconds * 1000 > SLOW_ANSWER_MS) {
        problem = `Server slow: ${args.api} needed ${seconds.toFixed(1)} seconds to answer one request`;
      }
      if (problem) {
        console.warn(problem);
        // the play function can throw anything, not only an Error
        const originalError =
          error instanceof Error ? error.message : String(error);
        // `cause` keeps the original error, so its stack is not lost
        throw new Error(`${problem}\nOriginal error: ${originalError}`, {
          cause: error,
        });
      }
      throw error;
    }
  };
}
