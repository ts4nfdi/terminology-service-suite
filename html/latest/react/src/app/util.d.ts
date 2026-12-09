import { EuiLinkColor } from '@elastic/eui/src/components/link/link';
import { StoryContext } from '@storybook/react';
import { ThingTypeName } from '../model/ModelTypeCheck';
import { default as Reified } from '../model/Reified';
export declare const OBO_FOUNDRY_REPO_URL_RAW: "https://raw.githubusercontent.com/OBOFoundry/OBOFoundry.github.io/master";
export declare function asArray<T>(obj: T | T[]): T[];
export declare function asReified<T>(obj: T | Reified<T>): Reified<T>;
/**
 * Returns `useLegacy` if undefined, otherwise returns default value for useLegacy
 * @param useLegacy
 */
export declare function getUseLegacy(useLegacy?: boolean): boolean;
/**
 * Returns {@link type}. If {@link type} equals 'term', 'class' gets returned instead.
 */
export declare function getEntityTypeName(type: string): string;
export declare function capitalize(str: string): string;
export declare function deCamelCase(str: string): string;
export declare function deUnderscore(str: string): string;
/**
 * Returns trimmed api (omits /api/v2 at the end)
 * @param api
 */
export declare function getFrontEndApi(api: string): string;
/**
 * Returns "ontologies/{ontologyId}/{entityType}/{iri}", which can be concatenated with frontendApi to get full link
 * @param ontologyId the entities' ontologyId
 * @param iri the entities' iri
 * @param entityTypeArray the entities' type array (from api JSON linkedEntities)
 * @param useLegacy
 */
export declare function getEntityInOntologySuffix(ontologyId: string, entityTypeArray: string[] | string, iri?: string, useLegacy?: boolean): string;
export declare function pluralizeType(typeArray: string[] | string, useLegacy?: boolean): "terms" | "classes" | "properties" | "individuals" | "ontologies";
/**
 * Like {@link pluralizeType}, but returns undefined instead of throwing if no thingType
 * is contained in {@link typeArray}. Use in render paths, where a throw would unmount the
 * whole React tree.
 */
export declare function tryPluralizeType(typeArray: string[] | string, useLegacy?: boolean): "terms" | "classes" | "properties" | "individuals" | "ontologies" | undefined;
export declare function singularizeType(typeArray: string[] | string, useLegacy?: boolean): ThingTypeName;
/**
 * Returns a random string used mainly for component keys.
 */
export declare function randomString(): string;
export declare function isHexColor(str: string): boolean;
export declare function isRgbColor(str: string): boolean;
export declare function isEuiLinkColor(str: string): str is EuiLinkColor;
export declare function withAlpha(color: string, alpha: number): string;
export declare function isEuiButtonColor(str: string): str is EuiLinkColor;
export declare function getErrorMessageToDisplay(error: any, messagePlaceholder?: string): string;
export declare function inferTypeFromTypeArray(types: string[]): "class" | "term" | "skos:Concept" | "http://www.w3.org/2004/02/skos/core#Concept" | "http://www.w3.org/2002/07/owl#Class" | "individual" | "http://www.w3.org/2002/07/owl#NamedIndividual" | "property" | "annotationProperty" | "dataProperty" | "objectProperty" | "ontology";
/**
 * Like {@link inferTypeFromTypeArray}, but returns undefined instead of throwing if the type
 * cannot be inferred. Use in render paths, where a throw would unmount the whole React tree.
 */
export declare function tryInferTypeFromTypeArray(types: string[]): ThingTypeName | undefined;
export declare function manuallyEmbedOnNavigate(code: string, storyContext: StoryContext): string;
export declare function dictFromParamString(parameter?: string): any;
