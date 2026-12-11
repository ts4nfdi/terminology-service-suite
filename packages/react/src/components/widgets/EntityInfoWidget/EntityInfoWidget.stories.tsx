import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityInfoDescription } from "../../../app/widgetDescriptions";
import { EntityInfoWidget } from "./EntityInfoWidget";
import {
  EntityInfoWidgetStoryArgs,
  EntityInfoWidgetStoryArgTypes,
  TermInfoWidgetArgs,
} from "./EntityInfoWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityInfoWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityInfoDescription,
      },
    },
  },
  component: EntityInfoWidget,
  argTypes: EntityInfoWidgetStoryArgTypes,
  args: EntityInfoWidgetStoryArgs,
} satisfies Meta<typeof EntityInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TermInfoWidget: Story = {
  args: TermInfoWidgetArgs,
};
