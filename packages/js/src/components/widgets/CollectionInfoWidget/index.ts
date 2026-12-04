import { createCollectionInfo } from "./CollectionInfoWidget";

(window as any)["ts4nfdiWidgets"] = {
  ...(window as any)["ts4nfdiWidgets"],
  createCollectionInfo,
};

export { createCollectionInfo };
