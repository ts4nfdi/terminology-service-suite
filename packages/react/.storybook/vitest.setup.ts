import { setProjectAnnotations } from "@storybook/react-vite";
import { beforeEach } from "vitest";
import * as projectAnnotations from "./preview";

// This is an important step to apply the right configuration when testing your stories.
// More info at: https://storybook.js.org/docs/api/portable-stories/portable-stories-vitest#setprojectannotations
setProjectAnnotations([projectAnnotations]);

// Keep the running test, so a story can skip it (see src/stories/serverCheck.ts).
beforeEach((context) => {
  (globalThis as any).__vitestTestContext = context;
});
