import type { Meta, StoryObj } from "@storybook/react-vite";
import { GraphViewDescription } from "../../../app/widgetDescriptions";
import { WrappedGraphViewPresentation } from "./GraphViewPresentation";
import { GraphViewWidget } from "./GraphViewWidget";
import {
  ChebiIonArgs,
  GraphViewErrorProps,
  GraphViewLoadingProps,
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

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => <WrappedGraphViewPresentation {...GraphViewLoadingProps} />,
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => <WrappedGraphViewPresentation {...GraphViewErrorProps} />,
  parameters: { controls: { disable: true } },
};
