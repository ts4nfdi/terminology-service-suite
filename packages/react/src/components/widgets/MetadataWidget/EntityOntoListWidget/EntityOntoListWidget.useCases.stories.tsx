import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityOntoListWidget } from "./EntityOntoListWidget";
import {
  EntityOntoListWidgetStoryArgs,
  EntityOntoListWidgetStoryArgTypes,
  exceedsMaxDisplayArgs,
  legacyApiArgs,
  v2ApiFOODONArgs,
} from "./EntityOntoListWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityOntoListWidget/Use Cases",
  tags: ["!autodocs"],
  component: EntityOntoListWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: EntityOntoListWidgetStoryArgTypes,
  args: EntityOntoListWidgetStoryArgs,
} satisfies Meta<typeof EntityOntoListWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const v2ApiFOODON: Story = {
  args: v2ApiFOODONArgs,
};

export const legacyApi: Story = {
  args: legacyApiArgs,
};

export const exceedsMaxDisplay: Story = {
  args: exceedsMaxDisplayArgs,
};
