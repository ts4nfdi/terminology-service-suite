import{cD as T,p as E,i as B,j as D,cE as W}from"./provider-DavY89HZ.js";import{E as f,T as _}from"./globals-p90pkwp0.js";import{c as w,j as A}from"./client-DFp2fd_t.js";import{W as I}from"./SearchBarWidget-D0N7dmrG.js";import"./QueryClientProvider-BKmykEDA.js";import"./useQuery-DUx6DbHW.js";import"./OlsSearchApi-BVV-O75e.js";import"./combo_box-BYjRbLHB.js";import"./form.styles-Cj7To3Bk.js";import"./_button-BAL9m2BS.js";import"./badge-CphDPX0J.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-CAfc_6iC.js";import"./icon-D0e5OKZR.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-CKfgPmTL.js";import"./screen_reader_only-orISK7po.js";import"./form_control_layout-DdWdhm00.js";import"./text-CIFBIPON.js";import"./link.styles-D3fDYLMu.js";import"./text_truncate-7QC_fA5b.js";import"./popover-CFZgV8Se.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-B2l_4Y3u.js";import"./portal-i1F_OAr4.js";import"./focus_trap-Dh3NnRGz.js";import"./panel-DCaTUZ_u.js";import"./shadow-Be__pllR.js";import"./index.esm-DBq8KAjR.js";import"./flex_item-D3vwMFgu.js";import"./flex_group-BjIKVQ_P.js";import"./tool_tip-CavudBMj.js";const{action:C}=__STORYBOOK_MODULE_ACTIONS__,{expect:P,waitFor:v,within:N}=__STORYBOOK_MODULE_TEST__,O={...D,...B,...E,...T},s={api:"",query:"",selectionChangedEvent:C("selectionChangedEvent"),parameter:""},b={...s,api:"",query:"",selectionChangedEvent:()=>{}},x={...s,api:f,query:"*"},M={...s,api:_,parameter:"classification=NFDI4CHEM&schema=collection"},q={...s,api:_,parameter:"classification=DataPLANT&schema=collection"},c=async({canvasElement:t})=>{const e=N(t);await v(async()=>{const r=e.getByTestId("search-bar");await P(r).toBeInTheDocument()},{timeout:3e3})},n=new WeakMap;function $(t,e){let r=n.get(e);r||(r=w.createRoot(e),n.set(e,r)),r.render(A.jsx(I,{...t}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createSearchBar:$};let F=0;function j(){return F++}const _e={title:"Search/SearchBarWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:W}}},render:t=>{const e=j();return window[`selectionChangedEvent_${e}`]=t.selectionChangedEvent,`
<div id="search_bar_widget_container_${e}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createSearchBar(
    {
      api:"${t.api}",
      query:"${t.query}",
      selectionChangedEvent:window['selectionChangedEvent_${e}'],
      parameter:"${t.parameter}",
    },
    document.querySelector('#search_bar_widget_container_${e}')
)
<\/script>
        `},argTypes:O,args:b},a={args:x,play:c},o={args:M,play:c},i={args:q,play:c};var p,m,d;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: SearchBarWidgetDefaultArgs,
  play: commonSearchBartWidgetPlay
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var g,l,u;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: TibNFDI4CHEMArgs,
  play: commonSearchBartWidgetPlay
}`,...(u=(l=o.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var h,y,S;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: TibDataPlantArgs,
  play: commonSearchBartWidgetPlay
}`,...(S=(y=i.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};const Te=["SearchBarWidgetDefault","TibNFDI4CHEM","TibDataPlant"];export{a as SearchBarWidgetDefault,i as TibDataPlant,o as TibNFDI4CHEM,Te as __namedExportsOrder,_e as default};
