import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlternativeNameTabDescription } from "../../../../../app/widgetDescriptions";
import { WrappedAlternativeNameTabPresentation } from "./AlternativeNameTabPresentation";
import { AlternativeNameTabWidget } from "./AlternativeNameTabWidget";
import {
  AlternativeNameTabLoadingProps,
  AlternativeNameTabWidget1Args,
  AlternativeNameTabWidgetStoryArgs,
  AlternativeNameTabWidgetStoryArgTypes,
  DefiningOntologyUnavailableArgs,
  RequestFailedArgs,
} from "./AlternativeNameTabWidgetStories";
const meta = {
  title: "Entity Metadata/AlternativeNameTabWidget",
  component: AlternativeNameTabWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: AlternativeNameTabDescription,
      },
    },
  },
  argTypes: AlternativeNameTabWidgetStoryArgTypes,
  args: AlternativeNameTabWidgetStoryArgs,
} satisfies Meta<typeof AlternativeNameTabWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AlternativeNameTabWidget1: Story = {
  args: AlternativeNameTabWidget1Args,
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
  render: () => (
    <WrappedAlternativeNameTabPresentation
      {...AlternativeNameTabLoadingProps}
    />
  ),
  parameters: { controls: { disable: true } },
};
