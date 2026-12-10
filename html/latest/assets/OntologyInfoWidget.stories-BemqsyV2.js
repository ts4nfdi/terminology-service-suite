import{u as S,o as L,v as P,x as $,y as D,p as x,ad as U,C as j,l as C,bG as M}from"./provider-foVDN_JL.js";import{E as p,T as R,Z as B}from"./globals--TyacGVf.js";import{c as q,j as Z}from"./client-DFp2fd_t.js";import{W as k}from"./OntologyInfoWidget-CYdBK1Bb.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";/* empty css                                 *//* empty css                  */import"./OntologyBadge-CDfETduR.js";import"./badge-DrNA_g8C.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-wdlmnA8L.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-DRy9rGJ4.js";import"./ClassExpression-BPJI-bX8.js";import"./ExpandableOntologyBadgeList-DrI9xkfy.js";import"./Tooltip-HBv1dJKf.js";import"./icon_tip-DDNGDpCu.js";import"./tool_tip-19D-LXIY.js";import"./reposition_on_scroll-Cz-OzxNz.js";import"./shadow-DI4cW_kR.js";import"./panel-DXlyosMB.js";import"./portal-DgSOguz_.js";import"./useCombinedRefs-Crz01-E9.js";import"./card-DWvDo9gP.js";import"./spacer-Dje_C2_3.js";import"./button-CugAUulH.js";import"./_button_display-BVrXIMzR.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./title-CgbAEzAo.js";import"./flex_item-BpKOwFxD.js";const{expect:Uo,waitFor:jo}=__STORYBOOK_MODULE_TEST__,F={...C,...j,...U,...x,...D,...$,...P,...L,...S},G={api:"",useLegacy:!0,ontologyId:"",hasTitle:!0,showBadges:!0,parameter:"",onNavigateToEntity:"Console message",onNavigateToOntology:"Console message",onNavigateToDisambiguate:"Console message"},K={api:B,ontologyId:"atc"},Y={api:B,ontologyId:"ncit"},z={api:p,useLegacy:!1,ontologyId:"mp"},H={api:p,useLegacy:!1,ontologyId:"afo",onNavigateToEntity:"Navigate to EBI page",onNavigateToOntology:"Navigate to EBI page",onNavigateToDisambiguate:"Navigate to EBI page"},J={api:p,useLegacy:!1,ontologyId:"uberon",hasTitle:!0,showBadges:!0},Q={api:R,useLegacy:!1,ontologyId:"ohdab"},c=new WeakMap;function V(o,t){let e=c.get(t);e||(e=q.createRoot(t),c.set(t,e)),e.render(Z.jsx(k,{...o}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createOntologyInfo:V};let X=0;function oo(){return X++}const Co={title:"Ontology Metadata/OntologyInfoWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:M}}},render:o=>{const t=oo();return`
<div id="ontology_info_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createOntologyInfo(
    {
        ontologyId:"${o.ontologyId}",
        api:"${o.api}",
        parameter:"${o.parameter}",
        useLegacy:${o.useLegacy},
        hasTitle:${o.hasTitle},
        showBadges:${o.showBadges},
        width:${o.width},
        onNavigateToEntity:${o.onNavigateToEntity},
        onNavigateToOntology:${o.onNavigateToOntology},
        onNavigateToDisambiguate:${o.onNavigateToDisambiguate},
        className:${o.className}
    },
    document.querySelector('#ontology_info_widget_container_${t}')
)
<\/script>
        `},argTypes:F,args:G},a={args:K},r={args:Y},s={args:z},n={args:H},g={args:J},i={args:Q};var d,m,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: OntologyInfoWidget1Args
}`,...(y=(m=a.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var l,I,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: OntologyInfoWidget2Args
}`,...(u=(I=r.parameters)==null?void 0:I.docs)==null?void 0:u.source}}};var O,f,T;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: OntologyInfoWidgetOLS4APIArgs
}`,...(T=(f=s.parameters)==null?void 0:f.docs)==null?void 0:T.source}}};var N,v,A;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: NavigateToEBIPageArgs
}`,...(A=(v=n.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var W,E,_;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: OntologyInfoWidgetUberon
}`,...(_=(E=g.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var h,w,b;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: OntologyInfoWidgetOhdab
}`,...(b=(w=i.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};const Mo=["OntologyInfoWidget1","OntologyInfoWidget2","OntologyInfoWidgetOLS4API","NavigateToEBIPage","OntologyInfoUberon","OntologyInfoOhdab"];export{n as NavigateToEBIPage,i as OntologyInfoOhdab,g as OntologyInfoUberon,a as OntologyInfoWidget1,r as OntologyInfoWidget2,s as OntologyInfoWidgetOLS4API,Mo as __namedExportsOrder,Co as default};
