// @ts-ignore

import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetadataWidget } from "./MetadataWidget";
import {
  DefinedByAlsoAppearsInWidgetsArgs,
  HiddenTabsArgs,
  MetadataWidgetGroupedArgTypes,
  MetadataWidgetStoryArgs,
  OLS3Args,
  OLS4V1Args,
  OLS4V2Args,
  SelectingDefiningOntologyArgs,
  ShowComparisonInputFieldArgs,
  TermAsLinkArgs,
} from "./MetadataWidgetStories";

const meta: Meta<typeof MetadataWidget> = {
  title: "Entity Metadata/MetadataWidget/Use Cases",
  tags: ["!autodocs"],
  component: MetadataWidget,
  parameters: {
    layout: "centered",
  },
  argTypes: MetadataWidgetGroupedArgTypes,
  args: MetadataWidgetStoryArgs,
} satisfies Meta<typeof MetadataWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OLS3: Story = {
  name: "OLS3",
  args: OLS3Args,
};

export const OLS4V1: Story = {
  name: "OLS4 V1",
  args: OLS4V1Args,
};

export const OLS4V2: Story = {
  name: "OLS4 V2",
  args: OLS4V2Args,
};

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const DefinedByAlsoAppearsInWidgets: Story = {
  args: DefinedByAlsoAppearsInWidgetsArgs,
};

export const HiddenTabs: Story = {
  args: HiddenTabsArgs,
};

export const TermAsLink: Story = {
  args: TermAsLinkArgs,
};

export const ShowComparisonInputField: Story = {
  name: "Comparison input field in hierarchy and graph tabs",
  args: {
    ...ShowComparisonInputFieldArgs,
    className: "ts4nfdi-metadata-style",
  },
};
