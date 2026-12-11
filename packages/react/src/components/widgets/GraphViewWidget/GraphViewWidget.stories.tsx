import type { Meta, StoryObj } from "@storybook/react-vite";
import { GraphViewDescription } from "../../../app/widgetDescriptions";
import { GraphViewWidget } from "./GraphViewWidget";
import {
  ChebiIonArgs,
  GraphViewWidgetStoryArgTypes,
  GraphViewWidgetStoryArgs,
} from "./GraphViewWidgetStories";

const meta = {
  title: "Hierarchy and Graph/GraphViewWidget",
  component: GraphViewWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: GraphViewDescription,
      },
    },
  },
  argTypes: GraphViewWidgetStoryArgTypes,
  args: GraphViewWidgetStoryArgs,
} satisfies Meta<typeof GraphViewWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ChebiIon: Story = {
  args: ChebiIonArgs,
};
