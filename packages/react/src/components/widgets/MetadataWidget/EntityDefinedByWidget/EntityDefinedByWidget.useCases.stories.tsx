import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityDefinedByWidget } from "./EntityDefinedByWidget";
import {
  EntityDefinedByWidgetStoryArgs,
  EntityDefinedByWidgetStoryArgTypes,
  legacyApiArgs,
} from "./EntityDefinedByWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityDefinedByWidget/Use Cases",
  tags: ["!autodocs"],
  component: EntityDefinedByWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: EntityDefinedByWidgetStoryArgTypes,
  args: EntityDefinedByWidgetStoryArgs,
} satisfies Meta<typeof EntityDefinedByWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const legacyApi: Story = {
  args: legacyApiArgs,
};
