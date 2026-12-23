import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  EntityInfoWidget,
  EntityInfoWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { EntityInfoDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
import {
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
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/EntityInfoWidget/EntityInfoWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}

// @ts-ignore
const meta: Meta<EntityInfoWidgetProps> = {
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
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: EntityInfoWidgetProps) => {
    // return `<div>${label}</div>`;
    const num = getIncNum();

    return `        
<div id="entity_info_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityInfo(
    {
        api:"${args.api}",
        iri:"${args.iri}",
        ontologyId:"${args.ontologyId}",
        hasTitle:${args.hasTitle},
        entityType:"${args.entityType}",
        parameter:"${args.parameter}",
        useLegacy:${args.useLegacy},
        showBadges:${args.showBadges},
        onNavigateToEntity:${args.onNavigateToEntity},
        onNavigateToOntology:${args.onNavigateToOntology},
        onNavigateToDisambiguate:${args.onNavigateToDisambiguate},
        hiddenSections:${JSON.stringify(args.hiddenSections ?? [])},
        rightColumnSections:${JSON.stringify(args.rightColumnSections ?? [])}
    },
    document.querySelector('#entity_info_widget_container_${num}')
)
</script>
        `;
  },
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
};

export const InfoWidgetRightColumnSections: Story = {
  args: InfoWidgetRightColumnSectionsArgs,
};
