import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../../app/util";
import { EntityDefinedByDescription } from "../../../../app/widgetDescriptions";
import { EntityDefinedByWidget } from "./EntityDefinedByWidget";
import {
  emptyInDefiningOntologyArgs,
  EntityDefinedByWidgetStoryArgs,
  EntityDefinedByWidgetStoryArgTypes,
  legacyApiArgs,
  v2ApiFOODONArgs,
} from "./EntityDefinedByWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityDefinedByWidget",
  component: EntityDefinedByWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: EntityDefinedByDescription,
      },
    },
  },
  argTypes: EntityDefinedByWidgetStoryArgTypes,
  args: EntityDefinedByWidgetStoryArgs,
} satisfies Meta<typeof EntityDefinedByWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const v2ApiFOODON: Story = {
  args: v2ApiFOODONArgs,
};

export const legacyApi: Story = {
  args: legacyApiArgs,
};

export const emptyInDefiningOntology: Story = {
  args: emptyInDefiningOntologyArgs,
};
