import { HierarchyNode } from '../../../api/ontoportal/OntoPortalApi';
import { OlsGraphEdge, OlsGraphNode } from '../../../app/types';
import { JSTreeNode } from '../../../utils/olsApiTypes';
import { GraphData } from './GraphModel';
export declare function olsRelationsToGraph(data: {
    nodes: OlsGraphNode[];
    edges: OlsGraphEdge[];
}): GraphData;
export declare function olsTreeToGraph(nodes: JSTreeNode[]): GraphData;
export declare function ontoPortalTreeToGraph(roots: HierarchyNode[], iri: string): GraphData;
