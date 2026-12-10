import{u as ro,o as eo,v as ao,w as io,x as so,y as no,p as po,z as go,B as mo,C as co,l as yo,F as lo}from"./provider-CGUhcwmm.js";import{T as to,Z as T,E as e}from"./globals-BRPlzodq.js";import{c as uo,j as Io}from"./client-DFp2fd_t.js";import{W as To}from"./EntityInfoWidget-De2J_Rgv.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./ClassExpression-HnOSbb7s.js";import"./OntologyBadge-CQWMNfoB.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./ExpandableOntologyBadgeList-DhL3MBoC.js";import"./Tooltip-BuxFNPxc.js";import"./icon_tip-B-zDUaQB.js";import"./tool_tip-D9fgB_Vl.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./shadow-C3r1EJ72.js";import"./panel-BCQO2hVk.js";import"./portal-BoA2f7-R.js";import"./useCombinedRefs-Crz01-E9.js";/* empty css                               *//* empty css                                *//* empty css                                    *//* empty css                  *//* empty css                                   *//* empty css                        */import"./MathFormulaWidget-FHHYjoYo.js";import"./purify.es-5AjVNlXF.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";/* empty css                        *//* empty css                               *//* empty css                             */import"./ts4nfdiGraphStyle-DEBK50Pl.js";/* empty css                                 */import"./model-viewer-BNdxy5m2.js";/* empty css                          */import"./card-BHoIW5Zi.js";import"./spacer-B9TOmHlm.js";import"./button-Ban99pZb.js";import"./_button_display-BKy0Zf-O.js";import"./title-CCbv0cWg.js";import"./basic_table-CmlXIDeE.js";import"./form.styles-Dj8td3yD.js";import"./table_pagination-DqrN9qJJ.js";import"./button_empty-MoS1dnVl.js";import"./popover-B3uCrLdU.js";import"./screen_reader_only-DWEzlUaP.js";import"./focus_trap-DBTSx553.js";import"./flex_group-BTQX8J8G.js";import"./flex_item-CpZqag_3.js";import"./button_icon-twGCkQy_.js";import"./is_within_hooks-C87wXhyh.js";import"./delay_render-Bu9n9jbn.js";const fo={...yo,...co,...mo,...go,...po,...no,...so,...io,...ao,...eo,...ro},t={api:T,iri:"",useLegacy:!0,ontologyId:"",entityType:"term",hasTitle:!0,showBadges:!0,parameter:"",onNavigateToEntity:"Console message",onNavigateToOntology:"Console message",onNavigateToDisambiguate:"Console message"},Ao={...t,iri:"http://purl.obolibrary.org/obo/NCIT_C2985",entityType:"term",ontologyId:"ncit",hasTitle:!0},Wo={...t,iri:"http://www.w3.org/2004/02/skos/core#altLabel",entityType:"property",ontologyId:"mesh"},vo={...t,iri:"https://openenergyplatform.org/ontology/oeo/OEO_00020163",entityType:"individual",ontologyId:"oeo",api:to},Eo={...t,api:e,useLegacy:!1,entityType:"class",iri:"http://purl.obolibrary.org/obo/UBERON_0000006",ontologyId:"uberon"},bo={...t,api:T,iri:"http://purl.obolibrary.org/obo/NCIT_C88403"},No={...t,api:e,useLegacy:!1,iri:"http://purl.obolibrary.org/obo/NCIT_R89",entityType:"property",ontologyId:"ncit"},ho={...t,api:e,useLegacy:!1,iri:"http://purl.obolibrary.org/obo/RO_0002029",entityType:"property",ontologyId:"ro"},Po={...t,api:e,useLegacy:!1,iri:"http://purl.obolibrary.org/obo/ENVO_01001569",entityType:"individual",ontologyId:"envo"},_o={...t,api:e,useLegacy:!1,iri:"http://purl.obolibrary.org/obo/MICRO_0001603",entityType:"property",ontologyId:"micro"},Bo={...t,api:e,useLegacy:!1,iri:"http://purl.obolibrary.org/obo/ENVO_01001569",onNavigateToEntity:"Navigate to EBI page",onNavigateToOntology:"Navigate to EBI page",onNavigateToDisambiguate:"Navigate to EBI page",entityType:"individual",ontologyId:"envo"},Oo={...t,api:T,useLegacy:!0,iri:"http://id.loc.gov/vocabulary/iso639-1/zh"},So={...t,api:to,useLegacy:!1,iri:"https://portal.mardi4nfdi.de/entity/Q6674140",ontologyId:"mathmoddb"},f=new WeakMap;function wo(o,r){let a=f.get(r);a||(a=uo.createRoot(r),f.set(r,a)),a.render(Io.jsx(To,{...o}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createEntityInfo:wo};let Lo=0;function Co(){return Lo++}const Mt={title:"Additional Entity Metadata/EntityInfoWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:lo}}},render:o=>{const r=Co();return`        
<div id="entity_info_widget_container_${r}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityInfo(
    {
        api:"${o.api}",
        iri:"${o.iri}",
        ontologyId:"${o.ontologyId}",
        hasTitle:${o.hasTitle},
        entityType:"${o.entityType}",
        parameter:"${o.parameter}",
        useLegacy:${o.useLegacy},
        showBadges:${o.showBadges},
        onNavigateToEntity:${o.onNavigateToEntity},
        onNavigateToOntology:${o.onNavigateToOntology},
        onNavigateToDisambiguate:${o.onNavigateToDisambiguate}
    },
    document.querySelector('#entity_info_widget_container_${r}')
)
<\/script>
        `},argTypes:fo,args:t},i={args:Ao},s={args:Wo},n={args:vo},p={args:Eo},g={args:bo},m={args:No},c={args:ho},d={args:Po},y={args:_o},l={args:Bo},u={args:Oo},I={args:So};var A,W,v;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: TermInfoWidgetArgs
}`,...(v=(W=i.parameters)==null?void 0:W.docs)==null?void 0:v.source}}};var E,b,N;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: PropertyInfoWidgetArgs
}`,...(N=(b=s.parameters)==null?void 0:b.docs)==null?void 0:N.source}}};var h,P,_;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: IndividualInfoWidgetArgs
}`,...(_=(P=n.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var B,O,S;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: InfoWidgetBadgesArgs
}`,...(S=(O=p.parameters)==null?void 0:O.docs)==null?void 0:S.source}}};var w,L,C;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: OptionalEntityTypeLegacyAPIArgs
}`,...(C=(L=g.parameters)==null?void 0:L.docs)==null?void 0:C.source}}};var R,D,$;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: InfoWidgetDomainArgs
}`,...($=(D=m.parameters)==null?void 0:D.docs)==null?void 0:$.source}}};var x,M,k;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: InfoWidgetRangeArgs
}`,...(k=(M=c.parameters)==null?void 0:M.docs)==null?void 0:k.source}}};var F,j,z;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: InfoWidgetPropertyAssertionArgs
}`,...(z=(j=d.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var V,Z,q;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: InfoWidgetPropertyCharacteristicsArgs
}`,...(q=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:q.source}}};var Q,U,G;l.parameters={...l.parameters,docs:{...(Q=l.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: NavigateToEBIPageArgs
}`,...(G=(U=l.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var H,J,K;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: SkosmosImportArgs
}`,...(K=(J=u.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var X,Y,oo;I.parameters={...I.parameters,docs:{...(X=I.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: MathFormularRepresentationArgs
}`,...(oo=(Y=I.parameters)==null?void 0:Y.docs)==null?void 0:oo.source}}};const kt=["TermInfoWidget","PropertyInfoWidget","IndividualInfoWidget","InfoWidgetBadges","OptionalEntityTypeLegacyAPI","InfoWidgetDomain","InfoWidgetRange","InfoWidgetPropertyAssertion","InfoWidgetPropertyCharacteristics","NavigateToEBIPage","SkosmosImport","MathFormularRepresentation"];export{n as IndividualInfoWidget,p as InfoWidgetBadges,m as InfoWidgetDomain,d as InfoWidgetPropertyAssertion,y as InfoWidgetPropertyCharacteristics,c as InfoWidgetRange,I as MathFormularRepresentation,l as NavigateToEBIPage,g as OptionalEntityTypeLegacyAPI,s as PropertyInfoWidget,u as SkosmosImport,i as TermInfoWidget,kt as __namedExportsOrder,Mt as default};
