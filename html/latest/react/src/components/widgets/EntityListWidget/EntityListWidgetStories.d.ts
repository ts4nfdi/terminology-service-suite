import { StoryContext } from '@storybook/react-vite';
import { EntityListPresentationProps } from '../../../app';
export declare const EntityListWidgetStoryArgTypes: {
    entityType: {
        required: boolean;
        description: string;
        control: {
            readonly type: "radio";
        };
        table: {
            type: {
                summary: string;
            };
        };
        options: string[];
    };
    ontologyId: {
        required: boolean;
        description: string;
        table: {
            defaultValue: {
                summary: string;
            };
            type: {
                summary: string;
            };
        };
    };
};
export declare const EntityListWidgetStoryArgs: {
    readonly api: "https://www.ebi.ac.uk/ols4/api/";
    readonly ontologyId: "uberon";
    readonly entityType: "class";
    readonly parameter: "";
};
export declare const EntityListWidgetIndividualsArgs: {
    readonly api: "https://www.ebi.ac.uk/ols4/api/";
    readonly ontologyId: "iao";
    readonly entityType: "individual";
    readonly parameter: "";
};
export declare const EntityListWidgetMeshTermsArgs: {
    readonly api: "https://semanticlookup.zbmed.de/ols/api/";
    readonly ontologyId: "mesh";
    readonly entityType: "term";
    readonly parameter: "";
};
/** The widget while the first page of data is loading. */
export declare const EntityListLoadingProps: EntityListPresentationProps;
/** The widget after the request to the server failed. */
export declare const EntityListErrorProps: EntityListPresentationProps;
/**
 * The play function of the Individuals story.
 * It runs the small play functions below, one after another.
 * Each one tests one behaviour and reads the data it needs from the page,
 * so they share no data. Each one also works alone on a freshly loaded story.
 * They share the widget, so each one starts with 10 rows per page.
 */
export declare const entityListIndividualsPlay: (context: StoryContext) => Promise<void>;
