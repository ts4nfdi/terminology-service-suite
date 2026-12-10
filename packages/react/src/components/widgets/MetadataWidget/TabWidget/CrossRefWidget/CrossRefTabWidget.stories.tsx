import type { Meta, StoryObj } from "@storybook/react-vite";
import { CrossRefTabDescription } from "../../../../../app/widgetDescriptions";
import { CrossRefTabWidget } from "./CrossRefTabWidget";
import {
  CrossRefTabWidget1Args,
  CrossRefWidgetStoryArgs,
  CrossRefWidgetStoryArgTypes,
  DefiningOntologyUnavailableArgs,
  RequestFailedArgs,
  SelectingDefiningOntologyArgs,
} from "./CrossRefWidgetStories";

const meta = {
  title: "Additional Entity Metadata/CrossRefTabWidget",
  component: CrossRefTabWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: CrossRefTabDescription,
      },
    },
  },
  argTypes: CrossRefWidgetStoryArgTypes,
  args: CrossRefWidgetStoryArgs,
} satisfies Meta<typeof CrossRefTabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CrossRefTabWidget1: Story = {
  args: CrossRefTabWidget1Args,
};

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

export const RequestFailed: Story = {
  args: RequestFailedArgs,
};
