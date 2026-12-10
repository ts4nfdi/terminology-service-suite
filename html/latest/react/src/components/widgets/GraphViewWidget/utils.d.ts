import { GraphRequest } from './GraphModel';
import { GraphFetchData, GraphFetchFunctionInput } from './types';
export declare function fetchGraphData(props: GraphFetchFunctionInput, mode: GraphRequest["mode"]): Promise<GraphFetchData>;
