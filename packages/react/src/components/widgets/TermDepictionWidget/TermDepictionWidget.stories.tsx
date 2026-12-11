import type { Meta, StoryObj } from "@storybook/react-vite";
import { TermDepictionDescription } from "../../../app/widgetDescriptions";
import { TermDepictionWidget } from "./TermDepictionWidget";
import {
  TermDepictionWidgetExampleArgs,
  TermDepictionWidgetStoryArgs,
  TermDepictionWidgetStoryArgTypes,
} from "./TermDepictionWidgetStories";

const meta = {
  title: "Additional Entity Metadata/TermDepictionWidget",
  component: TermDepictionWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: TermDepictionDescription,
      },
    },
  },
  argTypes: TermDepictionWidgetStoryArgTypes,
  args: TermDepictionWidgetStoryArgs,
} satisfies Meta<typeof TermDepictionWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TermDepictionWidgetExample: Story = {
  args: TermDepictionWidgetExampleArgs,
};
