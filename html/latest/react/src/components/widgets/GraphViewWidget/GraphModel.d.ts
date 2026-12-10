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
export declare const SUBCLASS_OF_URI = "http://www.w3.org/2000/01/rdf-schema#subClassOf";
export declare const SUBCLASS_OF_URIS: string[];
export declare class GraphData {
    nodes: GraphEntity[];
    edges: GraphRelation[];
    constructor(nodes?: GraphEntity[], edges?: GraphRelation[]);
}
export type GraphRequest = {
    ontologyId: string;
    iri: string;
    mode: "normal" | "rootWalk" | "hierarchy";
    expand?: boolean;
    parameter?: string;
};
export interface GraphDriver {
    getGraph(request: GraphRequest): Promise<GraphData>;
}
