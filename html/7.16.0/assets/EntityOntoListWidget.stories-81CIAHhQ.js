import{o as _,x,p as I,z as v,B as L,w as b,l as D,aA as E}from"./provider-CGUhcwmm.js";import{E as T,Z as N}from"./globals-BRPlzodq.js";import"./index-B_RIxzpq.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";/* empty css                  */import"./EntityOntoListPresentation-Co83GHNI.js";/* empty css                                   */import"./ExpandableOntologyBadgeList-DhL3MBoC.js";import"./OntologyBadge-CQWMNfoB.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";const f={...D,...b,...L,...v,...I,...x,..._},$={api:"",useLegacy:!1,iri:"",ontologyId:"",entityType:"term",parameter:"",onNavigateToOntology:"Console message"},B={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:N,entityType:"term",ontologyId:"ncbitaxon",useLegacy:!1},S={iri:"http://purl.obolibrary.org/obo/NCBITaxon_10090",api:N,ontologyId:"foodon",useLegacy:!1},C={iri:"http://purl.obolibrary.org/obo/MONDO_0005015",api:T,entityType:"term",ontologyId:"efo",useLegacy:!0},M={iri:"http://purl.obolibrary.org/obo/HP_0000819",api:T,ontologyId:"hp",useLegacy:!0};let h=0;function w(){return h++}const et={title:"Additional Entity Metadata/EntityOntoListWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:E}}},render:t=>{const i=w();return`
<div id="entity_onto_list_widget_container_${i}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityOntoList(
    {
        iri:"${t.iri}",
        api:"${t.api}",
        ontologyId:"${t.ontologyId}",
        entityType:"${t.entityType}",
        parameter:"${t.parameter}",
        useLegacy:"${t.useLegacy}",
        onNavigateToOntology:${t.onNavigateToOntology},
        className:"${t.className}"
    },
    document.querySelector('#entity_onto_list_widget_container_${i}')
)
<\/script>
        `},argTypes:f,args:$},o={args:B},e={args:S},r={args:C},a={args:M};var s,p,n;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: v2ApiNCBITaxonArgs
}`,...(n=(p=o.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};var c,y,g;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: v2ApiFOODONArgs
}`,...(g=(y=e.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var m,d,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: legacyApiArgs
}`,...(l=(d=r.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var u,A,O;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: exceedsMaxDisplayArgs
}`,...(O=(A=a.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};const rt=["v2ApiNCBITaxon","v2ApiFOODON","legacyApi","exceedsMaxDisplay"];export{rt as __namedExportsOrder,et as default,a as exceedsMaxDisplay,r as legacyApi,e as v2ApiFOODON,o as v2ApiNCBITaxon};
