import { GraphRequest } from "./GraphModel";
import { GraphFetchData, GraphFetchFunctionInput } from "./types";

export async function fetchGraphData(
  props: GraphFetchFunctionInput,
  mode: GraphRequest["mode"],
): Promise<GraphFetchData> {
  const request = {
    ontologyId: props.ontologyId,
    iri: props.iri,
    parameter: props.parameter,
    entityType: props.entityType,
    mode,
    expand: props.dbClicked,
  };
  const termRelations = await props.driver.getGraph(request);
  const targetTermRelations =
    props.targetIri && !props.dbClicked
      ? await props.driver.getGraph({ ...request, iri: props.targetIri })
      : undefined;
  return { termRelations, targetTermRelations };
}
