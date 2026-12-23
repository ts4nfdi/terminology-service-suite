export const AutocompleteDescription = `
The AutocompleteWidget is a component designed to provide autosuggestions for semantic concepts. 
It allows users to search for and select ontology-based terms with enhanced context, metadata, and visual cues. 
It offers seamless interaction with any OLS-based ([Ontology Lookup Service](https://github.com/EBISPOT/OLS)) API.
This widget is a powerful addition to any application requiring ontology search and selection of structured terms, making ontology-based data more accessible and usable for end-users.

#### Key Features:

- **Intuitive search interface with dynamic, responsive search experience**:
Provides real-time autosuggestions as users type and highlights matching portions of suggestions for better usability.  

- **Seamless ontology integration**:
Fetches data directly from OLS-based APIs and displays rich ontology-specific metadata, such as label, term type, description and short form.
The default search is across all text fields in the terminologies, but results are ranked (regardless of their terminology) 
by hits in labels, then synonyms, then definitions, then annotations. 
The OLS system does not provide a feature to change search rankings. 
See the underlying [Lucene Scoring algorithm documentation](https://www.lucenetutorial.com/advanced-topics/scoring.html) for more information.

- **Customizability through a flexible design to adapt to various use cases**:
Supports custom term sets and preselected concepts and is configurable for single or multiple selections depending on user needs.  

- **Rich visualization, clear and meaningful representations of ontology data**:
Displays ontology badges and colored markers to differentiate term types and includes tooltips for detailed term information, enhancing user understanding.  
`.trim();

export const DataContentDescription = `
The DataContentWidget is a dynamic display component designed to provide up-to-date information about the dataset being used in an application. It highlights key statistics and metrics, ensuring users can easily understand the scope and structure of the data at a glance.
This widget is an essential tool for providing users with a snapshot of their dataset, enabling quick assessments and enhancing transparency about the data's content and structure.

#### Key Features:

- **Real-time updates**: 
Displays the last update timestamp to inform users about the freshness of the data and automatically updates as data changes.

- **Comprehensive metrics, summarizes essential dataset statistics**: 
Ontologies and terminologies (the total number of included ontologies or terminologies or vocabularies), 
terms (the count of individual terms or concepts available for use),
properties (number of metadata fields or attributes defined within the dataset) 
and individuals (the total count of specific entities or instances included).  

- **User-friendly presentation**: 
Displays information in a concise, well-organized format with bullet points for easy readability and is designed to complement a dashboard or data overview section.
`.trim();

export const EntityInfoDescription = `
The EntityInfoWidget is a versatile component designed to display detailed information about a specific entity within an ontology or dataset. It provides structured, context-rich insights, enabling users to explore the characteristics, metadata, and relationships of the entity at a glance. 
The widget operates on API responses in the OLS API format (OLS3 or OLS4), and the OLS4 version provides more information, better structure and more possibilities for navigation.

#### Key Features:

- **Rich entity details/metadata**: Including 
labels (the primary name of the entity), synonyms (alternative names or terms associated with the entity),
subsets (groups or categories the entity belongs to),
alternate definitions (additional descriptions or interpretations of the entity's meaning or usage) and
mappings (relationships or equivalencies with other entities or terms).

- **Contributing aource attribution**: Highlights the sources that provide or maintain the entity information, ensuring transparency.

- **Visualization of Relationships**: Displays hierarchical relationships, such as parent-child mappings, and connections within the ontology.

- **Semantic Annotations**: Includes key metadata such as display dame (how the entity is labeled in the UI), 
legacy concept names (previous or deprecated identifiers),
and hierarchy terms (placement of the entity within the ontology's structure).

- **Scrollable Long Sections**:
Long values (e.g. many synonyms, subsets or annotation values) show at most 5 lines and scroll the rest.

- **Configurable Sections**:
Sections that are not needed can be hidden with \`hiddenSections\`, e.g. \`["Synonyms", "In Subsets"]\`
or \`"Synonyms, In Subsets"\`.
By default, all sections are shown.

- **Right Column**:
Sections can be moved to a second column on the right with \`rightColumnSections\`, e.g. \`["Synonyms", "In Subsets"]\`
or \`"Synonyms, In Subsets"\`.
On narrow screens the right column moves below the other sections. A section listed in both options is hidden.

#### Naming Sections:
In \`hiddenSections\` and \`rightColumnSections\`, a section is named by the title shown in the widget
(e.g. \`"Synonyms"\`, \`"In Subsets"\`) or by its id. Upper/lower case, spaces, underscores and the colon are ignored.
Ids of the fixed sections: \`label\`, \`curie\`, \`description\`, \`synonyms\`; for classes \`subsets\`, \`hasKey\`;
for properties \`characteristics\`, \`domain\`, \`range\`; for individuals \`formulas\`, \`formulaSymbols\`,
\`propertyAssertions\`. For all other sections (annotations), the annotation IRI or its last part can be used.
Unknown names are ignored.

#### Styling:
The layout can be adjusted with CSS variables on the widget's container, e.g.
\`.my-widget { --tss-section-max-lines: 8; }\`:
- \`--tss-section-max-lines\`: lines shown before a long section scrolls (default \`5\`)
- \`--tss-section-bg\`: background color behind the scroll shadows (default \`#fff\`)
- \`--tss-section-column-gap\`: space between the two columns (default \`2rem\`)
- \`--tss-section-scrollbar-thumb\`, \`--tss-section-scrollbar-thumb-hover\`,
\`--tss-section-scrollbar-rail\`: scrollbar colors
`.trim();

export const EntityRelationsDescription = `
The EntityRelationsWidget is a dynamic React component designed to display and explore relationships between ontology entities. It dynamically fetches and presents connections such as types, equivalencies, hierarchies, and other ontology-driven links, offering users an intuitive way to navigate the relationships between entities.
This widget is an essential tool for visualizing ontology structures and understanding the interconnected nature of entities within the dataset.
The widget operates on API responses in the OLS API format (OLS3 or OLS4), and the OLS4 version provides more information, better structure and more possibilities for navigation.

#### Key Features:

- **Entity-specific relation sections**: Automatically organizes entity relations into sections for types like individuals, classes, and properties, including "Type," "Same As," "Disjoint With," "Equivalent To," and "Subentity Of."

- **Dynamic data fetching**: Retrieves and displays entity relation data in real-time, ensuring users always have the latest information.

- **Interactive linked data**: Supports clickable links to navigate related entities, ontologies, or datasets for seamless exploration.

- **Scrollable Long Sections**:
Long values (e.g. many superclasses, instances or "Related from" entries) show at most 5 lines and scroll the rest.

- **Configurable Sections**:
Sections that are not needed can be hidden with \`hiddenSections\`, e.g. \`["Disjoint with", "Equivalent to"]\`
or \`"Disjoint with, Equivalent to"\`.
By default, all sections are shown.

- **Right Column**:
Sections can be moved to a second column on the right with \`rightColumnSections\`, e.g. \`["Subclass of"]\`
or \`"Subclass of, Instances"\`.
On narrow screens the right column moves below the other sections. A section listed in both options is hidden.

#### Naming Sections:
In \`hiddenSections\` and \`rightColumnSections\`, a section is named by the title shown in the widget
(e.g. \`"Equivalent to"\`, \`"Subclass of"\`) or by its id. Upper/lower case and spaces are ignored.
Ids of the sections: for individuals \`type\`, \`sameAs\`, \`differentFrom\`; for classes and properties
\`disjointWith\`, \`equivalentTo\`, \`subEntityOf\`, \`relatedFrom\`; for properties \`inverseOf\`, \`propertyChain\`;
for classes \`instances\`. Unknown names are ignored.

#### Styling:
The same CSS variables as in the EntityInfoWidget can be set on the widget's container, e.g.
\`.my-widget { --tss-section-max-lines: 8; }\`:
- \`--tss-section-max-lines\`: lines shown before a long section scrolls (default \`5\`)
- \`--tss-section-bg\`: background color behind the scroll shadows (default \`#fff\`)
- \`--tss-section-column-gap\`: space between the two columns (default \`2rem\`)
- \`--tss-section-scrollbar-thumb\`, \`--tss-section-scrollbar-thumb-hover\`,
\`--tss-section-scrollbar-rail\`: scrollbar colors
`.trim();

export const GraphViewDescription = `
The GraphViewWidget is an interactive visualization component designed to explore ontology relationships through a graph-based interface. This widget provides users with an intuitive way to examine entities, connections, and hierarchical structures dynamically.
This widget is an essential tool for ontology exploration, enabling users to visually navigate and understand complex relationships between terms and concepts.

#### Key Features:

- **Interactive graph visualization**: 
Displays ontology entities as nodes and their relationships as edges, enabling users to interact by zooming, panning, and dragging elements.

- **Dynamic data updates**: 
Fetches and renders relationship data dynamically to ensure the graph reflects the latest ontology structure.

- **Double-click navigation**: 
Allows users to expand nodes to reveal deeper levels of connections, providing a seamless exploration experience.

- **Root walk mode**: 
Offers an optional "root walk" view, where users can trace paths from root nodes to a selected entity, enhancing contextual understanding.

- **Guided usage and reset functionality**: 
Includes a help popover with usage tips and a reset button to restore the graph to its initial state for ease of navigation.
`.trim();

export const JsonApiDescription = `
The JsonApiWidget is a lightweight and efficient component designed to provide users with direct access to API endpoints through a customizable button interface. 
It simplifies the process of retrieving raw JSON data from an API, making it easy to integrate into dashboards and data exploration tools.

#### Key Features:

- **Direct API access**: 
Allows users to open API endpoints directly in a new browser tab, providing immediate access to raw JSON data for further inspection or use.

- **Customizable button interface**: 
Supports user-defined button text and adjustable button sizes (\`small\`, \`medium\`, or \`large\`), ensuring it can blend seamlessly into various user interfaces.
`.trim();

export const BreadcrumbDescription = `
BreadcrumbWidget is a container component that loads and renders an entity breadcrumb (ontology + entity short form/CURIE) as badges to indicate an entity’s location within the terminology service. It queries the terminology service via \`OlsEntityApi\` and \`react-query\` using \`api\`, \`iri\`, \`entityType\`, \`ontologyId\`, and related parameters.

It provides built-in loading/error handling, optional ontology navigation via \`onNavigateToOntology\`, and badge theming through \`colorFirst\` / \`colorSecond\`.

Use it when you want an out-of-the-box breadcrumb with minimal setup.

#### Key Features:

- **Interactive breadcrumbs**:  
  Clickable ontology badge for quick navigation.

- **Customizable color scheme**:  
  Configure badge colors via \`colorFirst\` and \`colorSecond\`.
  
   <br />
   
### BreadcrumbPresentation
UI-only breadcrumb renderer (badges).  
Requires pre-resolved data via props(\`ontologyId\`, \`shortForm\`, \`entity\`, etc.). <br />
No fetching, no loading/error handling.  
Use in a parent/container flow (e.g., \`getBreadcrumbData()\` → \`BreadcrumbPresentation\`).  
Client Component (\`"use client"\`).
`.trim();

export const BreadcrumbPresentationDescription = `
BreadcrumbPresentation is a **presentational (UI-only)** component that renders a breadcrumb as badges (**ontology** + entity **short form/CURIE**).

- **No data fetching**
- **No loading/error state management**
- Renders values provided via props (e.g., \`ontologyId\`, \`shortForm\`, or \`entity\`)

Use it when breadcrumb values are already available (e.g., resolved in a parent/container).

**Typical usage:** resolve the breadcrumb fields in a parent/container (or via \`getBreadcrumbData()\`), then pass them to \`BreadcrumbPresentation\` as props.

**Note:** shipped as a Next.js Client Component (\`"use client"\`).
`.trim();

export const DescriptionDescription = `
The DescriptionWidget displays the description of an entity retrieved from a terminology service.

#### Key Features:

- **Entity Description Display**: 
Retrieves and displays the description of a specified entity using data from an API response in the OLS API format. 
If no description is available, a default message ("No description available") is shown.

- **Loading and Error Handling**:  
  The widget supports loading states with a spinner and displays appropriate error messages if the description retrieval fails.

- **Customizable Text**: 
The widget allows customization of the displayed description text via the \`descText\` parameter, enabling flexible integration into various contexts.
`.trim();

export const EntityDefinedByDescription = `
The EntityDefinedByWidget displays a list of badges containing the ontologies in which a given entity is defined, 
excluding the ontology currently being viewed.

#### Key Features:

- **Ontology Badges Display**: 
Shows badges for the ontologies in which the entity is defined, excluding the current ontology. 
If more than 5 badges are available, they are collapsed with an option to expand them.

- **Empty State Handling**: 
The widget is empty if no ontology badges are available, ensuring a clean display when the entity is not defined by any ontology.
`.trim();

export const EntityOntoListDescription = `
The EntityOntoListWidget displays a list of badges containing the ontologies that a given entity appears in but is not defined in, excluding the ontology currently being viewed.

#### Key Features:

- **Ontology Badges Display**: 
Shows badges for the ontologies where the entity appears, excluding the current ontology. 
If there are more than 5 badges, they are collapsed, with an option to expand them.

- **Empty State Handling**: 
The widget remains empty if no ontology badges are available, ensuring a clean display when the entity is not associated with any additional ontologies.
`.trim();

export const IriDescription = `
The IriWidget displays a provided IRI as a clickable link, with customizable features such as text color, 
a custom display text, an external icon, and an optional copy-to-clipboard button.

#### Key Features:

- **Clickable IRI Link**: 
Displays the IRI as a link, with an optional custom text to display (\`iriText\`) and the ability to apply a custom color to the text.

- **External Link Icon**: 
Optionally includes an icon to indicate that the link leads to an external resource (\`externalIcon\`).

- **Copy to Clipboard Button**: 
Includes a button to copy the IRI link to the clipboard, with visual feedback indicating the success of the operation. This feature can be toggled on or off via the \`copyButton\` parameter.

- **URL Prefix**: 
Allows for a custom URL prefix (\`urlPrefix\`) to be applied to the IRI before displaying it as a link.

- **Color Customization**: 
Supports flexible color customization for the IRI link text, using either hex, RGB, or predefined color options.
`.trim();

export const MathFormulaDescription = `
The MathFormulaWidget renders MathML formulas for ontology entities.
It supports two input modes: fetching MathML from an entity property, or rendering MathML that is passed directly through the \`mathML\` prop.

#### Usage:

- Use \`mathProperty\` together with \`iri\` and \`ontologyId\` when the MathML is stored as an annotation/property value on the target entity.
- Use \`mathML\` when the MathML content is already available and should be rendered directly. In this mode, \`iri\`, \`ontologyId\`, and \`mathProperty\` are not required.
- The \`mathML\` value must be valid MathML markup, not an entity IRI or plain text.
- Plain text can be rendered only when it is wrapped in valid MathML, for example inside an \`mtext\` element.

`.trim();

export const MetadataDescription = `
The MetadataWidget provides detailed metadata for a given entity (such as a class, property, or individual) within an ontology. 
The widget displays the entity's title, breadcrumb, IRI, description, and lists of ontologies where the entity appears 
or is defined. It also includes optional tabs for additional information, such as alternative names, hierarchy, 
cross-references, and terminology details. The widget supports both OLS3 and OLS4 API formats, 
with the OLS4 version offering more comprehensive and structured data, as well as enhanced navigation options.

#### Key Features:

- **Entity Title**: 
 Displays the entity's title as a clickable link, which can optionally navigate to an external term link.

- **Breadcrumb Navigation**: 
Provides a breadcrumb trail that allows users to easily navigate back to the parent ontology.

- **IRI Display**: 
Shows the IRI of the entity as a clickable link, allowing for easy access to the resource.

- **Entity Description**: 
Displays the description of the entity to provide additional context about its meaning and usage.

- **Ontology Lists**: 
Shows lists of ontologies where the entity appears and where it is defined, enabling users to explore its context within multiple ontologies.

- **Customizable Tabs**: 
Supports customizable tabs to display additional information, such as alternative names, entity hierarchy, cross-references, and terminology information.
`.trim();

export const AlternativeNameTabDescription = `
The AlternativeNameTabWidget is designed to display a list of alternative names (synonyms) for a given entity, 
such as a class, property, or individual, within an ontology. This widget fetches and displays synonyms from the provided 
entity's metadata, supporting both OLS3 and OLS4 API formats from the OLS API. 
The widget allows users to view various alternative names associated with the entity, enhancing the searchability and 
discoverability of the entity under different terms.

#### Key Features:

- **Synonym Display**: 
Lists all available alternative names (synonyms) for the specified entity, offering users various ways to identify or 
refer to the entity.

`.trim();

export const CrossRefTabDescription = `
The CrossRefTabWidget is a component designed to list cross-references for a given entity, such as a class, property, 
or individual, within an ontology. The widget fetches and displays cross-references associated with the entity, 
leveraging data from both OLS3 and OLS4 API formats. It helps users explore entities that are related or referenced 
across different ontologies, enhancing the entity's context and connection to other terms or concepts.

#### Key Features:

- **Cross-Reference Listing**: 
Displays a list of cross-references for the given entity, showing entities from other ontologies or different contexts that are related to the specified entity.

`.trim();

export const HierarchyDescription = `
The HierarchyWidget is a component designed to display the hierarchical structure of a given entity, especially for classes, 
within an ontology. The widget visualizes the entity's position within the hierarchy, starting from the terminology roots 
and expanding down to the specified entity. Users can interact with the hierarchy, expanding or collapsing nodes to navigate 
through related classes or entities.

In addition to single-entity exploration, the HierarchyWidget supports hierarchy comparison, allowing users to compare 
the structures of two selected entity subtrees within the same ontology. When comparing, the widget highlights common 
nodes, as well as branches that exist only in one subtree, enabling clear visual identification of overlaps and 
differences in classification.

This widget is particularly useful for exploring entity hierarchies and understanding the classification of concepts, 
offering a flexible and customizable way to visualize ontology structures.

#### Key Features:

- **Dynamic Hierarchy Display**: 
Displays the hierarchical structure of an entity, showing its position within the overall classification from the terminology roots down to the entity.

- **Expandable Nodes**: 
Users can expand and collapse hierarchy nodes by clicking on the arrow next to each label, making it easy to navigate through different levels of the hierarchy.

- **Hierarchy Comparison Mode**:
Enables side-by-side or merged comparison of two entity subtrees, visually distinguishing shared (common) hierarchy 
nodes, nodes unique to the first entity, and nodes unique to the second entity.

- **User-Friendly Interface**: 
The widget is interactive, offering a clear and intuitive way to explore the hierarchical structure of entities. 
It enables users to efficiently navigate and understand relationships between entities.
`.trim();

export const TabDescription = `
The TabWidget is a component to gather AlternativeNames, CrossRefs, Hierarchy and Ontology details. 
`.trim();

export const TitleDescription = `
The TitleDescriptionWidget is a component designed to display the title of an entity, which can represent an ontology, 
class, property, or individual. This widget allows customization in how the title is displayed, offering flexibility 
for different use cases.

#### Key Features:

- **Manual Title Specification**: 
The title text can be manually provided through the \`titleText\` parameter, enabling precise control over the content 
displayed.

- **Dynamic Title Retrieval**: 
If no \`titleText\` is provided, the widget will retrieve and display the title of the entity from the OLS API. 

- **Default Title and Styles**: 
A default title value can be set via the \`defaultValue\` parameter, which will be displayed when the title data is
 unavailable. The widget also supports custom CSS styles, allowing you to define a \`className\` for further styling.
`.trim();

export const OntologyInfoDescription = `
The OntologyInfoWidget is a component designed to display detailed information about an ontology. 
The widget retrieves and presents key metadata related to an ontology, such as its IRI, version IRI, ontology ID, 
version, and number of classes. It also includes additional annotations and creators, offering a comprehensive view 
of the ontology's structure and metadata.

#### Key Features:

- **Ontology Metadata**: 
 Displays critical information such as the ontology's IRI, version IRI, the date it was last loaded, ontology ID, 
 version, and number of classes.

- **Dynamic Data Retrieval**: 
The widget fetches the ontology data via API responses from the OLS API. 
The OLS4 API version provides enhanced data structure, more information, and greater navigation capabilities.

- **Annotations and Creators**: 
Includes a list of annotations and creators related to the ontology, allowing users to view and interact with additional 
details about the ontology.

- **Interactive Links**: 
The widget provides clickable links for the ontology's IRI, version IRI, and creators, allowing users to easily navigate 
to related entities or resources.
`.trim();

export const ResourcesDescription = `
The ResourcesWidget is a versatile component designed to display and manage a list of resources, such as ontologies, 
from a specified terminology or collection. The widget supports paging, sorting, and dynamic actions for each resource, 
making it highly customizable for various use cases. 

#### Key Features:

- **Resource Listing**: 
Displays a list of resources, such as ontologies, in a structured table format, with configurable columns such as 
"Resource Name", "Short Name", "Description", "Version", "Loaded On", and more.

- **Paging and Sorting**: 
The widget allows for pagination and sorting of the displayed resources. 
The number of items per page, page size options, and the default sorting field and direction can be configured through 
widget parameters.

- **Customizable Actions**: 
The last column of the table is dedicated to actions that can be defined for each resource. 
Custom actions, such as download buttons or hyperlinks, can be provided to fit specific use case requirements.

- **Hyperlink Support**: 
Each resource's "Short Name" can be linked to a target URL, allowing users to easily navigate to related pages, 
such as ontology details, with configurable links.
`.trim();

export const SearchBarDescription = `
The SearchBarWidget is a powerful and flexible component that enables users to search for terms within a specific 
terminology or collection. It provides dynamic suggestions based on a query string, enhancing the search experience and 
improving data discoverability.

#### Key Features:

- **Dynamic Search Suggestions**: 
As the user types in the search bar, the widget fetches and displays relevant suggestions from the backend, 
providing real-time feedback based on the entered query string. The suggestions can be customized and fetched from a 
specified terminology or collection.

- **Selection Change Event**: 
The widget allows users to select a term from the provided suggestions. When the selection changes, the widget triggers 
a custom event handler, which can be used to define actions or respond to the selected terms.

- **Search Term Creation**: 
The widget supports the ability to create new search terms on the fly. If the user enters a search term that isn't already 
in the suggestion list, it will be added as a new option, enabling flexibility for diverse search needs.

- **Customizable Placeholder and Query**: 
The widget accepts a \`query\` parameter to initialize the search input and provides an optional \`placeholder\` for 
guidance on what the user should search for, making it adaptable to various use cases.

- **Clearable Search**: 
The widget supports clearing the search input, allowing users to easily reset the search and start a new query.
`.trim();

export const SearchResultsListDescription = `
The SearchResultsListWidget is a versatile and powerful component that displays search results based on the user's query 
and available filters. It integrates with the OLS API to fetch results from the "suggest" endpoint, with enhanced 
functionality when using the OLS4 version of the API. This widget is ideal for displaying large sets of results with 
support for paging, filtering, and navigation.

#### Key Features:

- **Search Results Display**: 
The widget dynamically fetches and displays search results from the OLS API based on the query entered by the user. 
It supports both OLS3 and OLS4 API versions, with the non-legacy version offering more detailed results.

- **Paging & Pagination**: 
Results are displayed with pagination controls, allowing users to navigate through large sets of data easily. 
The number of items per page is configurable, and users can switch between different page sizes 
(10, 25, 50, 100 results per page).

- **Filtering Options**: 
Users can filter search results based on multiple criteria, including type and ontology. 
Filters are updated dynamically based on available facets from the API response. 
The widget supports clearing individual filters or all filters at once.

- **Exact Match & Obsolete Terms**: 
The widget allows toggling options to refine the search, including "exact match" (to match only exact terms) and 
"show only obsolete terms" for filtering deprecated or outdated results.

- **Customizable Hyperlinks**: 
Each result can be linked to a specific URL, allowing users to access detailed information associated with each search result. 
This is configurable through the \`targetLink\` property.

- **Search Bar Integration**: 
The widget integrates with the SearchBarWidget, allowing users to adjust the search term dynamically. 
The selected term from the search bar automatically triggers a new search, and the results are updated accordingly.
`.trim();

export const TermDepictionDescription = `
The TermDepictionWidget is a component designed to display the visual representation (depiction) of a class term referenced 
by its depiction URL. The widget is intended to work with API responses in the OLS (Ontology Lookup Service) API format, 
supporting both OLS3 and OLS4 versions of the API. It is ideal for applications that need to visually represent concepts 
or terms from an ontology.

#### Key Features:

- **Depiction Display**: 
The widget fetches and displays the depiction (image) associated with a specific term, provided via a URL from the OLS API. 

- **Interactive Image Display**: 
Once the image is successfully fetched, it is displayed with a medium size and shadow for enhanced aesthetics. 
The image is clickable, allowing users to expand it and view it in full-screen mode for better clarity.
`.trim();

export const EntityListDescription = `
The EntityListWidget is a structured data browsing component designed to display ontology entities in a table-based interface. It enables users to explore large collections of entities efficiently by presenting essential information such as names, identifiers, and type-specific metadata. Built for OLS-based ontology APIs, this widget supports scalable navigation and quick entity discovery across different ontology entity types.
This widget is only available for the non-legacy OLS4 API (v2). It is not supported by the legacy OLS4 API, because the required entity listing behavior and response structure are only available in v2.

#### Key Features:

- **Availability**:
Only supported with the non-legacy OLS4 API (**v2**). The legacy OLS4 API does not provide the required support for this widget.

- **Structured entity listing**:
Displays ontology entities in a clean tabular layout with core fields such as **name** and **ID** for quick inspection.

- **Entity-type-aware metadata**:
Adapts the displayed information based on the entity type. For **properties**, the table includes **Domain** and **Range** columns. For **individuals**, it includes a **Type** column. For other entity types, only the common core fields are displayed.

- **Integrated search**:
Allows users to quickly find entities by name or identifier, improving navigation across large datasets.

- **Pagination support**:
Handles large ontology collections through paginated browsing, ensuring a responsive and manageable user experience.

- **Scalable exploration**:
Supports efficient inspection of extensive ontology content without overwhelming the interface.

- **Known limitation**:
The widget currently does not work correctly for **properties**. This is due to an issue in the **OLS4 API** where the required parameter for property-based queries is not properly handled, resulting in incomplete or non-functional results.
`.trim();

export const MappingListDetailDescription = `
The MappingListWidget is a table-based visualization component that displays mappings between ontology or terminology entities retrieved from the ColiConc Concordance API. Given an API endpoint and an entity IRI (\`source\`), it fetches the mappings of that concept and shows how it is connected to other concepts across terminologies.

#### Key Features:

- **Dynamic mapping retrieval**:
Fetches the mappings of the given IRI from the ColiConc mapping endpoint and displays them in real time.

- **View direction**:
The icon next to the search bar lets the user choose which mappings to show: those where the IRI is the **source**, those where it is the **target**, or **both directions**. The menu shows the entity's readable label in bold, or the last part of its IRI when no label is found.

- **No duplicate mappings**:
A mapping that appears more than once, such as a self-mapping (a → a) in both directions, is shown only once.

- **Human-readable labels**:
Resolves both the source and the target entities to readable labels through the OLS Gateway API, and falls back to their original ColiConc notation when no label is found.

- **Structured mapping table**:
Lists each mapping with its source, type, target, creator and creation date. The table can be sorted by any of these five columns, and long result sets are paginated.

- **Custom row color**:
The optional \`rowColor\` parameter sets the background of every other row. It defaults to a light pink.

- **Custom detail card color**:
The optional \`MappingDetailBackgroundColor\` parameter sets the background of the detail card opened underneath an expanded row. It defaults to a light pink.

- **ColiConc-based search**:
Filters the table by target notation and creator. The search runs on the data returned by ColiConc, not on the labels resolved later through the OLS Gateway API.

- **Mapping type filtering**:
Filters the table by SKOS mapping types such as \`exactMatch\`, \`closeMatch\`, \`broadMatch\`, \`narrowMatch\`, \`relatedMatch\` and \`mappingRelation\`.

- **Mapping type visualization**:
Marks every mapping type with a compact icon, making the different SKOS relations easier to tell apart at a glance.

- **Expandable mapping details**:
A toggle in the Mapping details column opens a detail card under the row, holding the schemes, dates, identifier and concordance of that mapping. The row stays highlighted while its card is open.

- **Mapping downloads**:
The detail card offers the mapping as JSON, CSV or TSV. The JSON links to the ColiConc server, while the CSV and TSV are written by the widget, because the server's own CSV leaves out the dates, the identifier, the concordance and the mapping URI.

- **Target entity metadata**:
An information icon next to a target opens that entity's metadata in a popup, loaded from the OLS Gateway API by its IRI. It is shown only for targets the gateway could resolve, and closes on its close button, a click outside it, or the Escape key.

- **Built-in help**:
A question mark button in the header explains what source, type and target mean, together with a small diagram of the relation between them.

- **Cross-terminology exploration**:
Shows how a single source concept is connected to concepts in other terminologies or classification systems.
`.trim();

export const MappingDetailDescription = `
The MappingDetailWidget shows one mapping of the ColiConc Concordance API in a compact card view. It takes an API endpoint, the IRI of the source entity and the IRI of the target entity, and fetches that mapping itself.

#### Key Features:

- **One mapping, picked by source and target**:
A source is usually mapped to several targets, so the source alone does not identify a mapping. The widget asks ColiConc for every mapping of the source and shows the one that points at the given target. When the source is not mapped to that target, the card says so instead of showing an empty mapping.

- **Mapping metadata at a glance**:
Shows the source and the target scheme, the date the mapping was last modified, its identifier, and the concordance it is part of. Each field falls back to a dash when the mapping does not carry it, the way mappings outside a concordance have no "Part of" value.

- **Mapping downloads**:
Offers the mapping as JSON, CSV or TSV. The JSON links to the ColiConc server, while the CSV and TSV are written by the widget, because the server's own CSV leaves out the dates, the identifier, the concordance and the mapping URI. Those two files hold the whole mapping, including the values the card itself does not show: the mapping type, both entities with their IRIs, the creator and the creation date.

- **Custom card color**:
The optional \`MappingDetailBackgroundColor\` parameter sets the background of the card, as any CSS color value. It defaults to a light pink.

- **Mapping feedback**:
Links to the ColiConc address a questionable mapping can be reported to, right where that mapping is shown.

- **Shared with the mapping list**:
MappingListWidget shows the same card underneath an expanded row. It renders the card directly out of the row the user expanded, so the table is not fetched a second time, and the card there carries a close button that collapses the row again.
`.trim();

export const EntityProviderHookDescription = `
The EntityProviderWidget specifies which terminology provider is responsible for a given entity. Unlike the other widgets it renders nothing:
it is a **data hook** plus a plain asynchronous function, so the consuming application keeps full control over the presentation.

The [TS4NFDI API Gateway](https://terminology.services.base4nfdi.de/documentation#gateway) federates several terminology software stacks
(e.g. OLS, OntoPortal, Skosmos) and reports the responsible one per entity in a \`provider\` block:

\`\`\`json
{
  "provider_type": "skosmos",
  "provider_api": "https://semanticlookup.zbmed.de/skosmos/rest/v1",
  "provider_name": "zbmed-skosmos"
}
\`\`\`

This information is specific to the TS4NFDI API Gateway, which is why \`api\` defaults to the gateway OLS endpoint. Plain OLS instances do not
return a \`provider\` block, so no provider can be resolved against them.

#### Usage

Inside a React component, via the \`useEntityProvider\` hook:

\`\`\`tsx
import { useEntityProvider } from "@ts4nfdi/terminology-service-suite";

function ProviderLabel() {
  const { provider, isLoading, isError } = useEntityProvider({
    ontologyId: "voc4cat",
    iri: "https://w3id.org/nfdi4cat/voc4cat_0000151",
  });

  if (isLoading) return <span>Loading…</span>;
  if (isError) return <span>Provider unavailable</span>;
  return <span>{provider ? provider.name : "Unknown provider"}</span>;
}
\`\`\`

Outside of React — in a service, loader or non-React application — via the plain function:

\`\`\`ts
import { getEntityProvider } from "@ts4nfdi/terminology-service-suite";

const provider = await getEntityProvider({
  ontologyId: "voc4cat",
  iri: "https://w3id.org/nfdi4cat/voc4cat_0000151",
});
console.log(provider?.name, provider?.type, provider?.api);
\`\`\`

#### Key Features:

- **No provider setup required**:
Deliberately implemented without \`react-query\`, so the hook can be dropped into any React application without mounting a
\`QueryClientProvider\` first. All the other widgets create their own client internally, which a hook cannot do.

- **Usable without React**:
\`getEntityProvider\` returns a single provider and \`getEntityProviders\` returns all of them, both as plain promises, so the same
logic serves React components, server code and vanilla JavaScript alike.

- **Multi-ontology aware**:
One IRI can resolve in several ontologies, each potentially served by a different provider. \`providers\` therefore lists every
occurrence, while \`provider\` offers the preferred one: the defining ontology if marked as such, otherwise the first result.

- **Unresolvable entities are not errors**:
If the IRI does not exist in the requested ontology, \`provider\` is undefined, \`providers\` is empty and \`isSuccess\` stays true.
Only genuine request failures set \`isError\`.

- **Request cancellation**:
In-flight requests are aborted when the inputs change or the component unmounts, so a superseded response can never overwrite a
newer one. Setting \`enabled\` to false defers fetching until an IRI is known.

- **Forward compatible**:
Besides the mapped \`name\`, \`type\` and \`api\` fields, the unmodified \`provider\` block is exposed as \`raw\`, so fields added by
future gateway versions remain accessible.
`.trim();

export const EntityProviderWidgetDescription = `
The EntityProviderWidget specifies which terminology provider is responsible for a given entity. 

The [TS4NFDI API Gateway](https://terminology.services.base4nfdi.de/documentation#gateway) federates several terminology software stacks
(e.g. OLS, OntoPortal, Skosmos) and reports the responsible one per entity in a \`provider\` block:

\`\`\`json
{
  "provider_type": "skosmos",
  "provider_api": "https://semanticlookup.zbmed.de/skosmos/rest/v1",
  "provider_name": "zbmed-skosmos"
}
\`\`\`

This information is specific to the TS4NFDI API Gateway, which is why \`api\` defaults to the gateway OLS endpoint. Plain OLS instances do not
return a \`provider\` block, so no provider can be resolved against them.
`.trim();
