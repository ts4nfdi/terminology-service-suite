import { EntityData } from '../../app';
import { Hierarchy } from '../../model/interfaces/Hierarchy';
import { BuildHierarchyProps, HierarchyBuilder, HierarchyIriProp, LoadHierarchyChildrenProps } from '../../model/interfaces/HierarchyBuilder';
export type HierarchyNode = {
    prefLabel: string;
    hasChildren: boolean;
    children: HierarchyNode[];
    obsolete: boolean;
    ["@id"]: string;
    ["@type"]: string;
    ["@context"]: {
        ["@vocab"]: string;
        prefLabel: string;
        obsolete: string;
        ["@language"]: string;
    };
};
export declare class OntoPortalApi implements HierarchyBuilder {
    private axiosInstance;
    private apiKey;
    constructor(api: string, apiKey: string);
    private makeCall;
    getTree(ontologyId: string, iri: string, entityType?: NonNullable<BuildHierarchyProps["entityType"]>, parameter?: string): Promise<HierarchyNode[]>;
    getRoots(ontologyId: string, entityType?: NonNullable<BuildHierarchyProps["entityType"]>, parameter?: string): Promise<HierarchyNode[]>;
    getChildren(ontologyId: string, iri: string, entityType?: NonNullable<BuildHierarchyProps["entityType"]>, parameter?: string): Promise<HierarchyNode[]>;
    buildHierarchyWithIri(props: BuildHierarchyProps & HierarchyIriProp): Promise<Hierarchy>;
    loadHierarchyChildren(props: LoadHierarchyChildrenProps): Promise<EntityData[]>;
}
