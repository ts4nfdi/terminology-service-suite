import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityInfoDescription } from "../../../app/widgetDescriptions";
import { EntityInfoWidget } from "./EntityInfoWidget";
import {
  entityInfoHiddenSectionsPlay,
  entityInfoRightColumnSectionsPlay,
  EntityInfoWidgetStoryArgs,
  EntityInfoWidgetStoryArgTypes,
  IndividualInfoWidgetArgs,
  InfoWidgetBadgesArgs,
  InfoWidgetDomainArgs,
  InfoWidgetHiddenSectionsArgs,
  InfoWidgetPropertyAssertionArgs,
  InfoWidgetPropertyCharacteristicsArgs,
  InfoWidgetRangeArgs,
  InfoWidgetRightColumnSectionsArgs,
  MathFormularRepresentationArgs,
  NavigateToEBIPageArgs,
  OptionalEntityTypeLegacyAPIArgs,
  PropertyInfoWidgetArgs,
  SkosmosImportArgs,
  TermInfoWidgetArgs,
} from "./EntityInfoWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityInfoWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityInfoDescription,
      },
    },
  },
  component: EntityInfoWidget,
  argTypes: EntityInfoWidgetStoryArgTypes,
  args: EntityInfoWidgetStoryArgs,
} satisfies Meta<typeof EntityInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TermInfoWidget: Story = {
  args: TermInfoWidgetArgs,
};

export const PropertyInfoWidget: Story = {
  args: PropertyInfoWidgetArgs,
};

export const IndividualInfoWidget: Story = {
  args: IndividualInfoWidgetArgs,
};

export const InfoWidgetBadges: Story = {
  args: InfoWidgetBadgesArgs,
};

export const OptionalEntityTypeLegacyAPI: Story = {
  args: OptionalEntityTypeLegacyAPIArgs,
};

export const InfoWidgetDomain: Story = {
  args: InfoWidgetDomainArgs,
};

export const InfoWidgetRange: Story = {
  args: InfoWidgetRangeArgs,
};

export const InfoWidgetPropertyAssertion: Story = {
  args: InfoWidgetPropertyAssertionArgs,
};

export const InfoWidgetPropertyCharacteristics: Story = {
  args: InfoWidgetPropertyCharacteristicsArgs,
};

export const NavigateToEBIPage: Story = {
  args: NavigateToEBIPageArgs,
};

export const SkosmosImport: Story = {
  args: SkosmosImportArgs,
};

export const MathFormularRepresentation: Story = {
  args: MathFormularRepresentationArgs,
};

export const InfoWidgetHiddenSections: Story = {
  args: InfoWidgetHiddenSectionsArgs,
  play: entityInfoHiddenSectionsPlay,
};

export const InfoWidgetRightColumnSections: Story = {
  args: InfoWidgetRightColumnSectionsArgs,
  play: entityInfoRightColumnSectionsPlay,
};
