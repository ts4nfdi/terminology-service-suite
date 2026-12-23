import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  EntityRelationsWidget,
  EntityRelationsWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { EntityRelationsDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
import {
  AllValuesFromArgs,
  AxiomsArgs,
  DifferentFromArgs,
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
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/EntityRelationsWidget/EntityRelationsWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}
// @ts-ignore
const meta: Meta<EntityRelationsWidgetProps> = {
  title: "Additional Entity Metadata/EntityRelationsWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: EntityRelationsDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: EntityRelationsWidgetProps) => {
    const num = getIncNum();

    return `
<div id="autocomplete_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityRelations(
    {
        api:"${args.api}",
        entityType:"${args.entityType}",
        ontologyId:"${args.ontologyId}",
        iri:"${args.iri}",
        hasTitle:${args.hasTitle},
        showBadges:${args.showBadges},
        parameter:"${args.parameter}",
        onNavigateToEntity:${args.onNavigateToEntity},
        onNavigateToOntology:${args.onNavigateToOntology},
        onNavigateToDisambiguate:${args.onNavigateToDisambiguate},
        hiddenSections:${JSON.stringify(args.hiddenSections ?? [])},
        rightColumnSections:${JSON.stringify(args.rightColumnSections ?? [])}
    },
    document.querySelector('#autocomplete_widget_container_${num}')
)
</script>
        `;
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
};

export const RightColumnSections: Story = {
  args: RightColumnSectionsArgs,
};
