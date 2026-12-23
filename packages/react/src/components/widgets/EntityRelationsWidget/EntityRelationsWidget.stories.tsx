import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { EntityRelationsDescription } from "../../../app/widgetDescriptions";
import { EntityRelationsWidget } from "./EntityRelationsWidget";
import {
  AllValuesFromArgs,
  AxiomsArgs,
  DifferentFromArgs,
  entityRelationsHiddenSectionsPlay,
  entityRelationsRightColumnSectionsPlay,
  EntityRelationsWidgetStoryArgs,
  EntityRelationsWidgetStoryArgTypes,
  EquivalentToArgs,
  HiddenSectionsArgs,
  InstancesArgs,
  InverseOfArgs,
  NavigateToEBIPageArgs,
  PropertyChainArgs,
  QualifiedCardinalityArgs,
  RightColumnSectionsArgs,
  SingleValueArgs,
  SubEntityOfArgs,
} from "./EntityRelationsWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityRelationsWidget",
  component: EntityRelationsWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: EntityRelationsDescription,
      },
    },
  },
  argTypes: EntityRelationsWidgetStoryArgTypes,
  args: EntityRelationsWidgetStoryArgs,
} satisfies Meta<typeof EntityRelationsWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SubEntityOf: Story = {
  args: SubEntityOfArgs,
};

export const AllValuesFrom: Story = {
  args: AllValuesFromArgs,
};

export const DifferentFrom: Story = {
  args: DifferentFromArgs,
};

export const EquivalentTo: Story = {
  args: EquivalentToArgs,
};

export const SingleValue: Story = {
  args: SingleValueArgs,
};

export const InverseOf: Story = {
  args: InverseOfArgs,
};

export const PropertyChain: Story = {
  args: PropertyChainArgs,
};

export const Instances: Story = {
  args: InstancesArgs,
};

export const Axioms: Story = {
  args: AxiomsArgs,
};

export const QualifiedCardinality: Story = {
  args: QualifiedCardinalityArgs,
};

export const NavigateToEBIPage: Story = {
  args: NavigateToEBIPageArgs,
};

export const HiddenSections: Story = {
  args: HiddenSectionsArgs,
  play: entityRelationsHiddenSectionsPlay,
};

export const RightColumnSections: Story = {
  args: RightColumnSectionsArgs,
  play: entityRelationsRightColumnSectionsPlay,
};
