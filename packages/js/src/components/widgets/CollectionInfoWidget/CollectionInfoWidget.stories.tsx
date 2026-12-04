import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  CollectionInfoWidget,
  CollectionInfoWidgetProps,
} from "@ts4nfdi/terminology-service-suite/src";
import {
  CollectionInfoWidgetErrorArgs,
  CollectionInfoWidgetPrivateArgs,
  CollectionInfoWidgetStoryArgs,
  CollectionInfoWidgetStoryArgTypes,
} from "@ts4nfdi/terminology-service-suite/src/components/widgets/CollectionInfoWidget/CollectionInfoWidgetStories";
import "./index";

let counter = 0;

function getIncNum() {
  return counter++;
}

// @ts-ignore
const meta: Meta<CollectionInfoWidgetProps> = {
  title: "API Gateway/CollectionInfoWidget",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Displays metadata, statistics, and included terminologies for a TS4NFDI collection.",
      },
    },
  },
  //@ts-expect-error: You can either use a function to create DOM elements or use a plain html string!
  render: (args: CollectionInfoWidgetProps) => {
    const num = getIncNum();
    /**
     * A function cannot be written into the HTML string, because it may use
     * variables that do not exist on the page. It is passed through window.
     */
    (window as any)[`selectionChangedEvent_${num}`] = args.onViewDetails;
    return `
  <div id="CollectionInfo_widget_container_${num}"></div>
  
  <script type="text/javascript">
  window['ts4nfdiWidgets'].createCollectionInfo(
    {
        collectionId:"${args.collectionId}",
        detailsHref:"${args.detailsHref}",
        className:"${args.className ?? ""}",
    },
    document.querySelector('#CollectionInfo_widget_container_${num}')
  )
  </script>
        `;
  },
  argTypes: CollectionInfoWidgetStoryArgTypes,
  args: CollectionInfoWidgetStoryArgs,
} satisfies Meta<typeof CollectionInfoWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CollectionInfoWidgetPrivate: Story = {
  name: "Private Collection",
  args: CollectionInfoWidgetPrivateArgs,
};

export const CollectionInfoWidgetError: Story = {
  name: "Error",
  args: CollectionInfoWidgetErrorArgs,
};
