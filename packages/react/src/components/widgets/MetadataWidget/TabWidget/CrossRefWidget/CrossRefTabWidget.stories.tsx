import type { Meta, StoryObj } from "@storybook/react-vite";
import { CrossRefTabDescription } from "../../../../../app/widgetDescriptions";
import { WrappedCrossRefTabPresentation } from "./CrossRefTabPresentation";
import { CrossRefTabWidget } from "./CrossRefTabWidget";
import {
  CrossRefTabLoadingProps,
  CrossRefTabWidget1Args,
  CrossRefWidgetStoryArgs,
  CrossRefWidgetStoryArgTypes,
  DefiningOntologyUnavailableArgs,
  RequestFailedArgs,
} from "./CrossRefWidgetStories";

const meta = {
  title: "Additional Entity Metadata/CrossRefTabWidget",
  component: CrossRefTabWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: CrossRefTabDescription,
      },
    },
  },
  argTypes: CrossRefWidgetStoryArgTypes,
  args: CrossRefWidgetStoryArgs,
} satisfies Meta<typeof CrossRefTabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CrossRefTabWidget1: Story = {
  args: CrossRefTabWidget1Args,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

export const RequestFailed: Story = {
  args: RequestFailedArgs,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedCrossRefTabPresentation {...CrossRefTabLoadingProps} />,
  parameters: { controls: { disable: true } },
};
