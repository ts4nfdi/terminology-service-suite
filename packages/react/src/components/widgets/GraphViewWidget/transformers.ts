import { HierarchyNode } from "../../../api/ontoportal/OntoPortalApi";
import { OlsGraphEdge, OlsGraphNode } from "../../../app/types";
import { JSTreeNode } from "../../../utils/olsApiTypes";
import {
  GraphData,
  GraphEntity,
  GraphRelation,
  SUBCLASS_OF_URI,
} from "./GraphModel";

export function olsRelationsToGraph(data: {
  nodes: OlsGraphNode[];
  edges: OlsGraphEdge[];
}): GraphData {
  return new GraphData(
    data.nodes.map((node) => ({ ...node })),
    data.edges.map((edge) => ({ ...edge })),
  );
}

export function olsTreeToGraph(nodes: JSTreeNode[]): GraphData {
  const entities = new Map<string, GraphEntity>();
  const edges = new Map<string, GraphRelation>();
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const childrenByParent = new Map<string, JSTreeNode[]>();
  for (const node of nodes) {
    childrenByParent.set(node.parent, [
      ...(childrenByParent.get(node.parent) ?? []),
      node,
    ]);
  }
  const queue = (childrenByParent.get("#") ?? []).map((node) => ({
    node,
    level: 1,
  }));
  const visited = new Set<string>();
  for (let index = 0; index < queue.length; index++) {
    const { node, level } = queue[index];
    if (visited.has(node.id)) continue;
    visited.add(node.id);
    if (!entities.has(node.iri)) {
      entities.set(node.iri, { iri: node.iri, label: node.text, level });
    }
    const parent = byId.get(node.parent);
    if (parent) {
      edges.set(`${node.iri}\n${parent.iri}`, {
        source: node.iri,
        target: parent.iri,
        uri: SUBCLASS_OF_URI,
      });
    }
    queue.push(
      ...(childrenByParent.get(node.id) ?? []).map((child) => ({
        node: child,
        level: level + 1,
      })),
    );
  }
  return new GraphData([...entities.values()], [...edges.values()]);
}

export function ontoPortalTreeToGraph(
  roots: HierarchyNode[],
  iri: string,
): GraphData {
  const nodes = new Map<string, GraphEntity>();
  const edges = new Map<string, GraphRelation>();
  function visit(node: HierarchyNode, path: Set<string>): boolean {
    if (path.has(node["@id"])) return false;
    const nextPath = new Set(path).add(node["@id"]);
    const children = (node.children ?? []).filter((child) =>
      visit(child, nextPath),
    );
    if (node["@id"] !== iri && children.length === 0) return false;
    nodes.set(node["@id"], { iri: node["@id"], label: node.prefLabel });
    for (const child of children) {
      edges.set(`${child["@id"]}\n${node["@id"]}`, {
        source: child["@id"],
        target: node["@id"],
        uri: SUBCLASS_OF_URI,
      });
    }
    return true;
  }
  for (const root of roots) visit(root, new Set());
  return new GraphData([...nodes.values()], [...edges.values()]);
}
