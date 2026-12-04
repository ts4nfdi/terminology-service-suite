import type { StoryContext } from "@storybook/react-vite";
import { expect, screen, waitFor, within } from "storybook/test";
import * as globals from "../../../app/globals";
import { SERVER_TIMEOUT_MS } from "../../../stories/serverCheck";
import {
  apiArgType,
  entityTypeArgType,
  ontologyIdArgType,
  parameterArgType,
} from "../../../stories/storyArgs";

export const EntityListWidgetStoryArgTypes = {
  ...apiArgType,
  ...ontologyIdArgType,
  ...entityTypeArgType,
  ...parameterArgType,
};

export const EntityListWidgetStoryArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "uberon",
  entityType: "class",
  parameter: "",
} as const;

export const EntityListWidgetIndividualsArgs = {
  api: globals.EBI_API_ENDPOINT,
  ontologyId: "iao",
  entityType: "individual",
  parameter: "",
} as const;

export const EntityListWidgetMeshTermsArgs = {
  api: "https://semanticlookup.zbmed.de/ols/api/",
  ontologyId: "mesh",
  entityType: "term",
  parameter: "",
} as const;

/**
 * The Individuals story loads real data from the EBI OLS API,
 * so every wait for server data gets the same timeout as the server check
 * (15 s). The Vitest test timeout is longer (120 s, see vite.config.mts).
 */
const SERVER_TIMEOUT = { timeout: SERVER_TIMEOUT_MS };

/**
 * The play function of the Individuals story.
 * It runs the small play functions below, one after another.
 * Each one tests one behaviour and reads the data it needs from the page,
 * so they share no data. Each one also works alone on a freshly loaded story.
 * They share the widget, so each one starts with 10 rows per page.
 */
export const entityListIndividualsPlay = async (context: StoryContext) => {
  const { step } = context;
  await step("Table has the columns Name, ID and Type", () =>
    columnsPlay(context),
  );
  await step('Shows "Loaded: 10 / <total>" after loading', () =>
    loadedCounterPlay(context),
  );
  await step("Clicking the Name header changes the order of the rows", () =>
    sortByNamePlay(context),
  );
  await step("The next page shows different rows", () => nextPagePlay(context));
  await step("Searching asks the server and finds the name", () =>
    searchPlay(context),
  );
  await step("Changing rows per page changes how many rows we see", () =>
    rowsPerPagePlay(context),
  );
};

/**
 * Waits until the table shows data from the server.
 * Returns the total number of items on the server ("Loaded: x / <total>").
 * Every play function below starts with it.
 */
async function waitForTable({ canvas }: StoryContext) {
  await canvas.findByRole("table", {}, SERVER_TIMEOUT);
  const loadedText = await canvas.findByText(
    /^Loaded: \d+ \/ \d+$/,
    {},
    SERVER_TIMEOUT,
  );
  return Number(loadedText.textContent?.split("/")[1]);
}

/** Individuals show Name, ID and Type, but no property columns. */
async function columnsPlay(context: StoryContext) {
  const { canvas } = context;
  await waitForTable(context);

  await expect(
    canvas.getByRole("columnheader", { name: "Name" }),
  ).toBeVisible();
  await expect(canvas.getByRole("columnheader", { name: "ID" })).toBeVisible();
  await expect(
    canvas.getByRole("columnheader", { name: "Type" }),
  ).toBeVisible();
  await expect(
    canvas.queryByRole("columnheader", { name: "Domain" }),
  ).not.toBeInTheDocument();
}

/** The counter shows the 10 rows of the first page and the total on the server. */
async function loadedCounterPlay(context: StoryContext) {
  const { canvas } = context;
  // The total depends on the server, so it is read from the page, not hardcoded
  const totalItemCount = await waitForTable(context);

  await expect(
    canvas.getByText(`Loaded: 10 / ${totalItemCount}`),
  ).toBeVisible();
  // More than one page of data, otherwise the paging tests cannot work
  await expect(totalItemCount).toBeGreaterThan(10);
  await expect(canvas.queryByText(/loading…/)).not.toBeInTheDocument();
}

/** The rows start sorted by Name ascending, so one click switches to descending. */
async function sortByNamePlay(context: StoryContext) {
  const { canvas, userEvent } = context;
  await waitForTable(context);

  const nameHeader = canvas.getByRole("columnheader", { name: "Name" });
  const namesBefore = getNameColumn(canvas);
  await expect(nameHeader).toHaveAttribute("aria-sort", "ascending");

  await userEvent.click(within(nameHeader).getByRole("button"));

  await expect(nameHeader).toHaveAttribute("aria-sort", "descending");
  await expect(getNameColumn(canvas)).toEqual([...namesBefore].reverse());
  await expect(getNameColumn(canvas)).not.toEqual(namesBefore);
}

/** Page 2 loads new rows from the server, so none of the page 1 names stay. */
async function nextPagePlay(context: StoryContext) {
  const { canvas, userEvent } = context;
  const totalItemCount = await waitForTable(context);

  const namesOnPage1 = getNameColumn(canvas);
  // Page 2 is full, unless the total ends before 20 rows
  const expectedRowCount = Math.min(10, totalItemCount - 10);

  // EUI renders the clickable page controls as links, not buttons
  await userEvent.click(canvas.getByRole("link", { name: "Next page" }));

  // Wait until the server answered and the old rows are replaced
  await waitFor(async () => {
    await expect(getNameColumn(canvas)).not.toContain(namesOnPage1[0]);
  }, SERVER_TIMEOUT);

  const namesOnPage2 = getNameColumn(canvas);
  await expect(namesOnPage2).toHaveLength(expectedRowCount);
  await expect(
    canvas.getByText(`Loaded: ${expectedRowCount} / ${totalItemCount}`),
  ).toBeVisible();
  await expect(
    canvas.getByRole("button", { name: /^Page 2 of/ }),
  ).toHaveAttribute("aria-current", "page");
  // No name from page 1 is shown on page 2
  await expect(
    namesOnPage2.filter((name) => namesOnPage1.includes(name)),
  ).toEqual([]);
}

/** The search asks the server, so it finds the name and the total gets smaller. */
async function searchPlay(context: StoryContext) {
  const { canvas, userEvent } = context;
  const totalItemCount = await waitForTable(context);

  // Search for the first name in the table
  const searchTerm = getNameColumn(canvas)[0];
  const searchBox = canvas.getByRole("searchbox", {
    name: "Search by Name or ID",
  });
  await userEvent.type(searchBox, searchTerm);

  // Wait until the search result from the server is shown:
  // the name is found, and the total is smaller than before.
  // We don't check that every row has the name, because the server also
  // finds rows by other fields (e.g. "universal" also finds "defined class").
  await waitFor(async () => {
    await expect(getNameColumn(canvas)).toContain(searchTerm);
    const loadedText = canvas.getByText(/^Loaded: \d+ \/ \d+$/);
    const totalAfterSearch = Number(loadedText.textContent?.split("/")[1]);
    await expect(totalAfterSearch).toBeLessThan(totalItemCount);
  }, SERVER_TIMEOUT);

  // Clear the search, so the next test starts with all the data again
  await userEvent.clear(searchBox);
  await canvas.findByText(`Loaded: 10 / ${totalItemCount}`, {}, SERVER_TIMEOUT);
}

/** With 25 rows per page, all rows up to 25 fit on one page. */
async function rowsPerPagePlay(context: StoryContext) {
  const { canvas, userEvent } = context;
  const totalItemCount = await waitForTable(context);
  const expectedRowCount = Math.min(25, totalItemCount);

  await userEvent.click(
    canvas.getByRole("button", { name: "Rows per page: 10" }),
  );
  // The options open in a popover outside the story root, so use screen
  await userEvent.click(await screen.findByRole("button", { name: "25 rows" }));

  // Wait until the server answered with the bigger page
  await waitFor(async () => {
    await expect(getNameColumn(canvas)).toHaveLength(expectedRowCount);
  }, SERVER_TIMEOUT);

  await expect(
    canvas.getByText(`Loaded: ${expectedRowCount} / ${totalItemCount}`),
  ).toBeVisible();
  await expect(
    canvas.getByRole("button", { name: "Rows per page: 25" }),
  ).toBeVisible();
  await expect(
    canvas.queryByRole("button", { name: "Rows per page: 10" }),
  ).not.toBeInTheDocument();
}

/**
 * Returns the names in the table body from top to bottom.
 * The header row is skipped because it has column headers instead of cells.
 * EUI adds a hidden "↦" after each cell (for copying the table), so it is
 * removed from the names.
 */
function getNameColumn(canvas: StoryContext["canvas"]) {
  return canvas
    .getAllByRole("row")
    .filter((row) => within(row).queryAllByRole("cell").length > 0)
    .map((row) =>
      (within(row).getAllByRole("cell")[0].textContent ?? "").replace("↦", ""),
    );
}
