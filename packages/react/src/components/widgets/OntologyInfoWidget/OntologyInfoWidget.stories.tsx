import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { OntologyInfoDescription } from "../../../app/widgetDescriptions";
import { OntologyInfoWidget } from "./OntologyInfoWidget";
import {
  NavigateToEBIPageArgs,
  OntologyInfoHiddenSectionsArgs,
  ontologyInfoHiddenSectionsPlay,
  ontologyInfoLinksPlay,
  OntologyInfoRightColumnSectionsArgs,
  ontologyInfoRightColumnSectionsPlay,
  OntologyInfoUberonHiddenSectionsArgs,
  OntologyInfoWidget1Args,
  OntologyInfoWidget2Args,
  OntologyInfoWidgetOhdab,
  OntologyInfoWidgetOLS4APIArgs,
  OntologyInfoWidgetStoryArgs,
  OntologyInfoWidgetStoryArgTypes,
  OntologyInfoWidgetUberon,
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

export const OntologyInfoHiddenSections: Story = {
  args: OntologyInfoHiddenSectionsArgs,
  play: ontologyInfoHiddenSectionsPlay,
};

export const OntologyInfoUberonHiddenSections: Story = {
  args: OntologyInfoUberonHiddenSectionsArgs,
};

export const OntologyInfoRightColumnSections: Story = {
  args: OntologyInfoRightColumnSectionsArgs,
  play: ontologyInfoRightColumnSectionsPlay,
};
