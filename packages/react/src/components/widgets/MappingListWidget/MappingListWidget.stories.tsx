import type { Meta, StoryObj } from "@storybook/react";
import { MappingListDetailDescription } from "../../../app/widgetDescriptions";
import { WrappedMappingListWidget } from "./MappingListWidget";
import {
  MappingListWidgetStoryArgs_OEO_00000150,
  MappingListWidgetStoryArgTypes,
} from "./MappingListWidgetStories";

const meta: Meta = {
  title: "Mapping/MappingListWidget",
  component: WrappedMappingListWidget,
  argTypes: MappingListWidgetStoryArgTypes,
  args: MappingListWidgetStoryArgs_OEO_00000150,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: MappingListDetailDescription,
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const OEO_00000150: Story = {
  args: MappingListWidgetStoryArgs_OEO_00000150,
};
