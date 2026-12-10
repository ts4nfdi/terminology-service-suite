export declare const GraphViewWidgetStoryArgTypes: {
    backendType: {
        control: "select";
        options: string[];
        description: string;
        table: {
            defaultValue: {
                summary: string;
            };
        };
    };
    graphDriver: {
        control: false;
        description: string;
    };
    apiKey: {
        required: boolean;
        description: string;
        table: {
            type: {
                summary: string;
            };
        };
        control: "text";
    };
    api: any;
};
export declare const GraphViewWidgetStoryArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
};
export declare const ChebiIonArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
};
export declare const ChebiIonComparisonArgs: {
    api: string;
    iri: string;
    targetIri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
};
export declare const ChebiIonRootWalkArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
};
export declare const ChebiWaterArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
};
export declare const ChebiWaterRootWalkArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
};
export declare const ChebiCaffeineHierarchyArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
};
export declare const WithOnNodeDoubleClickCallbackArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    onNodeClick: (iri: string) => void;
    targetIri: string;
};
export declare const ChebiCaffeineHierarchyWithComparisonArgs: {
    api: string;
    iri: string;
    targetIri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
};
export declare const ChebiIonAndIonRadicalWithComparisonArgs: {
    api: string;
    iri: string;
    targetIri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
};
export declare const GraphWithGermanLabelArgs: {
    api: string;
    iri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    targetIri: string;
    parameter: string;
    edgeLabel: string;
};
export declare const GraphWithGermanLabelWithComparisonArgs: {
    api: string;
    iri: string;
    targetIri: string;
    ontologyId: string;
    rootWalk: boolean;
    hierarchy: boolean;
    parameter: string;
    edgeLabel: string;
};
export declare const BioPortalGraphArgs: {
    readonly api: "https://data.bioontology.org/";
    readonly backendType: "ontoportal";
    readonly apiKey: "";
    readonly iri: "http://purl.bioontology.org/ontology/MESH/D008545";
    readonly ontologyId: "MESH";
    readonly rootWalk: true;
    readonly hierarchy: true;
};
export declare const BiodivPortalGraphArgs: {
    readonly api: "https://data.biodivportal.gfbio.org/";
    readonly backendType: "ontoportal";
    readonly apiKey: "";
    readonly iri: "http://terminologies.gfbio.org/terms/BioBank_lepidoptera";
    readonly ontologyId: "BIOBANK";
    readonly rootWalk: true;
    readonly hierarchy: true;
};
export declare const AgroPortalComparisonArgs: {
    readonly api: "https://data.agroportal.eu/";
    readonly iri: "http://purl.obolibrary.org/obo/FOODON_00003538";
    readonly targetIri: "http://purl.obolibrary.org/obo/FOODON_00003459";
    readonly ontologyId: "FOODON";
    readonly rootWalk: true;
    readonly hierarchy: true;
    readonly backendType: "ontoportal";
    readonly apiKey: "";
};
export declare const BiodivPortalComplexComparisonArgs: {
    readonly iri: "http://purl.obolibrary.org/obo/NCBITaxon_2489341";
    readonly targetIri: "http://purl.obolibrary.org/obo/NCBITaxon_643745";
    readonly ontologyId: "NCBITAXON";
    readonly rootWalk: true;
    readonly hierarchy: true;
    readonly api: "https://data.biodivportal.gfbio.org/";
    readonly backendType: "ontoportal";
    readonly apiKey: "";
};
