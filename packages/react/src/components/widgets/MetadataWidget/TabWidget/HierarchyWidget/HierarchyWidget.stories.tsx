import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../../../app/util";
import { HierarchyDescription } from "../../../../../app/widgetDescriptions";
import { HierarchyWidget } from "./HierarchyWidget";
import {
  ClassHierarchyArgs,
  HierarchyWidgetStoryArgs,
  HierarchyWidgetStoryArgTypes,
} from "./HierarchyWidgetStories";

const meta = {
  title: "Hierarchy and Graph/HierarchyWidget",
  component: HierarchyWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: HierarchyDescription,
      },
    },
  },
  argTypes: HierarchyWidgetStoryArgTypes,
  args: HierarchyWidgetStoryArgs,
} satisfies Meta<typeof HierarchyWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ClassHierarchy: Story = {
  args: ClassHierarchyArgs,
};
