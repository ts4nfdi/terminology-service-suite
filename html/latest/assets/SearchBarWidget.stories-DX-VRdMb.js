import{cF as E,p as T,k as y,l as D,cG as f}from"./provider-foVDN_JL.js";import{E as A,T as _}from"./globals--TyacGVf.js";import{c as B,j as W}from"./client-DFp2fd_t.js";import{W as C}from"./SearchBarWidget-gby-k3Og.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./OlsSearchApi-B9uF6cB4.js";import"./combo_box-CRcC47cO.js";import"./form.styles-wV0BhV4M.js";import"./_button-1UbPtTmu.js";import"./badge-DrNA_g8C.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-wdlmnA8L.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-DRy9rGJ4.js";import"./screen_reader_only-CjnVyUXN.js";import"./form_control_layout-D36r11vN.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./text_truncate-C-3N5vYg.js";import"./popover-BGWHeRnQ.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-Cz-OzxNz.js";import"./portal-DgSOguz_.js";import"./focus_trap-fM9jKE6g.js";import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./index.esm-qon45c5f.js";import"./flex_item-BpKOwFxD.js";import"./flex_group-BV5tNp_M.js";import"./tool_tip-19D-LXIY.js";const{action:w}=__STORYBOOK_MODULE_ACTIONS__,I={...D,...y,...T,...E},s={api:"",query:"",selectionChangedEvent:w("selectionChangedEvent"),parameter:""},N={...s,api:"",query:"",selectionChangedEvent:()=>{}},v={...s,api:A,query:"*"},b={...s,api:_,parameter:"classification=NFDI4CHEM&schema=collection"},P={...s,api:_,parameter:"classification=DataPLANT&schema=collection"},c=new WeakMap;function O(e,r){let t=c.get(r);t||(t=B.createRoot(r),c.set(r,t)),t.render(W.jsx(C,{...e}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createSearchBar:O};let q=0;function x(){return q++}const ur={title:"Search/SearchBarWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:f}}},render:e=>{const r=x();return window[`selectionChangedEvent_${r}`]=e.selectionChangedEvent,`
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
