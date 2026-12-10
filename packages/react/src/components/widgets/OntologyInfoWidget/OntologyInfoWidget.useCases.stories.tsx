import type { Meta, StoryObj } from "@storybook/react-vite";
import { OntologyInfoWidget } from "./OntologyInfoWidget";
import {
  NavigateToEBIPageArgs,
  ontologyInfoLinksPlay,
  OntologyInfoWidget2Args,
  OntologyInfoWidgetOhdab,
  OntologyInfoWidgetOLS4APIArgs,
  OntologyInfoWidgetStoryArgs,
  OntologyInfoWidgetStoryArgTypes,
  OntologyInfoWidgetUberon,
} from "./OntologyInfoWidgetStories";

const meta = {
  title: "Ontology Metadata/OntologyInfoWidget/Use Cases",
  tags: ["!autodocs"],
  component: OntologyInfoWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: OntologyInfoWidgetStoryArgTypes,
  args: OntologyInfoWidgetStoryArgs,
} satisfies Meta<typeof OntologyInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OntologyInfoWidget2: Story = {
  args: OntologyInfoWidget2Args,
};

export const OntologyInfoWidgetOLS4API: Story = {
  args: OntologyInfoWidgetOLS4APIArgs,
};

export const NavigateToEBIPage: Story = {
  args: NavigateToEBIPageArgs,
};

export const OntologyInfoUberon: Story = {
  args: OntologyInfoWidgetUberon,
  play: ontologyInfoLinksPlay,
};

export const OntologyInfoOhdab: Story = {
  args: OntologyInfoWidgetOhdab,
};
