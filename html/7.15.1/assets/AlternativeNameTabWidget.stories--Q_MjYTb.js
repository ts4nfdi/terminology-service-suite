import{c as _,x as v,p as N,z as f,B as I,w as O,l as S,aZ as D}from"./provider-foVDN_JL.js";import{Z as $,E as b}from"./globals--TyacGVf.js";import"./index-D6Lwlidi.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./AlternativeNameTabPresentation-GWNHE8uC.js";/* empty css                               */import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./_button-1UbPtTmu.js";import"./flex_group-BV5tNp_M.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./flex_item-BpKOwFxD.js";const W={...S,...O,...I,...f,...N,...v,..._},x={api:"",useLegacy:!0,iri:"",ontologyId:"",entityType:"term",className:"",parameter:""},E={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:$,entityType:"term",ontologyId:"ncit"},h={api:b,iri:"http://purl.obolibrary.org/obo/IAO_0000631",entityType:"term",parameter:""},q={api:b,iri:"http://identifiers.org/uniprot/Q9VAM9",entityType:"term",parameter:""},w={api:"https://example.com/nonexistent/",iri:"http://purl.obolibrary.org/obo/NCIT_C2985",entityType:"term",ontologyId:"ncit",parameter:""};let L=0;function C(){return L++}const K={title:"Entity Metadata/AlternativeNameTabWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:D}}},render:e=>{const o=C();return`
<div id="alternative_name_tab_widget_container_${o}"></div>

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
    document.querySelector('#alternative_name_tab_widget_container_${o}')
)
<\/script>
        `},argTypes:W,args:x},t={args:E},r={args:h},a={args:q},i={args:w};var n,s,p;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: AlternativeNameTabWidget1Args
}`,...(p=(s=t.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var g,c,m;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var l,y,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs
}`,...(d=(y=a.parameters)==null?void 0:y.docs)==null?void 0:d.source}}};var u,A,T;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: RequestFailedArgs
}`,...(T=(A=i.parameters)==null?void 0:A.docs)==null?void 0:T.source}}};const X=["AlternativeNameTabWidget1","SelectingDefiningOntology","DefiningOntologyUnavailable","RequestFailed"];export{t as AlternativeNameTabWidget1,a as DefiningOntologyUnavailable,i as RequestFailed,r as SelectingDefiningOntology,X as __namedExportsOrder,K as default};
