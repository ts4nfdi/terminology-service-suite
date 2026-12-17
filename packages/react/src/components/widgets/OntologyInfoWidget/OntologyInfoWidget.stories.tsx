import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { OntologyInfoDescription } from "../../../app/widgetDescriptions";
import { WrappedOntologyInfoPresentation } from "./OntologyInfoPresentation";
import { OntologyInfoWidget } from "./OntologyInfoWidget";
import {
  OntologyInfoErrorProps,
  OntologyInfoLoadingProps,
  OntologyInfoWidget1Args,
  OntologyInfoWidgetStoryArgs,
  OntologyInfoWidgetStoryArgTypes,
} from "./OntologyInfoWidgetStories";

const meta = {
  title: "Ontology Metadata/OntologyInfoWidget",
  component: OntologyInfoWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: OntologyInfoDescription,
      },
    },
  },
  argTypes: OntologyInfoWidgetStoryArgTypes,
  args: OntologyInfoWidgetStoryArgs,
} satisfies Meta<typeof OntologyInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OntologyInfoWidget1: Story = {
  args: OntologyInfoWidget1Args,
};

/**
 * The state stories show the widget in one state, without a server.
 * The args of the widget have no effect here, so the controls are hidden.
 */
export const Loading: Story = {
  render: () => (
    <WrappedOntologyInfoPresentation {...OntologyInfoLoadingProps} />
  ),
  parameters: { controls: { disable: true } },
};

export const ErrorState: Story = {
  name: "Error",
  render: () => <WrappedOntologyInfoPresentation {...OntologyInfoErrorProps} />,
  parameters: { controls: { disable: true } },
};
