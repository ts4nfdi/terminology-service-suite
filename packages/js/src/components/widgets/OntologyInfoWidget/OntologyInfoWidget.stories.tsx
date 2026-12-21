import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  OntologyInfoWidget,
  OntologyInfoWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { OntologyInfoDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
import {
  NavigateToEBIPageArgs,
  OntologyInfoHiddenSectionsArgs,
  OntologyInfoRightColumnSectionsArgs,
  OntologyInfoUberonHiddenSectionsArgs,
  OntologyInfoWidget1Args,
  OntologyInfoWidget2Args,
  OntologyInfoWidgetOhdab,
  OntologyInfoWidgetOLS4APIArgs,
  OntologyInfoWidgetStoryArgs,
  OntologyInfoWidgetStoryArgTypes,
  OntologyInfoWidgetUberon,
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/OntologyInfoWidget/OntologyInfoWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}
// @ts-ignore
const meta: Meta<OntologyInfoWidgetProps> = {
  title: "Ontology Metadata/OntologyInfoWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: OntologyInfoDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: OntologyInfoWidgetProps) => {
    const num = getIncNum();

    return `
<div id="ontology_info_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createOntologyInfo(
    {
        ontologyId:"${args.ontologyId}",
        api:"${args.api}",
        parameter:"${args.parameter}",
        useLegacy:${args.useLegacy},
        hasTitle:${args.hasTitle},
        showBadges:${args.showBadges},
        width:${args.width},
        onNavigateToEntity:${args.onNavigateToEntity},
        onNavigateToOntology:${args.onNavigateToOntology},
        onNavigateToDisambiguate:${args.onNavigateToDisambiguate},
        hiddenSections:${JSON.stringify(args.hiddenSections ?? [])},
        rightColumnSections:${JSON.stringify(args.rightColumnSections ?? [])},
        className:${args.className}
    },
    document.querySelector('#ontology_info_widget_container_${num}')
)
</script>
        `;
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
};

export const OntologyInfoOhdab: Story = {
  args: OntologyInfoWidgetOhdab,
};

export const OntologyInfoHiddenSections: Story = {
  args: OntologyInfoHiddenSectionsArgs,
};

export const OntologyInfoUberonHiddenSections: Story = {
  args: OntologyInfoUberonHiddenSectionsArgs,
};

export const OntologyInfoRightColumnSections: Story = {
  args: OntologyInfoRightColumnSectionsArgs,
};
