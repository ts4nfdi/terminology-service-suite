import{cF as E,p as T,k as y,l as D,cG as f}from"./provider-CGUhcwmm.js";import{E as A,T as _}from"./globals-BRPlzodq.js";import{c as B,j as W}from"./client-DFp2fd_t.js";import{W as C}from"./SearchBarWidget-BLqkm1-U.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./OlsSearchApi-BI1yWaeL.js";import"./combo_box-C2hFtxsI.js";import"./form.styles-Dj8td3yD.js";import"./_button-BP895Vhi.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./screen_reader_only-DWEzlUaP.js";import"./form_control_layout-DTiwC5o8.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./text_truncate-BmoXtsUx.js";import"./popover-B3uCrLdU.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./portal-BoA2f7-R.js";import"./focus_trap-DBTSx553.js";import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";import"./index.esm-Cqhjp-yT.js";import"./flex_item-CpZqag_3.js";import"./flex_group-BTQX8J8G.js";import"./tool_tip-D9fgB_Vl.js";const{action:w}=__STORYBOOK_MODULE_ACTIONS__,I={...D,...y,...T,...E},s={api:"",query:"",selectionChangedEvent:w("selectionChangedEvent"),parameter:""},N={...s,api:"",query:"",selectionChangedEvent:()=>{}},v={...s,api:A,query:"*"},b={...s,api:_,parameter:"classification=NFDI4CHEM&schema=collection"},P={...s,api:_,parameter:"classification=DataPLANT&schema=collection"},c=new WeakMap;function O(e,r){let t=c.get(r);t||(t=B.createRoot(r),c.set(r,t)),t.render(W.jsx(C,{...e}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createSearchBar:O};let q=0;function x(){return q++}const ur={title:"Search/SearchBarWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:f}}},render:e=>{const r=x();return window[`selectionChangedEvent_${r}`]=e.selectionChangedEvent,`
<div id="search_bar_widget_container_${r}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createSearchBar(
    {
      api:"${e.api}",
      query:"${e.query}",
      selectionChangedEvent:window['selectionChangedEvent_${r}'],
      parameter:"${e.parameter}",
    },
    document.querySelector('#search_bar_widget_container_${r}')
)
<\/script>
        `},argTypes:I,args:N},a={args:v},o={args:b},i={args:P};var n,p,m;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: SearchBarWidgetDefaultArgs
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,g,l;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: TibNFDI4CHEMArgs
}`,...(l=(g=o.parameters)==null?void 0:g.docs)==null?void 0:l.source}}};var u,h,S;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: TibDataPlantArgs
}`,...(S=(h=i.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};const hr=["SearchBarWidgetDefault","TibNFDI4CHEM","TibDataPlant"];export{a as SearchBarWidgetDefault,i as TibDataPlant,o as TibNFDI4CHEM,hr as __namedExportsOrder,ur as default};
