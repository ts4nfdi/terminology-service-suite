import type { Meta, StoryObj } from "@storybook/react-vite";
import { GraphViewDescription } from "../../../app/widgetDescriptions";
import { GraphViewWidget } from "./GraphViewWidget";
import {
  AgroPortalComparisonArgs,
  BioPortalGraphArgs,
  BiodivPortalComplexComparisonArgs,
  ChebiCaffeineHierarchyArgs,
  ChebiCaffeineHierarchyWithComparisonArgs,
  ChebiIonAndIonRadicalWithComparisonArgs,
  ChebiIonArgs,
  ChebiIonComparisonArgs,
  ChebiIonRootWalkArgs,
  ChebiWaterArgs,
  ChebiWaterRootWalkArgs,
  GraphViewWidgetStoryArgTypes,
  GraphViewWidgetStoryArgs,
  GraphWithGermanLabelArgs,
  GraphWithGermanLabelWithComparisonArgs,
  WithOnNodeDoubleClickCallbackArgs,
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

export const ChebiIonComparison: Story = {
  args: ChebiIonComparisonArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};
export const ChebiIonRootWalk: Story = {
  args: ChebiIonRootWalkArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const ChebiWater: Story = {
  args: ChebiWaterArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const ChebiWaterRootWalk: Story = {
  args: ChebiWaterRootWalkArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const ChebiCaffeineHierarchy: Story = {
  args: ChebiCaffeineHierarchyArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const WithOnNodeDoubleClickCallback: Story = {
  args: WithOnNodeDoubleClickCallbackArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const ChebiCaffeineHierarchyWithComparison: Story = {
  args: ChebiCaffeineHierarchyWithComparisonArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const ChebiIonAndIonRadicalWithComparison: Story = {
  args: ChebiIonAndIonRadicalWithComparisonArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const GraphWithGermanLabel: Story = {
  args: GraphWithGermanLabelArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const GraphWithGermanLabelWithComparison: Story = {
  args: GraphWithGermanLabelWithComparisonArgs,
  parameters: {
    docs: {
      disable: true,
    },
  },
};

export const OntoPortal: Story = {
  name: "BioPortal Hierarchy",
  args: BioPortalGraphArgs,
};

export const BiodivPortalHierarchy: Story = {
  name: "BiodivPortal Hierarchy",
  args: { ...BioPortalGraphArgs, rootWalk: true, hierarchy: true },
};

export const AgroPortalComplexComparison: Story = {
  name: "AgroPortal Comparison",
  args: AgroPortalComparisonArgs,
};

export const BiodivPortalComplexComparison: Story = {
  name: "BiodivPortal Complex Comparison",
  args: BiodivPortalComplexComparisonArgs,
};
