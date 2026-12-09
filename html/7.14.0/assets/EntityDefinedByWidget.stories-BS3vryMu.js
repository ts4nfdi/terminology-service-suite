import{o as T,x as f,p as A,z as _,B as D,w as I,l as B,ay as E}from"./provider-foVDN_JL.js";import{E as N,Z as u}from"./globals-p90pkwp0.js";import"./index-BF50k-et.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";/* empty css                  */import"./EntityDefinedByPresentation-DCvGAkFm.js";/* empty css                                    */import"./ExpandableOntologyBadgeList-DrI9xkfy.js";import"./OntologyBadge-CDfETduR.js";import"./badge-DrNA_g8C.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-wdlmnA8L.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-DRy9rGJ4.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";const{expect:b,waitFor:v,within:$}=__STORYBOOK_MODULE_TEST__,w={...B,...I,...D,..._,...A,...f,...T},L={api:"",useLegacy:!1,iri:"",ontologyId:"",entityType:"term",parameter:"",onNavigateToOntology:"Console message"},S={iri:"http://purl.obolibrary.org/obo/MONDO_0005015",api:N,entityType:"term",ontologyId:"efo",useLegacy:!0},W={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:u,ontologyId:"foodon",useLegacy:!1},x={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:u,entityType:"term",ontologyId:"foodon",useLegacy:!0},n=async({canvasElement:e})=>{const t=$(e);await v(async()=>{const O=t.getByTestId("entity-defined-by");await b(O).toBeInTheDocument()},{timeout:3e3})};let P=0;function h(){return P++}const oe={title:"Additional Entity Metadata/EntityDefinedByWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:E}}},render:e=>{const t=h();return`
<div id="entity_defined_by_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityDefinedBy(
    {
        iri:"${e.iri}",
        api:"${e.api}",
        ontologyId:"${e.ontologyId}",
        entityType:"${e.entityType}",
        parameter:"${e.parameter}",
        useLegacy:${e.useLegacy},
        onNavigateToOntology:${e.onNavigateToOntology},
        className:${e.className}
    },
    document.querySelector('#entity_defined_by_widget_container_${t}')
)
<\/script>
        `},argTypes:w,args:L},o={args:S,play:n},i={args:W,play:n},r={args:x,play:n};var a,y,p;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: emptyInDefiningOntologyArgs,
  play: commonEntityDefinedByWidgetPlay
}`,...(p=(y=o.parameters)==null?void 0:y.docs)==null?void 0:p.source}}};var s,c,g;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: v2ApiFOODONArgs,
  play: commonEntityDefinedByWidgetPlay
}`,...(g=(c=i.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var m,d,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: legacyApiArgs,
  play: commonEntityDefinedByWidgetPlay
}`,...(l=(d=r.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};const ie=["emptyInDefiningOntology","v2ApiFOODON","legacyApi"];export{ie as __namedExportsOrder,oe as default,o as emptyInDefiningOntology,r as legacyApi,i as v2ApiFOODON};
