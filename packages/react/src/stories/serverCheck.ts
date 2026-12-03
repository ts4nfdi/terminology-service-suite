import type { StoryContext } from "@storybook/react-vite";

/**
 * Runs before the story's test. Sends one small request to the server of the
 * story. If the server does not answer, the test is skipped and the reason is
 * written to the log.
 */
export async function serverCheckBeforeEach({ args }: StoryContext) {
  const url = `${args.api}ontologies/${args.ontologyId}`;

  let response: Response;
  try {
    response = await fetch(url);
  } catch (error: any) {
    // no answer at all, e.g. the server is down
    skipTest(`${url}: ${error.message}`);
    return;
  }

  // the server answered, but with an error, e.g. 404 or 500
  if (!response.ok) skipTest(`${url} returned ${response.status}`);
}

function skipTest(error: string) {
  const message = `Server was down before the test started: ${error}`;
  console.warn(message);

  // The Vitest test that is running now (see .storybook/vitest.setup.ts).
  // It is not there when the story is opened in the Storybook UI.
  const test = (globalThis as any).__vitestTestContext;
  if (test) test.skip(message);
}
