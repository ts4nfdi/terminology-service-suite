import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  TitleWidget,
  TitleWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import { TitleDescription } from "@ts4nfdi/terminology-service-suite/src/app/widgetDescriptions";
import {
  DefiningOntologyUnavailableArgs,
  IncorrectIriWithoutDefaultValueArgs,
  OntologyTitleArgs,
  OntologyTitleCustomLinkArgs,
  OntologyTitleCustomOnNavigateArgs,
  SelectingDefiningOntologyArgs,
  TitleWidgetDefaultArgs,
  TitleWidgetStoryArgs,
  TitleWidgetStoryArgTypes,
  TitleWidgetWithTitleTextArgs,
  WithoutStylesArgs,
  WithStylesArgs,
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/MetadataWidget/TitleWidget/TitleWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}
// @ts-ignore
const meta: Meta<TitleWidgetProps> = {
  title: "Entity Metadata/TitleWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: TitleDescription,
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: TitleWidgetProps) => {
    const num = getIncNum();

    return `
<div id="title_widget_container_${num}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createTitle(
    {
        iri:"${args.iri}",
        ontologyId:"${args.ontologyId}",
        api:"${args.api}",
        titleText:"${args.titleText}",
        thingType:"${args.thingType}",
        parameter:"${args.parameter}",
        useLegacy:"${args.useLegacy}",
        defaultValue:"${args.defaultValue}",
        className:"${args.className}",
        onNavigateTo:${args.onNavigateTo},
        href:"${args.href}",
    },
    document.querySelector('#title_widget_container_${num}')
)
</script>
        `;
  },
  argTypes: TitleWidgetStoryArgTypes,
  args: TitleWidgetStoryArgs,
} satisfies Meta<typeof TitleWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TitleWidgetDefault: Story = {
  args: TitleWidgetDefaultArgs,
};

export const OntologyTitle: Story = {
  args: OntologyTitleArgs,
};

export const SelectingDefiningOntology: Story = {
  args: SelectingDefiningOntologyArgs,
};

export const TitleWidgetWithTitleText: Story = {
  args: TitleWidgetWithTitleTextArgs,
};

export const IncorrectIriWithDefaultValue: Story = {
  args: IncorrectIriWithoutDefaultValueArgs,
};

export const IncorrectIriWithoutDefaultValue: Story = {
  args: IncorrectIriWithoutDefaultValueArgs,
};

export const DefiningOntologyUnavailable: Story = {
  args: DefiningOntologyUnavailableArgs,
};

export const WithStyles: Story = {
  args: WithStylesArgs,
};

export const WithoutStyles: Story = {
  args: WithoutStylesArgs,
};

export const OntologyTitleCustomOnNavigate: Story = {
  args: OntologyTitleCustomOnNavigateArgs,
};

export const OntologyTitleCustomLink: Story = {
  args: OntologyTitleCustomLinkArgs,
};
