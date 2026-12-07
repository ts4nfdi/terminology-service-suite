import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../../../app/util";
import { HierarchyDescription } from "../../../../../app/widgetDescriptions";
import { HierarchyWidget } from "./HierarchyWidget";
import {
  ClassHierarchyArgs,
  CompareHierarchiesArgs,
  CompareHierarchiesGermanArgs,
  CompareHierarchiesSubEntityArgs,
  HierarchyWidgetStoryArgs,
  HierarchyWidgetStoryArgTypes,
  IncludeObsoleteEntitiesArgs,
  IndividualHierarchyArgs,
  IndividualRootsArgs,
  LargeHierarchyArgs,
  OLS3HierarchyArgs,
  OLSGermanArgs,
  OntoportalHierarchyArgs,
  PreferredRootsArgs,
  PropertyRootsArgs,
  SagePubHierarchyArgs,
  SkosHierarchyArgs,
  SkosmosAgrovocGermanArgs,
} from "./HierarchyWidgetStories";

const meta = {
  title: "Hierarchy and Graph/HierarchyWidget",
  component: HierarchyWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: HierarchyDescription,
      },
    },
  },
  argTypes: HierarchyWidgetStoryArgTypes,
  args: HierarchyWidgetStoryArgs,
} satisfies Meta<typeof HierarchyWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ClassHierarchy: Story = {
  args: ClassHierarchyArgs,
};

export const IndividualHierarchy: Story = {
  args: IndividualHierarchyArgs,
};

export const PreferredRoots: Story = {
  args: PreferredRootsArgs,
};

export const IncludeObsoleteEntities: Story = {
  args: IncludeObsoleteEntitiesArgs,
};

export const PropertyRoots: Story = {
  args: PropertyRootsArgs,
};

export const IndividualRoots: Story = {
  args: IndividualRootsArgs,
};

export const LargeHierarchy: Story = {
  args: LargeHierarchyArgs,
};

export const SkosHierarchy: Story = {
  args: SkosHierarchyArgs,
};

export const SagePubHierarchy: Story = {
  args: SagePubHierarchyArgs,
};

export const OntoportalHierarchy: Story = {
  args: OntoportalHierarchyArgs,
};

export const OLS3Hierarchy: Story = {
  args: OLS3HierarchyArgs,
};

export const OLSGerman: Story = {
  args: OLSGermanArgs,
};

export const SkosmosAgrovocGerman: Story = {
  args: SkosmosAgrovocGermanArgs,
};

export const CompareHierarchies: Story = {
  args: CompareHierarchiesArgs,
};

export const CompareHierarchiesGerman: Story = {
  args: CompareHierarchiesGermanArgs,
};

export const CompareHierarchiesSubEntity: Story = {
  args: CompareHierarchiesSubEntityArgs,
};
