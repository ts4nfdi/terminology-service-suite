import type { Meta, StoryObj } from "@storybook/react-vite";
import { DescriptionWidget } from "./DescriptionWidget";
import {
  DescriptionWidgetStoryArgs,
  DescriptionWidgetStoryArgTypes,
  SelectingDefiningOntologyArgs,
} from "./DescriptionWidgetStories";

const meta = {
  title: "Entity Metadata/DescriptionWidget/Use Cases",
  tags: ["!autodocs"],
  component: DescriptionWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: DescriptionWidgetStoryArgTypes,
  args: DescriptionWidgetStoryArgs,
} satisfies Meta<typeof DescriptionWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};
