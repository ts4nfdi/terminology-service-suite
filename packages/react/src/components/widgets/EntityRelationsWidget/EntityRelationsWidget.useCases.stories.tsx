import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityRelationsWidget } from "./EntityRelationsWidget";
import {
  AllValuesFromArgs,
  AxiomsArgs,
  DifferentFromArgs,
  EntityRelationsWidgetStoryArgs,
  EntityRelationsWidgetStoryArgTypes,
  EquivalentToArgs,
  InstancesArgs,
  InverseOfArgs,
  NavigateToEBIPageArgs,
  PropertyChainArgs,
  QualifiedCardinalityArgs,
  SingleValueArgs,
} from "./EntityRelationsWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityRelationsWidget/Use Cases",
  tags: ["!autodocs"],
  component: EntityRelationsWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: EntityRelationsWidgetStoryArgTypes,
  args: EntityRelationsWidgetStoryArgs,
} satisfies Meta<typeof EntityRelationsWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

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
