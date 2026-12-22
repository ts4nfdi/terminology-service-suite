import { EuiLinkColor } from "@elastic/eui/src/components/link/link";
import { StoryContext } from "@storybook/react";
import {
  isClassTypeName,
  isIndividualTypeName,
  isOntologyTypeName,
  isPropertyTypeName,
  isThingTypeName,
  ThingTypeName,
} from "../model/ModelTypeCheck";
import Reified from "../model/Reified";

export const OBO_FOUNDRY_REPO_URL_RAW =
  "https://raw.githubusercontent.com/OBOFoundry/OBOFoundry.github.io/master" as const;

export function asArray<T>(obj: T | T[]): T[] {
  if (Array.isArray(obj)) {
    return obj;
  } else if (obj) {
    return [obj];
  }
  return [] as T[];
}

export function asReified<T>(obj: T | Reified<T>): Reified<T> {
  if (obj instanceof Reified) {
    return obj;
  } else {
    return Reified.fromJson<T>(obj)[0];
  }
}

const DEFAULT_USE_LEGACY = true;
/**
 * Returns `useLegacy` if undefined, otherwise returns default value for useLegacy
 * @param useLegacy
 */
export function getUseLegacy(useLegacy?: boolean): boolean {
  return useLegacy !== undefined ? useLegacy : DEFAULT_USE_LEGACY;
}

/**
 * Returns {@link type}. If {@link type} equals 'term', 'class' gets returned instead.
 */
export function getEntityTypeName(type: string): string {
  return type === "term" ? "class" : type;
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function deCamelCase(str: string): string {
  return capitalize(str)
    .split(/(?=[A-Z][a-z])/)
    .join(" ");
}

export function deUnderscore(str: string): string {
  return capitalize(str).replace("_", " ");
}

/**
 * Makes a section name comparable: case, spaces and punctuation are ignored,
 * e.g. "In Subsets:", "in subsets" and "inSubsets" all become "insubsets".
 */
function normalizeSectionName(name: string): string {
  return name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/**
 * Returns the section names of `hiddenSections` or `rightColumnSections` in a
 * comparable form. The names can be given as a list or as one comma-separated
 * string (e.g. "Synonyms, In Subsets"). Entries that are not strings are
 * ignored, so wrong input (e.g. from the JS package) does not break a widget.
 * @param names the section names given to the widget
 */
export function toSectionNames(names?: string[] | string): string[] {
  const list: unknown[] = Array.isArray(names)
    ? names
    : typeof names === "string"
      ? names.split(",")
      : [];
  return list
    .filter((name): name is string => typeof name === "string")
    .map(normalizeSectionName)
    .filter(Boolean);
}

/**
 * Returns true if a section is in {@link names} (from {@link toSectionNames}).
 * A section can be named by its id, the last part of its id if it is an IRI
 * (e.g. "definition" for ".../IAO_0000115#definition") or its shown title.
 * @param names the comparable section names
 * @param id the id of the section, e.g. "synonyms" or an annotation IRI
 * @param title the title shown in the widget, e.g. "Synonyms"
 */
export function isSectionInList(
  names: string[],
  id: string,
  title: string,
): boolean {
  const lastPartOfId = id.split(/[/#]/).pop() ?? id;
  return [id, lastPartOfId, title].some((name) =>
    names.includes(normalizeSectionName(name)),
  );
}

/**
 * Returns trimmed api (omits /api/v2 at the end)
 * @param api
 */
export function getFrontEndApi(api: string): string {
  return api.replace(/\/api\/?$/, "/");
}

/**
 * Returns "ontologies/{ontologyId}/{entityType}/{iri}", which can be concatenated with frontendApi to get full link
 * @param ontologyId the entities' ontologyId
 * @param iri the entities' iri
 * @param entityTypeArray the entities' type array (from api JSON linkedEntities)
 * @param useLegacy
 */
export function getEntityInOntologySuffix(
  ontologyId: string,
  entityTypeArray: string[] | string,
  iri?: string,
  useLegacy?: boolean,
): string {
  return (
    `ontologies/${ontologyId}/${pluralizeType(
      asArray(entityTypeArray),
      useLegacy,
    )}` +
    (iri != undefined ? `/${encodeURIComponent(encodeURIComponent(iri))}` : "")
  );
}

export function pluralizeType(
  typeArray: string[] | string,
  useLegacy?: boolean,
): "terms" | "classes" | "properties" | "individuals" | "ontologies" {
  for (const type of asArray(typeArray)) {
    if (isThingTypeName(type)) {
      if (isClassTypeName(type))
        return getUseLegacy(useLegacy) ? "terms" : "classes";
      if (isPropertyTypeName(type)) return "properties";
      if (isIndividualTypeName(type)) return "individuals";
      if (isOntologyTypeName(type)) return "ontologies";
    }
  }
  throw new Error("No thingType found to pluralize in provided typeArray.");
}

/**
 * Like {@link pluralizeType}, but returns undefined instead of throwing if no thingType
 * is contained in {@link typeArray}. Use in render paths, where a throw would unmount the
 * whole React tree.
 */
export function tryPluralizeType(
  typeArray: string[] | string,
  useLegacy?: boolean,
):
  | "terms"
  | "classes"
  | "properties"
  | "individuals"
  | "ontologies"
  | undefined {
  try {
    return pluralizeType(typeArray, useLegacy);
  } catch (error) {
    console.warn(error);
    return undefined;
  }
}

export function singularizeType(
  typeArray: string[] | string,
  useLegacy?: boolean,
): ThingTypeName {
  for (const type of asArray(typeArray)) {
    switch (type) {
      case "terms":
      case "classes":
        return getUseLegacy(useLegacy) ? "term" : "class";
      case "properties":
      case "dataProperties":
      case "objectProperties":
      case "annotationProperties":
        return "property";
      case "individuals":
        return "individual";
      case "ontologies":
        return "ontology";
    }
  }
  throw new Error("No thingType found to singularize in provided typeArray.");
}

/**
 * Returns a random string used mainly for component keys.
 */
export function randomString() {
  return (Math.random() * Math.pow(2, 54)).toString(36);
}

export function isHexColor(str: string): boolean {
  return /^#[0-9A-F]{6}$/i.test(str);
}

export function isRgbColor(str: string): boolean {
  return /^(rgb|hsl)(a?)[(]\s*([\d.]+\s*%?)\s*,\s*([\d.]+\s*%?)\s*,\s*([\d.]+\s*%?)\s*(?:,\s*([\d.]+)\s*)?[)]$/i.test(
    str,
  );
}

export function isEuiLinkColor(str: string): str is EuiLinkColor {
  return [
    "primary",
    "subdued",
    "success",
    "accent",
    "danger",
    "warning",
    "text",
    "ghost",
  ].includes(str);
}

function hexToRgb(hex: string): number[] {
  const bigint = parseInt(hex, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

export function withAlpha(color: string, alpha: number) {
  // Create a dummy canvas to leverage the browser's color parsing
  const ctx = document.createElement("canvas").getContext("2d");
  ctx!.fillStyle = color; // browser resolves named/hex/rgb/hsl into rgb()
  const computed = ctx!.fillStyle.slice(1); // e.g. "rgb(52, 152, 219)"

  if (parseInt(computed, 16) == 0)
    // black
    return "rgba(0,0,0,0)";

  // Extract numbers
  const [r, g, b] = hexToRgb(computed);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function isEuiButtonColor(str: string): str is EuiLinkColor {
  return ["text", "accent", "primary", "success", "warning", "danger"].includes(
    str,
  );
}

export function getErrorMessageToDisplay(
  error: any,
  messagePlaceholder = "information",
): string {
  const error_msg: string = error.message;
  if (error_msg === "Response contains 0 elements") {
    return "No elements found";
  } else return `No ${messagePlaceholder} available`;
}

export function inferTypeFromTypeArray(types: string[]) {
  let res = types.filter((elem: string) => isThingTypeName(elem)); // filter not matching strings
  res = res.map((item) =>
    item === "annotationProperty" ||
    item === "objectProperty" ||
    item === "dataProperty"
      ? "property"
      : item,
  );
  res = [
    ...new Set<
      | "class"
      | "term"
      | "skos:Concept"
      | "individual"
      | "property"
      | "annotationProperty"
      | "dataProperty"
      | "objectProperty"
      | "ontology"
      | "http://www.w3.org/2004/02/skos/core#Concept"
      | "http://www.w3.org/2002/07/owl#Class"
      | "http://www.w3.org/2002/07/owl#NamedIndividual"
    >(res),
  ]; // remove duplicates

  if (res.length === 1) return res[0] as ThingTypeName;
  else if (res.length === 0)
    throw Error(
      "Entity type could not be correctly inferred: No suitable type found in array.",
    );
  else
    throw Error(
      `Entity type could not be correctly inferred: Multiple types found in array, no definite choice possible - ${JSON.stringify(
        res,
      )}`,
    );
}

/**
 * Like {@link inferTypeFromTypeArray}, but returns undefined instead of throwing if the type
 * cannot be inferred. Use in render paths, where a throw would unmount the whole React tree.
 */
export function tryInferTypeFromTypeArray(
  types: string[],
): ThingTypeName | undefined {
  try {
    return inferTypeFromTypeArray(types);
  } catch (error) {
    console.warn(error);
    return undefined;
  }
}

export function manuallyEmbedOnNavigate(
  code: string,
  storyContext: StoryContext,
) {
  switch (storyContext.args["onNavigateToEntity"]) {
    case "Console message":
      code = code.replace(
        /onNavigateToEntity=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        "onNavigateToEntity={\n    (ontologyId: string, entityType?: string, entity?: { iri: string, label?: string }) => {\n      console.log('Triggered onNavigateToEntity()' + (entityType ? ` for ${entityType || \"entity\"}` : '') + ((entity && entity.label) ? ` \"${entity.label}\"` : '') + ((entity && entity.iri) ? ` (iri=\"${entity.iri}\")` : '') + '.');\n    }\n  }",
      );
      break;
    case "Navigate to EBI page":
      code = code.replace(
        /onNavigateToEntity=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        'onNavigateToEntity={\n    (ontologyId: string, entityType?: string, entity?: { iri: string, label?: string }) => {\n      if(entity && entity.iri && entityType) {\n        window.open(\'https://www.ebi.ac.uk/ols4/ontologies/\' + ontologyId + \'/\' + new Map([["term","classes"],["class","classes"],["individual","individuals"],["property","properties"],["dataProperty","properties"],["objectProperty","properties"],["annotationProperty","properties"]]).get(entityType) + \'/\' + encodeURIComponent(encodeURIComponent(entity.iri)), "_top");\n      }\n      else {\n        window.open(\'https://www.ebi.ac.uk/ols4/ontologies/\' + ontologyId, "_top");\n      }\n    }\n  }',
      );
  }
  switch (storyContext.args["onNavigateToOntology"]) {
    case "Console message":
      code = code.replace(
        /onNavigateToOntology=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        "onNavigateToOntology={\n    (ontologyId: string, entityType?: string, entity?: { iri: string, label?: string }) => {\n      console.log('Triggered onNavigateToOntology()' + (entityType ? ` for ${entityType || \"entity\"}` : '') + ((entity && entity.label) ? ` \"${entity.label}\"` : '') + ((entity && entity.iri) ? ` (iri=\"${entity.iri}\")` : '') + ` for ontologyId \"${ontologyId}\".`);\n    }\n  }",
      );
      break;
    case "Navigate to EBI page":
      code = code.replace(
        /onNavigateToOntology=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        'onNavigateToOntology={\n    (ontologyId: string, entityType?: string, entity?: { iri: string, label?: string }) => {\n      if(entity && entity.iri && entityType) {\n        window.open(\'https://www.ebi.ac.uk/ols4/ontologies/\' + ontologyId + \'/\' + new Map([["term","classes"],["class","classes"],["individual","individuals"],["property","properties"],["dataProperty","properties"],["objectProperty","properties"],["annotationProperty","properties"]]).get(entityType) + \'/\' + encodeURIComponent(encodeURIComponent(entity.iri)), "_top");\n      }\n      else {\n        window.open(\'https://www.ebi.ac.uk/ols4/ontologies/\' + ontologyId, "_top");\n      }\n    }\n  }',
      );
  }
  switch (storyContext.args["onNavigateToDisambiguate"]) {
    case "Console message":
      code = code.replace(
        /onNavigateToDisambiguate=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        "onNavigateToDisambiguate={\n    (entityType?: string, entity?: { iri: string, label?: string }) => {\n       console.log('Triggered onNavigateToDisambiguate()' + (entityType ? ` for ${entityType || \"entity\"}` : '') + ((entity && entity.label) ? ` \"${entity.label}\"` : '') + ((entity && entity.iri) ? ` (iri=\"${entity.iri}\")` : '') + '.');\n    }\n  }",
      );
      break;
    case "Navigate to EBI page":
      code = code.replace(
        /onNavigateToDisambiguate=\{(\(\) => \{}|function noRefCheck\(\)\{})}/,
        "onNavigateToDisambiguate={\n    (entityType?: string, entity?: { iri: string, label?: string }) => {\n       window.open('https://www.ebi.ac.uk/ols4/search?q=' + ((entity && entity.label) ? entity.label : \"\") + '&exactMatch=true&lang=en', \"_top\");\n    }\n  }",
      );
  }

  return code;
}

export function dictFromParamString(parameter?: string) {
  const result: any = {};
  if (parameter) {
    const paramsSplitted = parameter.split("&");

    paramsSplitted.forEach((param: string) => {
      const key: string = param.split("=")[0];
      const value: string = param.split("=")[1];
      result[key] = value;
    });
  }
  return result;
}
