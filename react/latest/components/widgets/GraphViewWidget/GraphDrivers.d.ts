import { OlsEntityApi } from '../../../api/ols/OlsEntityApi';
import { OntoPortalApi } from '../../../api/ontoportal/OntoPortalApi';
import { GraphData, GraphDriver, GraphRequest } from './GraphModel';
export declare class OlsGraphDriver implements GraphDriver {
    private api;
    constructor(api: OlsEntityApi);
    getGraph(request: GraphRequest): Promise<GraphData>;
}
export declare class OntoPortalGraphDriver implements GraphDriver {
    private api;
    constructor(api: OntoPortalApi);
    getGraph({ ontologyId, iri, parameter, mode, expand, }: GraphRequest): Promise<GraphData>;
}
export declare function createGraphDriver(api: string, backendType?: string, apiKey?: string): GraphDriver;
export declare function getGraphDriverId(driver: GraphDriver): number;
