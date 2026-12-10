import type { Meta, StoryObj } from "@storybook/react-vite";
import { CrossRefTabWidget } from "./CrossRefTabWidget";
import {
  CrossRefWidgetStoryArgs,
  CrossRefWidgetStoryArgTypes,
  SelectingDefiningOntologyArgs,
} from "./CrossRefWidgetStories";

const meta = {
  title: "Additional Entity Metadata/CrossRefTabWidget/Use Cases",
  tags: ["!autodocs"],
  component: CrossRefTabWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: CrossRefWidgetStoryArgTypes,
  args: CrossRefWidgetStoryArgs,
} satisfies Meta<typeof CrossRefTabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};
