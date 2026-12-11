import type { Meta, StoryObj } from "@storybook/react-vite";
import { MathFormulaDescription } from "../../../../app/widgetDescriptions";
import { MathFormulaWidget } from "./MathFormulaWidget";
import {
  MathFormulaWidgetStoryArgs,
  MathFormulaWidgetStoryArgTypes,
  MathmoddbDefiningFormulaStoryArgs,
} from "./MathFormulaWidgetStories";

const meta = {
  title: "Entity Metadata/MathFormulaWidget",
  component: MathFormulaWidget,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: MathFormulaDescription,
      },
    },
  },
  argTypes: MathFormulaWidgetStoryArgTypes,
  args: MathFormulaWidgetStoryArgs,
} satisfies Meta<typeof MathFormulaWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const MathmoddbDefiningFormula: Story = {
  args: MathmoddbDefiningFormulaStoryArgs,
};
