import type { Meta, StoryObj } from "@storybook/react-vite";
import { TabDescription } from "../../../../app/widgetDescriptions";
import { TabWidget } from "./TabWidget";
import {
  DefaultArgs,
  DefiningOntologyUnavailableArgs,
  TabWidgetStoryArgs,
  TabWidgetStoryArgTypes,
} from "./TabWidgetStories";

const meta = {
  title: "Additional Entity Metadata/TabWidget",
  component: TabWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: TabDescription,
      },
    },
  },
  argTypes: TabWidgetStoryArgTypes,
  args: TabWidgetStoryArgs,
} satisfies Meta<typeof TabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: DefaultArgs,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};
