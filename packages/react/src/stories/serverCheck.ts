import type { StoryContext } from "@storybook/react-vite";

/** If the server does not answer within this time, it is "too slow". */
export const SERVER_TIMEOUT_MS = 15000;

/**
 * Runs before the story's test. Sends one small request to the server of the
 * story. If the server does not answer, or is too slow, the test is skipped
 * and the reason is written to the log.
 */
export async function serverCheckBeforeEach({ args }: StoryContext) {
  const url = `${args.api}ontologies/${args.ontologyId}`;

  let response: Response;
  try {
    // stop waiting after SERVER_TIMEOUT_MS
    response = await fetch(url, {
      signal: AbortSignal.timeout(SERVER_TIMEOUT_MS),
    });
  } catch (error: any) {
    if (error.name === "TimeoutError") {
      // the server did not answer in time
      skipTest(
        "Server too slow",
        `${url} did not answer within ${SERVER_TIMEOUT_MS / 1000} seconds`,
      );
    } else {
      // no answer at all, e.g. the server is down
      skipTest(
        "Server was down before the test started",
        `${url}: ${error.message}`,
      );
    }
    return;
  }

  // the server answered, but with an error, e.g. 404 or 500
  if (!response.ok) {
    skipTest(
      "Server was down before the test started",
      `${url} returned ${response.status}`,
    );
  }
}

function skipTest(reason: string, error: string) {
  const message = `${reason}: ${error}`;
  console.warn(message);

  // The Vitest test that is running now (see .storybook/vitest.setup.ts).
  // It is not there when the story is opened in the Storybook UI.
  const test = (globalThis as any).__vitestTestContext;
  if (test) test.skip(message);
}
