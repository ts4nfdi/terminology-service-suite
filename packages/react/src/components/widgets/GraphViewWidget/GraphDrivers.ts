import { OlsEntityApi } from "../../../api/ols/OlsEntityApi";
import { OntoPortalApi } from "../../../api/ontoportal/OntoPortalApi";
import {
  GraphData,
  GraphDriver,
  GraphRequest,
  SUBCLASS_OF_URI,
} from "./GraphModel";
import {
  olsRelationsToGraph,
  olsTreeToGraph,
  ontoPortalTreeToGraph,
} from "./transformers";

export class OlsGraphDriver implements GraphDriver {
  constructor(private api: OlsEntityApi) {}

  async getGraph(request: GraphRequest): Promise<GraphData> {
    const { ontologyId, iri, parameter, mode } = request;
    const content = { ontologyId, termIri: iri };
    if (mode === "normal") {
      return olsRelationsToGraph(
        await this.api.getTermRelations(content, parameter),
      );
    }
    const graph = olsTreeToGraph(
      await this.api.getTermTree(
        content,
        { viewMode: "All", siblings: false },
        parameter,
      ),
    );
    if (mode === "rootWalk" || request.expand) return graph;
    const relations = olsRelationsToGraph(
      await this.api.getTermRelations(content, parameter),
    );
    const partEdges = relations.edges.filter(
      (edge) => edge.label === "has part",
    );
    const partNodes = relations.nodes.filter((node) =>
      partEdges.some(
        (edge) => edge.source === node.iri || edge.target === node.iri,
      ),
    );
    return new GraphData(
      [
        ...graph.nodes,
        ...partNodes.filter(
          (node) => !graph.nodes.some((existing) => existing.iri === node.iri),
        ),
      ],
      [...graph.edges, ...partEdges],
    );
  }
}

export class OntoPortalGraphDriver implements GraphDriver {
  constructor(private api: OntoPortalApi) {}

  async getGraph({
    ontologyId,
    iri,
    entityType = "class",
    parameter,
    mode,
    expand,
  }: GraphRequest): Promise<GraphData> {
    if (!iri) {
      const roots = await this.api.getRoots(ontologyId, entityType, parameter);
      return new GraphData(
        roots.map((node) => ({ iri: node["@id"], label: node.prefLabel })),
      );
    }
    const graph = ontoPortalTreeToGraph(
      await this.api.getTree(ontologyId, iri, entityType, parameter),
      iri,
    );
    if (mode !== "normal" && !expand) return graph;
    const parentEdges = graph.edges.filter((edge) => edge.source === iri);
    const children = await this.api.getChildren(
      ontologyId,
      iri,
      entityType,
      parameter,
    );
    return new GraphData(
      [
        ...graph.nodes.filter(
          (node) =>
            mode !== "normal" ||
            node.iri === iri ||
            parentEdges.some((edge) => edge.target === node.iri),
        ),
        ...children.map((node) => ({
          iri: node["@id"],
          label: node.prefLabel,
        })),
      ],
      [
        ...(mode === "normal" ? parentEdges : graph.edges),
        ...children.map((node) => ({
          source: node["@id"],
          target: iri,
          uri: SUBCLASS_OF_URI,
        })),
      ],
    );
  }
}

export function createGraphDriver(
  api: string,
  backendType = "ols",
  apiKey = "",
): GraphDriver {
  switch (backendType) {
    case "ols":
      return new OlsGraphDriver(new OlsEntityApi(api));
    case "ontoportal":
      return new OntoPortalGraphDriver(new OntoPortalApi(api, apiKey));
    default:
      throw Error(`Unsupported graph backend: ${backendType}`);
  }
}

const graphDriverIds = new WeakMap<GraphDriver, number>();
let nextGraphDriverId = 0;

export function getGraphDriverId(driver: GraphDriver): number {
  if (!graphDriverIds.has(driver))
    graphDriverIds.set(driver, ++nextGraphDriverId);
  return graphDriverIds.get(driver)!;
}
