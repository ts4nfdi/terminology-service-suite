import{c as h,au as f,p as _,x as I,w as O,B as S,av as $,aw as b,l as E,ax as x}from"./provider-foVDN_JL.js";import{E as a,Z as v}from"./globals--TyacGVf.js";import"./index-B935A6pM.js";import"./client-DFp2fd_t.js";import"./DescriptionWidget-Hzvc8b_o.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./OlsThingApi-C0Irky9Q.js";import"./DescriptionPresentation-sxpCcuEt.js";/* empty css                                */import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";const N={...E,...b,...$,...S,...O,...I,..._,...f,...h},W={api:"",iri:"",useLegacy:!0,ontologyId:"",thingType:"term",descText:"",color:"",className:"",parameter:""},w={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:v,ontologyId:"ncit",thingType:"term"},L={api:a,iri:"http://purl.obolibrary.org/obo/IAO_0000631",thingType:"term",parameter:""},F={api:a,iri:"http://identifiers.org/uniprot/Q9VAM9",thingType:"term",parameter:""},U={api:a,iri:"http://identifiers.org/uniprot/Q9VA",thingType:"term",parameter:""};let B=0;function M(){return B++}const K={title:"Entity Metadata/DescriptionWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:x}}},render:e=>{const s=M();return`
<div id="description_widget_container_${s}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createDescription(
    {
        iri:"${e.iri}",
        ontologyId:"${e.ontologyId}",
        api:"${e.api}",
        descText:"${e.descText}",
        thingType:"${e.thingType}",
        parameter:"${e.parameter}",
        color:"${e.color}",
        useLegacy:"${e.useLegacy}",
        className:"${e.className}",
        
    },
    document.querySelector('#description_widget_container_${s}')
)
<\/script>
        `},argTypes:N,args:W},r={args:w},t={args:L},o={args:F},i={args:U};var n,p,c;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: DescriptionWidget1Args
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var g,m,d;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs
}`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var l,y,u;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs
}`,...(u=(y=o.parameters)==null?void 0:y.docs)==null?void 0:u.source}}};var T,A,D;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: ErrorFetchingDataArgs
}`,...(D=(A=i.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};const R=["DescriptionWidget1","SelectingDefiningOntology","DefiningOntologyUnavailable","ErrorFetchingData"];export{o as DefiningOntologyUnavailable,r as DescriptionWidget1,i as ErrorFetchingData,t as SelectingDefiningOntology,R as __namedExportsOrder,K as default};
