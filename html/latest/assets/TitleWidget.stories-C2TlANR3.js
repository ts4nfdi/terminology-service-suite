import{a7 as J,a6 as K,c as X,x as Y,bC as tt,bD as et,p as rt,w as ot,au as at,B as it,l as st,bE as nt}from"./provider-foVDN_JL.js";import{E as F,Z as e}from"./globals--TyacGVf.js";import"./index-eEef2KRr.js";import"./client-DFp2fd_t.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./OlsThingApi-C0Irky9Q.js";import"./TitlePresentation-CuMjrSuJ.js";/* empty css                          */import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./link-DFSw_tFd.js";import"./href_validator-B8HQpRtP.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./screen_reader_only-CjnVyUXN.js";const lt={...st,...it,...at,...ot,...rt,...et,...tt,...Y,...X,...K,...J},gt={api:"",useLegacy:!0,iri:"",ontologyId:"",thingType:"term",titleText:"",defaultValue:"",className:"",parameter:""},ct={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",thingType:"term"},pt={iri:"http://purl.obolibrary.org/obo/NCIT",api:e,ontologyId:"ncit",thingType:"ontology"},ut={api:F,iri:"http://purl.obolibrary.org/obo/IAO_0000631",thingType:"term",parameter:""},mt={iri:"http://purl.obolibrary.org/obo/NCIT_C29",api:e,ontologyId:"ncit",thingType:"term",titleText:"title text"},G={iri:"http://purl.obolibrary.org/obo/NCIT_C29",api:e,ontologyId:"ncit",thingType:"term"},yt={api:F,iri:"http://identifiers.org/uniprot/Q9VAM9",thingType:"term",parameter:""},dt={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",thingType:"term",className:"custom-title-style"},Tt={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",thingType:"term",className:"none"},ht={iri:"http://purl.obolibrary.org/obo/NCIT",api:e,ontologyId:"ncit",thingType:"ontology",onNavigateTo:(t,r,H)=>{console.log("Navigation with IRI, ontologyId and thingType.",t,r,H)}},It={iri:"http://purl.obolibrary.org/obo/NCIT",api:e,ontologyId:"ncit",thingType:"ontology",href:"/"};let At=0;function bt(){return At++}const Ut={title:"Entity Metadata/TitleWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:nt}}},render:t=>{const r=bt();return`
<div id="title_widget_container_${r}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createTitle(
    {
        iri:"${t.iri}",
        ontologyId:"${t.ontologyId}",
        api:"${t.api}",
        titleText:"${t.titleText}",
        thingType:"${t.thingType}",
        parameter:"${t.parameter}",
        useLegacy:"${t.useLegacy}",
        defaultValue:"${t.defaultValue}",
        className:"${t.className}",
        onNavigateTo:${t.onNavigateTo},
        href:"${t.href}",
    },
    document.querySelector('#title_widget_container_${r}')
)
<\/script>
        `},argTypes:lt,args:gt},o={args:ct},a={args:pt},i={args:ut},s={args:mt},n={args:G},l={args:G},g={args:yt},c={args:dt},p={args:Tt},u={args:ht},m={args:It};var y,d,T;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: TitleWidgetDefaultArgs
}`,...(T=(d=o.parameters)==null?void 0:d.docs)==null?void 0:T.source}}};var h,I,A;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: OntologyTitleArgs
}`,...(A=(I=a.parameters)==null?void 0:I.docs)==null?void 0:A.source}}};var b,f,W;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs
}`,...(W=(f=i.parameters)==null?void 0:f.docs)==null?void 0:W.source}}};var O,S,N;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: TitleWidgetWithTitleTextArgs
}`,...(N=(S=s.parameters)==null?void 0:S.docs)==null?void 0:N.source}}};var D,C,_;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: IncorrectIriWithoutDefaultValueArgs
}`,...(_=(C=n.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};var v,x,$;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: IncorrectIriWithoutDefaultValueArgs
}`,...($=(x=l.parameters)==null?void 0:x.docs)==null?void 0:$.source}}};var V,L,E;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs
}`,...(E=(L=g.parameters)==null?void 0:L.docs)==null?void 0:E.source}}};var w,k,U;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: WithStylesArgs
}`,...(U=(k=c.parameters)==null?void 0:k.docs)==null?void 0:U.source}}};var B,M,P;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: WithoutStylesArgs
}`,...(P=(M=p.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var Z,j,q;u.parameters={...u.parameters,docs:{...(Z=u.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: OntologyTitleCustomOnNavigateArgs
}`,...(q=(j=u.parameters)==null?void 0:j.docs)==null?void 0:q.source}}};var Q,R,z;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: OntologyTitleCustomLinkArgs
}`,...(z=(R=m.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};const Bt=["TitleWidgetDefault","OntologyTitle","SelectingDefiningOntology","TitleWidgetWithTitleText","IncorrectIriWithDefaultValue","IncorrectIriWithoutDefaultValue","DefiningOntologyUnavailable","WithStyles","WithoutStyles","OntologyTitleCustomOnNavigate","OntologyTitleCustomLink"];export{g as DefiningOntologyUnavailable,n as IncorrectIriWithDefaultValue,l as IncorrectIriWithoutDefaultValue,a as OntologyTitle,m as OntologyTitleCustomLink,u as OntologyTitleCustomOnNavigate,i as SelectingDefiningOntology,o as TitleWidgetDefault,s as TitleWidgetWithTitleText,c as WithStyles,p as WithoutStyles,Bt as __namedExportsOrder,Ut as default};
