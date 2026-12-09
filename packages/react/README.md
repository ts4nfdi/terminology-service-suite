# Usage

### Demo projects:

[A minimal Next.js React app using the NPM React package](https://github.com/ts4nfdi/react-widgets-demo-project)

### Projects, which use the widgets in production:

[TS4NFDI Service Portal](https://github.com/ts4nfdi/service-portal)

## Usage of the NPM package

1. Install the package

```
npm install @ts4nfdi/terminology-service-suite
```

2. Install peer dependencies

```
npm install @elastic/eui@115.0.0 @emotion/react@11.13.5 react@18.3.0 react-dom@18.3.0 react-query@3.39.2 axios@1.1.2 moment@2.30.1 @elastic/datemath@5.0.3 @emotion/css@11.13.5 @elastic/eui-theme-borealis@7.0.0
```

3. In the 'Docs' tab of the widgets in the React Storybook, a code snippet is provided in the `Show code` drop-down below the sample widget. Copy the snippet, add into your app and replace with your parameters. See example below:

```
<AutocompleteWidget
  api="https://semanticlookup.zbmed.de/ols/api/"
  placeholder="Search for a Concept"
  selectionChangedEvent={() => {console.log("selectionChangedEvent")}}
/>
```

4. Wrap inside QueryClientProvider  
   The widgets use react-query to fetch data. To make the widgets work properly, you have to wrap the component inside a `QueryClientProvider`. For help see [QueryClient](https://tanstack.com/query/v4/docs/reference/QueryClient?from=reactQueryV3&original=https://react-query-v3.tanstack.com/reference/QueryClient).

```
import {QueryClient, QueryClientProvider} from "react-query";

const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
    <AutocompleteWidget
        ...
    />
</QueryClientProvider>
```

### If you encounter any installation or integration errors, please open an issue to let us know!

## GraphViewWidget data sources

GraphViewWidget displays classes and supports **OLS and OntoPortal through built-in drivers**. You do not need to provide `graphDriver` for either service. Set `api` to the service URL. The optional `backendType` selects the built-in API backend matching that URL: `"ols"` or `"ontoportal"`. It defaults to `"ols"` when omitted; a supplied `graphDriver` overrides this selection. OntoPortal also requires `apiKey`:

```tsx
<GraphViewWidget
  api="https://data.biodivportal.gfbio.org/"
  backendType="ontoportal"
  apiKey={apiKey}
  ontologyId="DFGFO"
  iri="https://w3id.org/dfgfo/2024/111-03"
/>
```

Use the optional `graphDriver` prop only when you need a custom data source or want to override the built-in behavior. A custom driver handles its own requests and authentication and implements `getGraph(request): Promise<GraphData>`.

The request contains `iri`, `ontologyId`, and `mode` (`"normal"`, `"rootWalk"`, or `"hierarchy"`), plus optional `expand` and `parameter` values. Return nodes with `iri` and `label` (and optionally `level`), and edges with `source`, `target`, `uri`, and optionally `label`. For subclass edges, `source` is the child IRI and `target` is the parent IRI; use `http://www.w3.org/2000/01/rdf-schema#subClassOf` as `uri`.

For example, if your application loader already returns this graph shape:

```tsx
import {
  GraphData,
  type GraphDriver,
} from "@ts4nfdi/terminology-service-suite";

const graphDriver: GraphDriver = {
  async getGraph(request) {
    const { nodes, edges } = await loadGraph(request);
    return new GraphData(nodes, edges);
  },
};

<GraphViewWidget {...graphProps} graphDriver={graphDriver} />;
```

Here, `loadGraph` is your application's loader and `graphProps` contains the widget's usual configuration. Keep the driver instance stable across React renders. `GraphData`, `GraphDriver`, and `GraphRequest` are exported by the React package.

## Hints:

- **Vite:** There is an [Elastic UI issue](https://github.com/elastic/eui/issues/5463) using Vite and EUI versions <113.0.0. We recommend using TSS versions >6.12.0 and EUI versions >113.0.0. For TSS versions >6.0.0 and <6.12.0 we integrated a [workaround](https://github.com/ts4nfdi/terminology-service-suite/wiki/Why-patch%E2%80%90package-and-the-prepare-script%3F).
- **Next.js:** The TSS is a client library - in a Next.js app, the 'use client'-directive is needed. We can provide server functions at user request, e.g. `getBreadcrumbData()` to allow server side data fetching. [Pull request](https://github.com/ts4nfdi/terminology-service-suite/pull/269)
- **Next.js:** In Next.js apps, it may be necessary to explicitly import widget stylesheets. We tested this in a Next.js app and found that missing stylesheet imports can cause UI issues. The styles are available in [`packages/react/src/style/ts4nfdiStyles`](https://github.com/ts4nfdi/terminology-service-suite/tree/main/packages/react/src/style/ts4nfdiStyles). Copy the relevant stylesheet for the widget you use into your project and import it there. For example, when using `SearchResultsListWidget`, you may need to add and import `SearchResultStyle.css`.

# Usage of older versions

Versions older than 5.0 are published at GitHub.

To install the GitHub package, you need to authenticate to GitHub.com. Detailed documentation on this topic can be found [here](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-with-a-personal-access-token).

1. Create a Personal Access Token (PAT), see [Creating a personal access token (classic)](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-personal-access-token-classic). To download and install packages from a repository, your personal access token must have the `read:packages` [scope](https://docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages#about-scopes-and-permissions-for-package-registries), and your user account must have read permission.
2. Create a local `~/.npmrc` file add the following two lines to it. Replace `TOKEN` with your personal access token

```
//npm.pkg.github.com/:_authToken=TOKEN
@ts4nfdi:registry=https://npm.pkg.github.com
```

3. Install the package

```
npm install @ts4nfdi/terminology-service-suite
```

4. Install peer dependencies (package versions depend on the respective widget version)

```
npm install @elastic/eui@102.0.0 @emotion/react@11.13.5 react@18.3 react-dom@18.3 react-query@3.39.2 axios@1.1.2 moment@2.30.1 @elastic/datemath@5.0.3
```

5. Implement as described above.

# Development instructions

https://github.com/ts4nfdi/terminology-service-suite/wiki/Development-instructions
