import type { Meta, StoryObj } from "@storybook/react";
import { EntityListDescription } from "../../../app/widgetDescriptions";
import { WrappedEntityListWidget } from "./EntityListWidget";
import {
  EntityListWidgetMeshTermsArgs,
  EntityListWidgetStoryArgTypes,
} from "./EntityListWidgetStories";

const meta: Meta = {
  title: "Search/EntityListWidget",
  component: WrappedEntityListWidget,
  argTypes: EntityListWidgetStoryArgTypes,
  args: EntityListWidgetMeshTermsArgs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityListDescription,
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
