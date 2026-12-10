import{o as h,ar as F,as as w,x as L,p as x,z as U,B as M,w as P,l as Z,at as j}from"./provider-foVDN_JL.js";import{Z as e,E as v}from"./globals--TyacGVf.js";import"./index-Cx1Oyp26.js";import"./client-DFp2fd_t.js";import"./BreadcrumbWidget-BT5KuXTc.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./OntologyBadge-CDfETduR.js";import"./badge-DrNA_g8C.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-wdlmnA8L.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-DRy9rGJ4.js";import"./BreadcrumbPresentation-DSmBOkWR.js";/* empty css                               */const q={...Z,...P,...M,...U,...x,...L,...w,...F,...h},z={api:"",useLegacy:!0,iri:"",ontologyId:"",entityType:"term",colorFirst:"",colorSecond:"",parameter:"",onNavigateToOntology:"Console message"},Q={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",entityType:"term",parameter:""},V={api:v,iri:"http://purl.obolibrary.org/obo/IAO_0000631",entityType:"term",parameter:""},k={api:v,iri:"http://identifiers.org/uniprot/Q9VAM9",entityType:"term",parameter:""},G={iri:"http://purl.obolibrary.org/obo/NCIT_C2985987654345678",api:e,ontologyId:"ncit",entityType:"term",parameter:""},H={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",entityType:"term",parameter:"",colorFirst:"red",colorSecond:"grey"},J={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",entityType:"term",parameter:"",colorFirst:"#eced8e",colorSecond:"#8eaeed",className:"custom-breadcrumb-style"},K={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",api:e,ontologyId:"ncit",entityType:"term",parameter:"",entity:{properties:{iri:"http://purl.obolibrary.org/obo/NCIT_C2985",ontologyId:"ncit",shortForm:"NCIT_C2985"}}};let R=0;function X(){return R++}const br={title:"Additional Entity Metadata/BreadcrumbWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:j}}},render:r=>{const p=X();return`
<div id="breadcrumb_widget_container_${p}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createBreadcrumb(
    {
        iri:"${r.iri}",
        ontologyId:"${r.ontologyId}",
        api:"${r.api}",
        entityType:"${r.entityType}",
        useLegacy:${r.useLegacy},
        colorFirst:"${r.colorFirst}",
        colorSecond:"${r.colorSecond}",
        parameter:"${r.parameter}",
        onNavigateToOntology:${r.onNavigateToOntology},
        className: "${r.className}"
    },
    document.querySelector('#breadcrumb_widget_container_${p}')
)
<\/script>
        `},argTypes:q,args:z},o={args:Q},t={args:V},a={args:k},i={args:G},s={args:H},n={args:J},c={args:K};var g,m,l;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: BreadcrumbWidgetDefaultArgs
}`,...(l=(m=o.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var d,y,u;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs
}`,...(u=(y=t.parameters)==null?void 0:y.docs)==null?void 0:u.source}}};var b,T,A;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs
}`,...(A=(T=a.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var C,I,S;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: ErrorBreadcrumbWidgetArgs
}`,...(S=(I=i.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};var _,f,N;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: CustomColorsArgs
}`,...(N=(f=s.parameters)==null?void 0:f.docs)==null?void 0:N.source}}};var B,O,D;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: CustomStyleArgs
}`,...(D=(O=n.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var E,W,$;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: EntityInputArgs
}`,...($=(W=c.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};const Tr=["BreadcrumbWidgetDefault","SelectingDefiningOntology","DefiningOntologyUnavailable","ErrorBreadcrumbWidget","CustomColors","CustomStyle","EntityInput"];export{o as BreadcrumbWidgetDefault,s as CustomColors,n as CustomStyle,a as DefiningOntologyUnavailable,c as EntityInput,i as ErrorBreadcrumbWidget,t as SelectingDefiningOntology,Tr as __namedExportsOrder,br as default};
