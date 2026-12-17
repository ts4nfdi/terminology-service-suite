import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlternativeNameTabWidget } from "./AlternativeNameTabWidget";
import {
  AlternativeNameTabWidgetStoryArgs,
  AlternativeNameTabWidgetStoryArgTypes,
  SelectingDefiningOntologyArgs,
} from "./AlternativeNameTabWidgetStories";
const meta = {
  title: "Entity Metadata/AlternativeNameTabWidget/Use Cases",
  tags: ["!autodocs"],
  component: AlternativeNameTabWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: AlternativeNameTabWidgetStoryArgTypes,
  args: AlternativeNameTabWidgetStoryArgs,
} satisfies Meta<typeof AlternativeNameTabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};
