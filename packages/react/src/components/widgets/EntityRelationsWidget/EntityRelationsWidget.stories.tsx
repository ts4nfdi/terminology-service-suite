import type { Meta, StoryObj } from "@storybook/react-vite";
import { manuallyEmbedOnNavigate } from "../../../app/util";
import { EntityRelationsDescription } from "../../../app/widgetDescriptions";
import { EntityRelationsWidget } from "./EntityRelationsWidget";
import {
  EntityRelationsWidgetStoryArgs,
  EntityRelationsWidgetStoryArgTypes,
  SubEntityOfArgs,
} from "./EntityRelationsWidgetStories";

const meta = {
  title: "Additional Entity Metadata/EntityRelationsWidget",
  component: EntityRelationsWidget,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: manuallyEmbedOnNavigate,
      },
      description: {
        component: EntityRelationsDescription,
      },
    },
  },
  argTypes: EntityRelationsWidgetStoryArgTypes,
  args: EntityRelationsWidgetStoryArgs,
} satisfies Meta<typeof EntityRelationsWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SubEntityOf: Story = {
  args: SubEntityOfArgs,
};
