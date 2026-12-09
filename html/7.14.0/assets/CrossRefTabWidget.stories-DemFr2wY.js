import{x as A,p as O,z as C,B as I,w as S,l as W,a_ as D}from"./provider-foVDN_JL.js";import{E as n}from"./globals-p90pkwp0.js";import"./index-CSZQVA4o.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./CrossRefTabPresentation-CAu86sWs.js";/* empty css                             */import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./_button-1UbPtTmu.js";import"./flex_group-BV5tNp_M.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./flex_item-BpKOwFxD.js";const{expect:w,waitFor:x,within:$}=__STORYBOOK_MODULE_TEST__,v={...W,...S,...I,...C,...O,...A},h={api:"",iri:"",useLegacy:!0,ontologyId:"",entityType:"term",parameter:""},E={iri:"http://purl.obolibrary.org/obo/RXNO_0000138",api:n,entityType:"term",ontologyId:"rxno",parameter:""},N={api:n,iri:"http://purl.obolibrary.org/obo/IAO_0000631",entityType:"term",parameter:""},P={api:n,iri:"http://identifiers.org/uniprot/Q9VAM9",entityType:"term",parameter:""},q={api:"https://example.com/nonexistent/",iri:"http://purl.obolibrary.org/obo/RXNO_0000138",entityType:"term",ontologyId:"rxno",parameter:""},i=async({canvasElement:e})=>{const t=$(e);await x(async()=>{const R=t.getByTestId("cross-ref");await w(R).toBeInTheDocument()},{timeout:3e3})};let B=0;function F(){return B++}const ee={title:"Additional Entity Metadata/CrossRefTabWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:D}}},render:e=>{const t=F();return`
<div id="cross_ref_tab_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createCrossRefTab(
    {
        iri:"${e.iri}",
        api:"${e.api}",
        ontologyId:"${e.ontologyId}",
        entityType:"${e.entityType}",
        parameter:"${e.parameter}",
        useLegacy:"${e.useLegacy}",
        className:"${e.className}"
    },
    document.querySelector('#cross_ref_tab_widget_container_${t}')
)
<\/script>
        `},argTypes:v,args:h},r={args:E,play:i},o={args:N,play:i},a={args:P,play:i},s={args:q,play:i};var p,c,g;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: CrossRefTabWidget1Args,
  play: commonCrossRefWidgetPlay
}`,...(g=(c=r.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var m,y,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs,
  play: commonCrossRefWidgetPlay
}`,...(l=(y=o.parameters)==null?void 0:y.docs)==null?void 0:l.source}}};var d,u,f;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs,
  play: commonCrossRefWidgetPlay
}`,...(f=(u=a.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var T,_,b;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: RequestFailedArgs,
  play: commonCrossRefWidgetPlay
}`,...(b=(_=s.parameters)==null?void 0:_.docs)==null?void 0:b.source}}};const te=["CrossRefTabWidget1","SelectingDefiningOntology","DefiningOntologyUnavailable","RequestFailed"];export{r as CrossRefTabWidget1,a as DefiningOntologyUnavailable,s as RequestFailed,o as SelectingDefiningOntology,te as __namedExportsOrder,ee as default};
