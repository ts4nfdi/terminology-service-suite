import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  EntityProviderHookStoryArgs,
  EntityProviderHookStoryArgTypes,
  ontologyProviderArgs,
} from "./EntityProviderHookStories";
import { WrappedEntityProviderWidget } from "./EntityProviderWidget";
import {
  fullWithoutRawPlay,
  WithoutRawArgs,
} from "./EntityProviderWidgetStories";

const meta = {
  title: "API Gateway/EntityProviderWidget/Use Cases",
  tags: ["!autodocs"],
  component: WrappedEntityProviderWidget,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 520, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: EntityProviderHookStoryArgTypes,
  args: EntityProviderHookStoryArgs,
} satisfies Meta<typeof WrappedEntityProviderWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ontologyProvider: Story = {
  args: ontologyProviderArgs,
};

export const withoutRawData: Story = {
  args: WithoutRawArgs,
  play: fullWithoutRawPlay,
};
