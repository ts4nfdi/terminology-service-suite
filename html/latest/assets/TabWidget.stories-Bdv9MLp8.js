import{ba as U}from"./provider-DavY89HZ.js";import{a as r,C as K,D as j,b as q,H as z,S as M,T as k,d as B,e as F,f as G,g as J,h as Q,s as X}from"./index-COwkhFF_.js";import"./client-DFp2fd_t.js";import"./globals-p90pkwp0.js";import"./index-DvQnnsgr.js";import"./QueryClientProvider-BKmykEDA.js";import"./useQuery-DUx6DbHW.js";import"./AlternativeNameTabPresentation-CEdremSv.js";/* empty css                               */import"./panel-DCaTUZ_u.js";import"./shadow-Be__pllR.js";import"./_button-BAL9m2BS.js";import"./flex_group-BjIKVQ_P.js";import"./text-CIFBIPON.js";import"./link.styles-D3fDYLMu.js";import"./flex_item-D3vwMFgu.js";import"./index-b-FxnOzj.js";import"./CrossRefTabPresentation-6kxRGIcC.js";/* empty css                             */import"./index-D-Lpe-hf.js";import"./HierarchyWidget-qeZYwcxi.js";import"./OntologyBadge-Bh96_Pet.js";import"./badge-CphDPX0J.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-CAfc_6iC.js";import"./icon-D0e5OKZR.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-CKfgPmTL.js";import"./title-BSXb45y2.js";import"./button-T7MGST_4.js";import"./_button_display-B2hg8YLc.js";import"./useCombinedRefs-Crz01-E9.js";import"./spacer-BdSdn3wA.js";import"./accordion-Cb6giz0K.js";import"./button_icon-2I93tsm5.js";import"./health-DxYgDIFx.js";import"./TabWidget-Dn5XPjuW.js";/* empty css                        *//* empty css                               *//* empty css                                *//* empty css                                    *//* empty css                  *//* empty css                                   *//* empty css                        */import"./purify.es-5AjVNlXF.js";import"./EntityRelationsWidget-DNDBerT9.js";import"./ClassExpression-DaciFlkE.js";import"./ExpandableOntologyBadgeList-DGfhvSVc.js";import"./Tooltip-CIEqrebe.js";import"./icon_tip-BX3UVZQY.js";import"./tool_tip-CavudBMj.js";import"./reposition_on_scroll-B2l_4Y3u.js";import"./portal-i1F_OAr4.js";import"./card-6CWtR_2a.js";import"./GraphViewWidget-BqXPN_Go.js";import"./ts4nfdiGraphStyle-DEBK50Pl.js";import"./popover-CFZgV8Se.js";import"./screen_reader_only-orISK7po.js";import"./focus_trap-Dh3NnRGz.js";import"./button_empty-DMRf9mLW.js";/* empty css                                 */import"./OntologyInfoWidget-BcSL1iXX.js";import"./model-viewer-BNdxy5m2.js";import"./TermDepictionWidget-BihinyDR.js";import"./OlsThingApi-DHXxzaXo.js";import"./overlay_mask-BhlNnwxm.js";import"./emotion-css.esm-CZMDyPN2.js";import"./switch-UxhqCnJO.js";import"./form_control_layout-DdWdhm00.js";import"./form.styles-Cj7To3Bk.js";import"./validatable_control-CdJeMioZ.js";/* empty css                          */import"./EntityInfoWidget-BFrs1-11.js";import"./MathFormulaWidget-BsOBroOR.js";import"./basic_table-CtDR5lNP.js";import"./table_pagination-wPzG5PtN.js";import"./is_within_hooks-CNIp2Dia.js";import"./delay_render-BPgdrdG1.js";let Y=0;function Z(){return Y++}const $r={title:"Additional Entity Metadata/TabWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:U}}},render:a=>{const g=Z();return`
<div id="tab_widget_container_${g}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createTab(
    {
        iri:"${a.iri}",
        api:"${a.api}",
        ontologyId:"${a.ontologyId}",
        entityType:"${a.entityType}",
        parameter:"${a.parameter}",
        useLegacy:${a.useLegacy},
        altNamesTab: ${a.altNamesTab},
        hierarchyTab: ${a.hierarchyTab},
        crossRefTab: ${a.crossRefTab},
        terminologyInfoTab: ${a.terminologyInfoTab},
        graphViewTab: ${a.graphViewTab},
        termDepictionTab: ${a.termDepictionTab},
        hierarchyPreferredRoots:${a.hierarchyPreferredRoots},
        hierarchyKeepExpansionStates:${a.hierarchyKeepExpansionStates},
        hierarchyShowSiblingsOnInit:${a.hierarchyShowSiblingsOnInit},
        hierarchyWrap:${a.hierarchyWrap},
        onNavigateToEntity:${a.onNavigateToEntity},
        onNavigateToOntology:${a.onNavigateToOntology},
        onNavigateToDisambiguate:${a.onNavigateToDisambiguate},
        tabNames:${X(a.tabNames)},
        className:"${a.className}"
    },
    document.querySelector('#tab_widget_container_${g}')
)
<\/script>
        `},argTypes:Q,args:J},e={args:j,play:r},t={name:"OLS3",args:B,play:r},o={name:"OLS4 V1",args:F,play:r},i={name:"OLS4 V2",args:G,play:r},s={args:M,play:r},m={args:q,play:r},p={args:k,play:r},n={args:z,play:r},c={args:K,play:r};var d,l,y;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: DefaultArgs,
  play: commonTabWidgetPlay
}`,...(y=(l=e.parameters)==null?void 0:l.docs)==null?void 0:y.source}}};var b,T,u;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "OLS3",
  args: TabWidgetOLS3Args,
  play: commonTabWidgetPlay
}`,...(u=(T=t.parameters)==null?void 0:T.docs)==null?void 0:u.source}}};var S,W,O;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "OLS4 V1",
  args: TabWidgetOLS4V1Args,
  play: commonTabWidgetPlay
}`,...(O=(W=o.parameters)==null?void 0:W.docs)==null?void 0:O.source}}};var h,f,L;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "OLS4 V2",
  args: TabWidgetOLS4V2Args,
  play: commonTabWidgetPlay
}`,...(L=(f=i.parameters)==null?void 0:f.docs)==null?void 0:L.source}}};var $,A,D;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: SelectingDefiningOntologyArgs,
  play: commonTabWidgetPlay
}`,...(D=(A=s.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};var N,V,v;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: DefiningOntologyUnavailableArgs,
  play: commonTabWidgetPlay
}`,...(v=(V=m.parameters)==null?void 0:V.docs)==null?void 0:v.source}}};var P,w,_;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: TabWidgetLargeArgs,
  play: commonTabWidgetPlay
}`,...(_=(w=p.parameters)==null?void 0:w.docs)==null?void 0:_.source}}};var I,E,x;n.parameters={...n.parameters,docs:{...(I=n.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: HiddenTabsArgs,
  play: commonTabWidgetPlay
}`,...(x=(E=n.parameters)==null?void 0:E.docs)==null?void 0:x.source}}};var C,H,R;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: CustomTabNamesArgs,
  play: commonTabWidgetPlay
}`,...(R=(H=c.parameters)==null?void 0:H.docs)==null?void 0:R.source}}};const Ar=["Default","TabWidgetOLS3","TabWidgetOLS4V1","TabWidgetOLS4V2","SelectingDefiningOntology","DefiningOntologyUnavailable","TabWidgetLarge","HiddenTabs","CustomTabNames"];export{c as CustomTabNames,e as Default,m as DefiningOntologyUnavailable,n as HiddenTabs,s as SelectingDefiningOntology,p as TabWidgetLarge,t as TabWidgetOLS3,o as TabWidgetOLS4V1,i as TabWidgetOLS4V2,Ar as __namedExportsOrder,$r as default};
