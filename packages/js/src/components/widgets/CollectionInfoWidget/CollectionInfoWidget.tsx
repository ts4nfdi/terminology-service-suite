import { CollectionInfoWidgetProps } from "@ts4nfdi/terminology-service-suite/src";
import { WrappedCollectionInfoWidget } from "@ts4nfdi/terminology-service-suite/src/components/widgets/CollectionInfoWidget/CollectionInfoWidget";
import { createRoot, Root } from "react-dom/client";

const roots = new WeakMap<Element, Root>();

function createCollectionInfo(
  props: CollectionInfoWidgetProps,
  container: any,
) {
  let root = roots.get(container);
  if (!root) {
    root = createRoot(container);
    roots.set(container, root);
  }
  root.render(<WrappedCollectionInfoWidget {...props} />);
}

export { createCollectionInfo };
