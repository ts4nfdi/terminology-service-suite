import{L as I}from"./provider-DavY89HZ.js";import{d as x,n as D,e as d,a as R,E as S,o as N}from"./index-CWc1CV2q.js";import"./client-DFp2fd_t.js";import"./globals-p90pkwp0.js";import"./description_list-B7dSfJoq.js";import"./button_icon-2I93tsm5.js";import"./_button_display-B2hg8YLc.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-BAL9m2BS.js";import"./icon-D0e5OKZR.js";import"./preload-helper-Dp1pzeXC.js";import"./title-BSXb45y2.js";import"./text-CIFBIPON.js";import"./link.styles-D3fDYLMu.js";import"./panel-DCaTUZ_u.js";import"./shadow-Be__pllR.js";import"./spacer-BdSdn3wA.js";import"./screen_reader_only-orISK7po.js";import"./is_within_hooks-CNIp2Dia.js";import"./emotion-css.esm-CZMDyPN2.js";import"./popover-CFZgV8Se.js";import"./reposition_on_scroll-B2l_4Y3u.js";import"./portal-i1F_OAr4.js";import"./focus_trap-Dh3NnRGz.js";import"./tool_tip-CavudBMj.js";import"./inner_text-CKfgPmTL.js";import"./delay_render-BPgdrdG1.js";import"./overlay_mask-BhlNnwxm.js";import"./index.esm-DBq8KAjR.js";import"./auto_sizer-B6z2gu9i.js";import"./flex_group-BjIKVQ_P.js";import"./flex_item-D3vwMFgu.js";import"./badge-CphDPX0J.js";import"./color_utils-CAfc_6iC.js";import"./link-CA4hEYXg.js";import"./accordion-Cb6giz0K.js";const{expect:o,waitFor:$,within:W}=__STORYBOOK_MODULE_TEST__;({...R});({...S});({...d});const q={...d,showRaw:!1},O={...D},H={...x};async function p(t,r,E=1e4){const c=W(t);return await $(async()=>{const F=c.getByTestId("entity-provider-widget");await o(r).toContain(F.getAttribute("data-state"))},{timeout:E}),c}const L=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getAllByTestId("entity-provider-card").length).toBeGreaterThan(0),await o(r.queryByText("Raw provider data")).toBeNull()},k=async({canvasElement:t})=>{const r=await p(t,["success"]);await o(r.getByText("No provider information available")).toBeVisible(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)},G=async({canvasElement:t})=>{const r=await p(t,["idle"],3e3);await o(r.queryByTestId("entity-provider-presentation")).toBeNull(),await o(r.queryAllByTestId("entity-provider-card")).toHaveLength(0)};let j=0;function C(){return j++}const St={title:"API Gateway/EntityProviderWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:I}}},render:t=>{const r=C();return`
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
        `},argTypes:R,args:S},e={args:d},a={args:N},i={args:q,play:L},s={args:O,play:k},n={args:H,play:G};var m,l,y;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
