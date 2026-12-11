import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataContentWidget } from "./DataContentWidget";
import {
  DataContentCollectionWithoutPropertiesArgs,
  DataContentFAIRagroCollectionArgs,
  DataContentWidgetStoryArgs,
  DataContentWidgetStoryArgTypes,
} from "./DataContentWidgetStories";

const meta = {
  title: "Terminology Service/DataContentWidget/Use Cases",
  tags: ["!autodocs"],
  parameters: {
    layout: "centered",
  },
  component: DataContentWidget,
  argTypes: DataContentWidgetStoryArgTypes,
  args: DataContentWidgetStoryArgs,
} satisfies Meta<typeof DataContentWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DataContentFAIRagroCollection: Story = {
  name: "FAIRagro Collection",
  args: DataContentFAIRagroCollectionArgs,
};

export const DataContentCollectionWithoutProperties: Story = {
  name: "Collection without properties",
  args: DataContentCollectionWithoutPropertiesArgs,
};
