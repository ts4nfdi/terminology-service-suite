import { GraphData, GraphDriver, GraphRequest } from './GraphModel';
export type GraphFetchData = {
    termRelations: GraphData;
    targetTermRelations?: GraphData;
};
export type VisGraphData = GraphData;
export type GraphFetchFunctionInput = Omit<GraphRequest, "mode"> & {
    driver: GraphDriver;
    targetIri?: string;
    dbClicked?: boolean;
};
