import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  GraphViewWidget,
  GraphViewWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { GraphViewDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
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
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/GraphViewWidget/GraphViewWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}
// @ts-ignore
const meta: Meta<GraphViewWidgetProps> = {
  title: "Hierarchy and Graph/GraphViewWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: GraphViewDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain HTML string!
  render: (args: GraphViewWidgetProps) => {
    const num = getIncNum();

    return `
<div id="graph_view_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createGraphView(
    {
        iri:"${args.iri}",
        ontologyId:"${args.ontologyId}",
        api:"${args.api}",
        backendType: ${JSON.stringify(args.backendType)},
        apiKey: ${JSON.stringify(args.apiKey)},
        rootWalk: ${args.rootWalk},
        className:${args.className},
        hierarchy: ${args.hierarchy},
        targetIri: ${JSON.stringify(args.targetIri)},
        onNodeClick: ${args.onNodeClick},
        edgeLabel: ${JSON.stringify(args.edgeLabel)},
        parameter: "${args.parameter}",
        hideLegend: ${args.hideLegend},
        stopFullWidth: ${args.stopFullWidth}
    },
    document.querySelector('#graph_view_widget_container_${num}')
)
</script>
        `;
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
