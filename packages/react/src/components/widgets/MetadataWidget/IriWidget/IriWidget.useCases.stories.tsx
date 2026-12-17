import type { Meta, StoryObj } from "@storybook/react-vite";
import { IriWidget } from "./IriWidget";
import {
  IriWidgetStoryArgs,
  IriWidgetStoryArgTypes,
  withCopyButtonArgs,
  withoutExternalIconArgs,
  withUrlPrefixArgs,
} from "./IriWidgetStories";

const meta = {
  title: "Entity Metadata/IriWidget/Use Cases",
  tags: ["!autodocs"],
  component: IriWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: IriWidgetStoryArgTypes,
  args: IriWidgetStoryArgs,
} satisfies Meta<typeof IriWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const withoutExternalIcon: Story = {
  args: withoutExternalIconArgs,
};

export const withCopyButton: Story = {
  args: withCopyButtonArgs,
};

export const withUrlPrefix: Story = {
  args: withUrlPrefixArgs,
};
