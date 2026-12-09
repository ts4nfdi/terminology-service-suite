import{N as I}from"./provider-foVDN_JL.js";import{d as N,n as x,e as d,a as R,E as S,o as D}from"./index-D3GbcyaK.js";import"./client-DFp2fd_t.js";import"./globals-p90pkwp0.js";import"./description_list-BzCDrC17.js";import"./button_icon-Dd4WifVR.js";import"./_button_display-BVrXIMzR.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./title-CgbAEzAo.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./spacer-Dje_C2_3.js";import"./screen_reader_only-CjnVyUXN.js";import"./is_within_hooks-BOFMCVZy.js";import"./emotion-css.esm-aFprKL9W.js";import"./popover-BGWHeRnQ.js";import"./reposition_on_scroll-Cz-OzxNz.js";import"./portal-DgSOguz_.js";import"./focus_trap-fM9jKE6g.js";import"./tool_tip-19D-LXIY.js";import"./inner_text-DRy9rGJ4.js";import"./delay_render-OoXcuSMo.js";import"./overlay_mask-D29MtzZl.js";import"./index.esm-qon45c5f.js";import"./auto_sizer-BRw5yca4.js";import"./flex_group-BV5tNp_M.js";import"./flex_item-BpKOwFxD.js";import"./badge-DrNA_g8C.js";import"./color_utils-wdlmnA8L.js";import"./link-DFSw_tFd.js";import"./accordion-CqX3CPFD.js";const{expect:o,waitFor:$,within:W}=__STORYBOOK_MODULE_TEST__;({...R});({...S});({...d});const q={...d,showRaw:!1},O={...x},H={...N};async function p(t,r,E=1e4){const c=W(t);return await $(async()=>{const F=c.getByTestId("entity-provider-widget");await o(r).toContain(F.getAttribute("data-state"))},{timeout:E}),c}const L=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getAllByTestId("entity-provider-card").length).toBeGreaterThan(0),await o(r.queryByText("Raw provider data")).toBeNull()},k=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getByText("No provider information available")).toBeVisible(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)},G=async({canvasElement:t})=>{const r=await p(t,["idle"],3e3);await o(r.queryByTestId("entity-provider-presentation")).toBeNull(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)};let j=0;function C(){return j++}const St={title:"API Gateway/EntityProviderWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:I}}},render:t=>{const r=C();return`
<div id="entity_provider_widget_container_${r}" style="width: 520px; max-width: 100%"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityProvider(
    {
        api:"${t.api}",
        iri:"${t.iri}",
        ontologyId:"${t.ontologyId}",
        parameter:"${t.parameter}",
        enabled:${t.enabled},
        showRaw:${t.showRaw}
    },
    document.querySelector('#entity_provider_widget_container_${r}')
)
<\/script>
        `},argTypes:R,args:S},e={args:d},a={args:D},i={args:q,play:L},s={args:O,play:k},n={args:H,play:G};var m,l,y;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: entityProviderArgs
}`,...(y=(l=e.parameters)==null?void 0:l.docs)==null?void 0:y.source}}};var u,g,w;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: ontologyProviderArgs
}`,...(w=(g=a.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var v,P,A;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: WithoutRawArgs,
  play: fullWithoutRawPlay
}`,...(A=(P=i.parameters)==null?void 0:P.docs)==null?void 0:A.source}}};var h,_,f;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: NotFoundArgs,
  play: fullNotFoundPlay
}`,...(f=(_=s.parameters)==null?void 0:_.docs)==null?void 0:f.source}}};var T,b,B;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: DisabledArgs,
  play: fullDisabledPlay
}`,...(B=(b=n.parameters)==null?void 0:b.docs)==null?void 0:B.source}}};const Et=["entityProvider","ontologyProvider","withoutRawData","notFound","disabled"];export{Et as __namedExportsOrder,St as default,n as disabled,e as entityProvider,s as notFound,a as ontologyProvider,i as withoutRawData};
