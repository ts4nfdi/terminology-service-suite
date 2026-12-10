import{N as I}from"./provider-CGUhcwmm.js";import{d as N,n as x,e as d,a as R,E as S,o as D}from"./index-CMSuddwr.js";import"./client-DFp2fd_t.js";import"./globals-BRPlzodq.js";import"./emotion-css.esm-D-WuVhEg.js";import"./_button-BP895Vhi.js";import"./popover-B3uCrLdU.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./screen_reader_only-DWEzlUaP.js";import"./portal-BoA2f7-R.js";import"./focus_trap-DBTSx553.js";import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./tool_tip-D9fgB_Vl.js";import"./description_list-CrVLU9zH.js";import"./is_within_hooks-C87wXhyh.js";import"./inner_text-5nne4HKF.js";import"./delay_render-Bu9n9jbn.js";import"./button_icon-twGCkQy_.js";import"./_button_display-BKy0Zf-O.js";import"./href_validator-B8HQpRtP.js";import"./overlay_mask-OYymZlXC.js";import"./index.esm-Cqhjp-yT.js";import"./auto_sizer-DRYW5EsJ.js";import"./call_out-CTU6D89k.js";import"./title-CCbv0cWg.js";import"./spacer-B9TOmHlm.js";import"./flex_group-BTQX8J8G.js";import"./flex_item-CpZqag_3.js";import"./badge-ZQTZiYDb.js";import"./color_utils-DXo7H-IU.js";import"./link-CE39kXgb.js";import"./accordion-D7tJmFfR.js";const{expect:o,waitFor:$,within:W}=__STORYBOOK_MODULE_TEST__;({...R});({...S});({...d});const q={...d,showRaw:!1},O={...x},H={...N};async function p(t,r,E=1e4){const c=W(t);return await $(async()=>{const F=c.getByTestId("entity-provider-widget");await o(r).toContain(F.getAttribute("data-state"))},{timeout:E}),c}const L=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getAllByTestId("entity-provider-card").length).toBeGreaterThan(0),await o(r.queryByText("Raw provider data")).toBeNull()},k=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getByText("No provider information available")).toBeVisible(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)},G=async({canvasElement:t})=>{const r=await p(t,["idle"],3e3);await o(r.queryByTestId("entity-provider-presentation")).toBeNull(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)};let j=0;function C(){return j++}const Et={title:"API Gateway/EntityProviderWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:I}}},render:t=>{const r=C();return`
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
}`,...(B=(b=n.parameters)==null?void 0:b.docs)==null?void 0:B.source}}};const Ft=["entityProvider","ontologyProvider","withoutRawData","notFound","disabled"];export{Ft as __namedExportsOrder,Et as default,n as disabled,e as entityProvider,s as notFound,a as ontologyProvider,i as withoutRawData};
