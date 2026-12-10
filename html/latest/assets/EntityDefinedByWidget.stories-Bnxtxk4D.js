import{o as u,x as A,p as O,z as T,B as f,w as _,l as I,az as D}from"./provider-CGUhcwmm.js";import{E as N,Z as l}from"./globals-BRPlzodq.js";import"./index-BN3WpSPn.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";/* empty css                  */import"./EntityDefinedByPresentation-DtrrBc9M.js";/* empty css                                    */import"./ExpandableOntologyBadgeList-DhL3MBoC.js";import"./OntologyBadge-CQWMNfoB.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";const b={...I,..._,...f,...T,...O,...A,...u},v={api:"",useLegacy:!1,iri:"",ontologyId:"",entityType:"term",parameter:"",onNavigateToOntology:"Console message"},E={iri:"http://purl.obolibrary.org/obo/MONDO_0005015",api:N,entityType:"term",ontologyId:"efo",useLegacy:!0},B={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:l,ontologyId:"foodon",useLegacy:!1},$={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:l,entityType:"term",ontologyId:"foodon",useLegacy:!0};let L=0;function S(){return L++}const V={title:"Additional Entity Metadata/EntityDefinedByWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:D}}},render:e=>{const i=S();return`
<div id="entity_defined_by_widget_container_${i}"></div>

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
    document.querySelector('#entity_defined_by_widget_container_${i}')
)
<\/script>
        `},argTypes:b,args:v},t={args:E},o={args:B},r={args:$};var a,n,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: emptyInDefiningOntologyArgs
}`,...(p=(n=t.parameters)==null?void 0:n.docs)==null?void 0:p.source}}};var s,y,g;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: v2ApiFOODONArgs
}`,...(g=(y=o.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var c,m,d;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: legacyApiArgs
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};const X=["emptyInDefiningOntology","v2ApiFOODON","legacyApi"];export{X as __namedExportsOrder,V as default,t as emptyInDefiningOntology,r as legacyApi,o as v2ApiFOODON};
