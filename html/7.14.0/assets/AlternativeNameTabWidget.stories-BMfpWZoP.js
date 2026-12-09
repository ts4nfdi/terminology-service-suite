import{c as N,x as I,p as O,z as f,B as S,w as D,l as W,aZ as w}from"./provider-foVDN_JL.js";import{Z as $,E as v}from"./globals-p90pkwp0.js";import"./index-D6Lwlidi.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./AlternativeNameTabPresentation-GWNHE8uC.js";/* empty css                               */import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./_button-1UbPtTmu.js";import"./flex_group-BV5tNp_M.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./flex_item-BpKOwFxD.js";const{expect:E,waitFor:P,within:h}=__STORYBOOK_MODULE_TEST__,x={...W,...D,...S,...f,...O,...I,...N},B={api:"",useLegacy:!0,iri:"",ontologyId:"",entityType:"term",className:"",parameter:""},L={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:$,entityType:"term",ontologyId:"ncit"},q={api:v,iri:"http://purl.obolibrary.org/obo/IAO_0000631",entityType:"term",parameter:""},F={api:v,iri:"http://identifiers.org/uniprot/Q9VAM9",entityType:"term",parameter:""},R={api:"https://example.com/nonexistent/",iri:"http://purl.obolibrary.org/obo/NCIT_C2985",entityType:"term",ontologyId:"ncit",parameter:""},n=async({canvasElement:e})=>{const t=h(e);await P(async()=>{const _=t.getByTestId("alternative-name");await E(_).toBeInTheDocument()},{timeout:3e3})};let U=0;function C(){return U++}const ae={title:"Entity Metadata/AlternativeNameTabWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:w}}},render:e=>{const t=C();return`
<div id="alternative_name_tab_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createAlternativeNameTab(
    {
        iri:"${e.iri}",
        api:"${e.api}",
        ontologyId:"${e.ontologyId}",
        entityType:"${e.entityType}",
        parameter:"${e.parameter}",
        useLegacy:"${e.useLegacy}",
        className:"${e.className}"
    },
    document.querySelector('#alternative_name_tab_widget_container_${t}')
)
<\/script>
        `},argTypes:x,args:B},a={args:L,play:n},r={args:q,play:n},o={args:F,play:n},i={args:R,play:n};var s,p,m;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: AlternativeNameTabWidget1Args,
  play: commonAlternativeNameTabWidgetPlay
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var c,l,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs,
  play: commonAlternativeNameTabWidgetPlay
}`,...(g=(l=r.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var y,d,T;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs,
  play: commonAlternativeNameTabWidgetPlay
}`,...(T=(d=o.parameters)==null?void 0:d.docs)==null?void 0:T.source}}};var u,A,b;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: RequestFailedArgs,
  play: commonAlternativeNameTabWidgetPlay
}`,...(b=(A=i.parameters)==null?void 0:A.docs)==null?void 0:b.source}}};const re=["AlternativeNameTabWidget1","SelectingDefiningOntology","DefiningOntologyUnavailable","RequestFailed"];export{a as AlternativeNameTabWidget1,o as DefiningOntologyUnavailable,i as RequestFailed,r as SelectingDefiningOntology,re as __namedExportsOrder,ae as default};
