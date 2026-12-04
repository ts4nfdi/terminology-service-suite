import { EntityTypeName } from "../../../model/ModelTypeCheck";

export type GraphEntity = {
  iri?: string;
  label?: string;
  level?: number;
};

export type GraphRelation = {
  source?: string;
  target?: string;
  uri?: string;
  label?: string;
};

export const SUBCLASS_OF_URI =
  "http://www.w3.org/2000/01/rdf-schema#subClassOf";
export const SUBCLASS_OF_URIS = [
  SUBCLASS_OF_URI,
  "hierarchicalParent",
  "directParent",
];

export class GraphData {
  constructor(
    public nodes: GraphEntity[] = [],
    public edges: GraphRelation[] = [],
  ) {}
}

export type GraphRequest = {
  ontologyId: string;
  iri: string;
  mode: "normal" | "rootWalk" | "hierarchy";
  expand?: boolean;
  entityType?: EntityTypeName;
  parameter?: string;
};

export interface GraphDriver {
  getGraph(request: GraphRequest): Promise<GraphData>;
}
