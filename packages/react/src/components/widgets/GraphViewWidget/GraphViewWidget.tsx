"use client";

import { EuiProvider } from "@elastic/eui";
import { useEffect, useMemo, useRef, useState } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "react-query";
import { DataSet } from "vis-data";
import { Network } from "vis-network";
import { GraphViewWidgetProps } from "../../../app";
import "../../../style/ts4nfdiStyles/ts4nfdiGraphStyle.css";
import {
  GraphEdge,
  graphNetworkConfig,
  GraphNode,
  hierarchicalConfig,
} from "./GraphConfigs";
import { createGraphDriver, getGraphDriverId } from "./GraphDrivers";
import { GraphEntity, GraphRelation, SUBCLASS_OF_URIS } from "./GraphModel";
import { GraphViewPresentation } from "./GraphViewPresentation";
import { GraphFetchData, VisGraphData } from "./types";
import { fetchGraphData } from "./utils";

const HAS_PART_EDGE_LABEL = "has part";

function GraphViewWidget(props: GraphViewWidgetProps): React.JSX.Element {
  const {
    api,
    backendType,
    apiKey,
    entityType,
    graphDriver,
    iri,
    ontologyId,
    rootWalk,
    className,
    hierarchy,
    edgeLabel,
    onNodeClick,
    onNavigateTo,
    parameter,
    stopFullWidth,
    hideLegend,
  } = props;

  const driver = useMemo(
    () => graphDriver ?? createGraphDriver(api, backendType, apiKey),
    [graphDriver, api, backendType, apiKey],
  );
  const apiKeyMissing =
    backendType === "ontoportal" && !graphDriver && !apiKey?.trim();

  const [selectedIri, setSelectedIri] = useState(iri);
  const [firstLoad, setFirstLoad] = useState(true);
  const [graphDataIsCalculated, setGraphDataIsCalculated] = useState(false);
  const [dbclicked, setDbclicked] = useState(false);

  // needed for useQuery. without it the graph won't get updated on switching berween rootWalk=true and false.
  const [counter, setCounter] = useState(Math.floor(Math.random() * 100));

  // for downloading the graph data as json.
  const [graphRawData, setGraphRawData] = useState<VisGraphData>({
    nodes: [],
    edges: [],
  });

  // track the node that is clicked
  const [clickedNodeIri, setClickedNodeIri] = useState<string>("");

  // track the doubleClicked node color to set for new expanded nodes
  const [dbClickedColor, setDbClickedColor] = useState<{
    bgColor: "";
    color: "";
  }>({ bgColor: "", color: "" });

  const [showNodeNotSelectedMessage, setShowNodeNotSelectedMessage] =
    useState<boolean>(false);
  const [showNothingToAddMessage, setShowNothingToAddMessage] =
    useState<boolean>(false);

  const [targetIri, setTargetIri] = useState<string>(props.targetIri ?? "");
  const [sourceLabel, setSourceLabel] = useState<string>(""); // main node label
  const [targetLabel, setTargetLabel] = useState<string>(""); // target node label (comparison)

  const subClassEdgeLabel =
    !edgeLabel || edgeLabel === "undefined" ? "is a" : edgeLabel;
  const onNodeClickCallbackIdProvided =
    typeof onNodeClick === "function" &&
    !onNodeClick.name.includes("actionHandler");

  const sourceNodeBgColor = "#139ec4";
  const exclusiveToTargetIriColor = "#708238";
  const targetNodeBgColor = "#00a86b";
  const commonNodesBgColor = "#ff991c";
  const nodeTextColor = "white";
  const { data, isLoading, isError, error } = useQuery(
    [
      "termGraph",
      getGraphDriverId(driver),
      iri,
      selectedIri,
      targetIri,
      ontologyId,
      entityType,
      parameter,
      rootWalk,
      hierarchy,
      subClassEdgeLabel,
      dbclicked,
      counter,
    ],
    async () => {
      if (firstLoad || dbclicked) {
        return fetchGraphData(
          {
            driver,
            iri: dbclicked ? selectedIri : iri,
            ontologyId,
            targetIri,
            dbClicked: dbclicked,
            parameter,
            entityType,
          },
          rootWalk ? (hierarchy ? "hierarchy" : "rootWalk") : "normal",
        );
      }
    },
    { enabled: !apiKeyMissing },
  );

  const nodes = useRef(new DataSet([]));
  const edges = useRef(new DataSet([]));
  const graphNetwork = useRef({});
  const container = useRef(null);
  // kep a map between a node iri and it's color to avoid recalculating the color in case the node is removed and added again by the user
  const nodeColorMap = useRef<Map<string, string>>(new Map());

  if (hierarchy) {
    graphNetworkConfig["layout"]["hierarchical"] = hierarchicalConfig;
  }

  if (!apiKeyMissing && data && (firstLoad || dbclicked)) {
    let gDataForDownload: VisGraphData = { ...graphRawData };
    const gData: VisGraphData = { nodes: [], edges: [] };
    gData.nodes = addTermRelationsNodesToGraph(data);
    gData.edges = addTermRelationsEdgesToGraph(data).map((edge) =>
      rootWalk && SUBCLASS_OF_URIS.includes(edge.uri ?? "")
        ? { ...edge, label: subClassEdgeLabel }
        : edge,
    );

    if (firstLoad) {
      gDataForDownload = { nodes: [], edges: [] };
      setFirstLoad(false);
    }
    if (dbclicked) {
      setDbclicked(false);
    }
    setGraphRawData({
      nodes: [...gDataForDownload.nodes, ...(gData?.nodes ?? [])],
      edges: [...gDataForDownload.edges, ...(gData?.edges ?? [])],
    });
    setGraphDataIsCalculated(true);
  }

  function addTermRelationsNodesToGraph(graphData: GraphFetchData) {
    let originalNodeCount = nodes.current.length;
    for (let n of graphData.termRelations?.nodes ?? []) {
      addNewNodeToGraph(n);
    }
    let exclusiveTotargetIriNodes = [];
    if (graphData.targetTermRelations) {
      for (let sn of graphData.targetTermRelations.nodes) {
        if (
          graphData?.termRelations?.nodes.find(
            (n: GraphEntity) => n.iri === sn.iri,
          )
        ) {
          addNewNodeToGraph(sn, true);
        } else {
          exclusiveTotargetIriNodes.push(sn);
        }
      }
      for (let n of exclusiveTotargetIriNodes) {
        addNewNodeToGraph(n, false, exclusiveToTargetIriColor, nodeTextColor);
      }
    }
    if (originalNodeCount === nodes.current.length) {
      setShowNothingToAddMessage(true);
    }
    return [
      ...(graphData.termRelations?.nodes ?? []),
      ...exclusiveTotargetIriNodes,
    ];
  }

  function addTermRelationsEdgesToGraph(graphData: GraphFetchData) {
    for (let e of graphData.termRelations?.edges ?? []) {
      if (!SUBCLASS_OF_URIS.includes(e.uri ?? "")) {
        addNewEdgeToGraph(e, e.label);
        continue;
      }
      addNewEdgeToGraph(e);
    }
    let targetEdges = [];
    if (graphData.targetTermRelations?.edges) {
      for (let se of graphData.targetTermRelations.edges) {
        if (
          !graphData.termRelations?.edges.find(
            (e: GraphRelation) =>
              e.source === se.source && e.target === se.target,
          )
        ) {
          addNewEdgeToGraph(
            se,
            SUBCLASS_OF_URIS.includes(se.uri ?? "")
              ? subClassEdgeLabel
              : se.label,
          );
          targetEdges.push(se);
        }
      }
    }
    return [...(graphData.termRelations?.edges ?? []), ...targetEdges];
  }

  function addNewNodeToGraph(
    node: GraphEntity,
    isCommon = false,
    bgColor = "",
    color = "",
  ) {
    let gNode = new GraphNode((node = node));
    if (bgColor && color) {
      // if these colors exist, we are rendering the target iri for comparison. so color has to be different from the
      // default node color.
      gNode = new GraphNode(
        (node = node),
        exclusiveToTargetIriColor,
        nodeTextColor,
      );
    }
    //@ts-ignore
    if (!nodes.current.get(gNode.id)) {
      if (gNode.id === iri) {
        setSourceLabel(gNode.label ?? "");
        gNode.color.background = sourceNodeBgColor;
        gNode.font.color = nodeTextColor;
      } else if (targetIri && gNode.id === targetIri) {
        setTargetLabel(gNode.label ?? "");
        gNode.color.background = targetNodeBgColor;
        gNode.font.color = nodeTextColor;
      } else if (nodeColorMap.current.get(gNode.id!)) {
        gNode.color.background = nodeColorMap.current.get(gNode.id!)!;
      } else if (
        dbclicked &&
        dbClickedColor.bgColor &&
        dbClickedColor.bgColor !== sourceNodeBgColor
      ) {
        gNode.color.background = dbClickedColor.bgColor;
        gNode.font.color = nodeTextColor;
      }
      nodeColorMap.current.set(gNode.id ?? "", gNode.color.background);
      //@ts-ignore
      nodes.current.add(gNode);
    } else if (isCommon && gNode.id !== iri && gNode.id !== targetIri) {
      gNode = new GraphNode((node = node), commonNodesBgColor);
      //@ts-ignore
      nodes.current.remove(gNode.id);
      nodeColorMap.current.set(gNode.id ?? "", gNode.color.background);
      //@ts-ignore
      nodes.current.add(gNode);
    }
  }

  function addNewEdgeToGraph(edge: GraphRelation, label = subClassEdgeLabel) {
    let gEdge = new GraphEdge((edge = edge), label);
    let dashed =
      SUBCLASS_OF_URIS.includes(edge.uri ?? "") || rootWalk ? false : true;
    gEdge.dashes = dashed;
    //@ts-ignore
    if (!edges.current.get(gEdge.id)) {
      if (gEdge.id?.includes(iri) && rootWalk) {
        //@ts-ignore
        gEdge.color.color = "black";
      }
      //@ts-ignore
      edges.current.add(gEdge);
    }
  }

  function downloadGraphData() {
    const jsonString = JSON.stringify(graphRawData, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `graphData_${ontologyId}_${iri}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function reset() {
    nodes.current.clear();
    edges.current.clear();
    setSelectedIri(iri);
    setFirstLoad(true);
    setDbclicked(false);
    setCounter(counter + 1);
  }

  function removeNodeFromGraph() {
    if (!clickedNodeIri) {
      setShowNodeNotSelectedMessage(true);
      setTimeout(() => {
        setShowNodeNotSelectedMessage(false);
      }, 3000);
    } else {
      let incommingEdgesSources: string[] = [];
      let outgoingEdgesSources: string[] = [];
      edges.current.forEach((item: GraphEdge, _) => {
        if (item.label === HAS_PART_EDGE_LABEL) {
          return;
        }
        if (item.to === clickedNodeIri) {
          incommingEdgesSources.push(item.from!);
        } else if (item.from === clickedNodeIri) {
          outgoingEdgesSources.push(item.to!);
        }
      });
      for (let source of incommingEdgesSources) {
        for (let target of outgoingEdgesSources) {
          let newEdge = {
            source: source,
            target: target,
            label: subClassEdgeLabel,
            uri: SUBCLASS_OF_URIS[0],
          };
          addNewEdgeToGraph(newEdge);
        }
      }
      nodes.current.remove(clickedNodeIri);

      //@ts-ignore
      graphNetwork.current.setOptions({ physics: true });
      //@ts-ignore
      setTimeout(() => {
        //@ts-ignore
        graphNetwork.current.setOptions({ physics: false });
      }, 4000);
    }
  }

  useEffect(() => {
    if (!graphDataIsCalculated) {
      return;
    }
    let graphData = { nodes: nodes.current, edges: edges.current };
    let config = JSON.parse(JSON.stringify(graphNetworkConfig));
    graphNetwork.current = new Network(
      //@ts-ignore
      container.current,
      graphData,
      config,
    );

    // Stop physics after the initial layout so users can freely move nodes
    //@ts-ignore
    setTimeout(() => {
      //@ts-ignore
      graphNetwork.current.setOptions({ physics: false });
    }, 4000);
  }, [counter, graphDataIsCalculated]);

  useEffect(() => {
    if (graphNetwork.current && graphDataIsCalculated) {
      //@ts-ignore
      graphNetwork.current.on("click", function (params) {
        if (params.nodes.length > 0) {
          setClickedNodeIri(params.nodes[0]);
        } else {
          setClickedNodeIri("");
        }
      });
      //@ts-ignore
      graphNetwork.current.on("doubleClick", function (params) {
        if (params.nodes.length > 0) {
          let nodeIri = params.nodes[0];
          setDbClickedColor({
            //@ts-ignore
            bgColor: nodes.current.get(nodeIri)?.color?.background,
            //@ts-ignore
            color: nodes.current.get(nodeIri)?.font?.color,
          });
          setSelectedIri(nodeIri);
          if (onNodeClickCallbackIdProvided) {
            onNodeClick(nodeIri);
          } else {
            setDbclicked(true);
          }
        }
      });
    }
  }, [graphNetwork.current]);

  useEffect(() => {
    if (targetIri !== (props.targetIri ?? "")) {
      setGraphDataIsCalculated(false);
      //@ts-ignore
      (graphNetwork.current as Network).destroy?.();
      nodes.current.clear();
      edges.current.clear();
      setTargetIri(props.targetIri ?? "");
      setFirstLoad(true);
      setCounter(counter + 1);
    }
  }, [props.targetIri]);

  useEffect(() => {
    if (props.iri && selectedIri !== props.iri) {
      setGraphDataIsCalculated(false);
      //@ts-ignore
      (graphNetwork.current as Network).destroy?.();
      nodes.current.clear();
      edges.current.clear();
      setSelectedIri(props.iri);
      setFirstLoad(true);
      setCounter(counter + 1);
    }
  }, [props.iri]);

  useEffect(() => {
    graphNetworkConfig["layout"]["hierarchical"] = hierarchy
      ? hierarchicalConfig
      : { enabled: false };
    if (graphDataIsCalculated) {
      (graphNetwork.current as Network).destroy();
    }
    nodes.current.clear();
    edges.current.clear();
    setGraphDataIsCalculated(false);
    setSelectedIri(iri);
    setFirstLoad(true);
    setDbclicked(false);
    setCounter((value) => value + 1);
  }, [
    driver,
    ontologyId,
    entityType,
    parameter,
    rootWalk,
    hierarchy,
    subClassEdgeLabel,
  ]);

  useEffect(() => {
    if (!dbclicked) {
      return;
    }
    //@ts-ignore
    graphNetwork.current.setOptions({ physics: true });
    // Stop physics after the initial layout so users can freely move nodes
    //@ts-ignore
    setTimeout(() => {
      //@ts-ignore
      graphNetwork.current.setOptions({ physics: false });
    }, 4000);
  }, [dbclicked]);

  useEffect(() => {
    if (!showNothingToAddMessage) {
      return;
    }
    setTimeout(() => {
      setShowNothingToAddMessage(false);
    }, 3000);
  }, [showNothingToAddMessage]);

  return (
    <GraphViewPresentation
      apiKeyMissing={apiKeyMissing}
      downloadGraphData={downloadGraphData}
      reset={reset}
      isLoading={isLoading}
      isError={isError}
      error={error}
      removeNodeFromGraph={removeNodeFromGraph}
      hideLegend={hideLegend}
      stopFullWidth={stopFullWidth}
      className={className}
      container={container}
      showNothingToAddMessage={showNothingToAddMessage}
      showNodeNotSelectedMessage={showNodeNotSelectedMessage}
      targetIri={targetIri}
      sourceLabel={sourceLabel}
      targetLabel={targetLabel}
      sourceNodeBgColor={sourceNodeBgColor}
      targetNodeBgColor={targetNodeBgColor}
      commonNodesBgColor={commonNodesBgColor}
      exclusiveToTargetIriColor={exclusiveToTargetIriColor}
    />
  );
}

function WrappedGraphViewWidget(
  props: GraphViewWidgetProps,
): React.JSX.Element {
  const queryClient = new QueryClient();
  return (
    <EuiProvider colorMode="light" globalStyles={false}>
      <QueryClientProvider client={queryClient}>
        <GraphViewWidget
          api={props.api}
          backendType={props.backendType}
          apiKey={props.apiKey}
          entityType={props.entityType}
          graphDriver={props.graphDriver}
          iri={props.iri}
          ontologyId={props.ontologyId}
          rootWalk={props.rootWalk}
          hierarchy={props.hierarchy}
          edgeLabel={props.edgeLabel}
          onNodeClick={props.onNodeClick}
          onNavigateTo={props.onNavigateTo}
          targetIri={props.targetIri}
          parameter={props.parameter}
          hideLegend={props.hideLegend}
          stopFullWidth={props.stopFullWidth}
        />
      </QueryClientProvider>
    </EuiProvider>
  );
}

export { GraphViewWidget, WrappedGraphViewWidget };
