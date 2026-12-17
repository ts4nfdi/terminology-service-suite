import type { Meta, StoryObj } from "@storybook/react-vite";
import { TermDepictionWidget } from "./TermDepictionWidget";
import {
  ColiConcAPIGatewayDepictionArgs,
  IconclassAPIGatewayDepictionArgs,
  TermDepictionWidget3DArgs,
  TermDepictionWidgetStoryArgs,
  TermDepictionWidgetStoryArgTypes,
} from "./TermDepictionWidgetStories";

const meta = {
  title: "Additional Entity Metadata/TermDepictionWidget/Use Cases",
  tags: ["!autodocs"],
  component: TermDepictionWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: TermDepictionWidgetStoryArgTypes,
  args: TermDepictionWidgetStoryArgs,
} satisfies Meta<typeof TermDepictionWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TermDepictionWidget3D: Story = {
  args: TermDepictionWidget3DArgs,
};

export const ColiConcAPIGatewayDepiction: Story = {
  args: ColiConcAPIGatewayDepictionArgs,
};

export const IconclassAPIGatewayDepiction: Story = {
  args: IconclassAPIGatewayDepictionArgs,
};
