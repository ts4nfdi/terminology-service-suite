import type { Meta, StoryObj } from "@storybook/react-vite";
import { TermDepictionDescription } from "../../../app/widgetDescriptions";
import { WrappedTermDepictionPresentation } from "./TermDepictionPresentation";
import { TermDepictionWidget } from "./TermDepictionWidget";
import {
  TermDepictionErrorProps,
  TermDepictionLoadingProps,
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

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => (
    <WrappedTermDepictionPresentation {...TermDepictionLoadingProps} />
  ),
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => (
    <WrappedTermDepictionPresentation {...TermDepictionErrorProps} />
  ),
  parameters: { controls: { disable: true } },
};
