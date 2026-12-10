import{x as A,p as _,z as R,B as O,w as I,l as S,a$ as D}from"./provider-CGUhcwmm.js";import{E as s}from"./globals-BRPlzodq.js";import"./index-CGpzRcKo.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./CrossRefTabPresentation-D5WnRRGE.js";/* empty css                             */import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";import"./_button-BP895Vhi.js";import"./flex_group-BTQX8J8G.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./flex_item-CpZqag_3.js";const $={...S,...I,...O,...R,..._,...A},C={api:"",iri:"",useLegacy:!0,ontologyId:"",entityType:"term",parameter:""},x={iri:"http://purl.obolibrary.org/obo/RXNO_0000138",api:s,entityType:"term",ontologyId:"rxno",parameter:""},W={api:s,iri:"http://purl.obolibrary.org/obo/IAO_0000631",entityType:"term",parameter:""},v={api:s,iri:"http://identifiers.org/uniprot/Q9VAM9",entityType:"term",parameter:""},N={api:"https://example.com/nonexistent/",iri:"http://purl.obolibrary.org/obo/RXNO_0000138",entityType:"term",ontologyId:"rxno",parameter:""};let h=0;function q(){return h++}const H={title:"Additional Entity Metadata/CrossRefTabWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:D}}},render:e=>{const i=q();return`
<div id="cross_ref_tab_widget_container_${i}"></div>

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
    document.querySelector('#cross_ref_tab_widget_container_${i}')
)
<\/script>
        `},argTypes:$,args:C},r={args:x},t={args:W},o={args:v},a={args:N};var n,p,g;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: CrossRefTabWidget1Args
}`,...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var c,m,y;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs
}`,...(y=(m=t.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var d,l,u;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs
}`,...(u=(l=o.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var f,T,b;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: RequestFailedArgs
}`,...(b=(T=a.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};const J=["CrossRefTabWidget1","SelectingDefiningOntology","DefiningOntologyUnavailable","RequestFailed"];export{r as CrossRefTabWidget1,o as DefiningOntologyUnavailable,a as RequestFailed,t as SelectingDefiningOntology,J as __namedExportsOrder,H as default};
