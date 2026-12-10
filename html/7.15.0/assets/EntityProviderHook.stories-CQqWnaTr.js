import{M as f}from"./provider-foVDN_JL.js";import{E as w,a as A,d as S,e as E,n as _,o as h}from"./index-fbBDk3XL.js";import"./client-DFp2fd_t.js";import"./globals--TyacGVf.js";import"./description_list-BzCDrC17.js";import"./button_icon-Dd4WifVR.js";import"./_button_display-BVrXIMzR.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./title-CgbAEzAo.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./spacer-Dje_C2_3.js";import"./screen_reader_only-CjnVyUXN.js";import"./is_within_hooks-BOFMCVZy.js";import"./emotion-css.esm-aFprKL9W.js";import"./popover-BGWHeRnQ.js";import"./reposition_on_scroll-Cz-OzxNz.js";import"./portal-DgSOguz_.js";import"./focus_trap-fM9jKE6g.js";import"./tool_tip-19D-LXIY.js";import"./inner_text-DRy9rGJ4.js";import"./delay_render-OoXcuSMo.js";import"./overlay_mask-D29MtzZl.js";import"./index.esm-qon45c5f.js";import"./auto_sizer-BRw5yca4.js";import"./flex_group-BV5tNp_M.js";import"./flex_item-BpKOwFxD.js";import"./badge-DrNA_g8C.js";import"./color_utils-wdlmnA8L.js";import"./link-DFSw_tFd.js";import"./accordion-CqX3CPFD.js";let $=0;function b(){return $++}const mr={title:"API Gateway/EntityProviderHook",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:f}}},render:r=>{const s=b();return`
<pre id="entity_provider_widget_container_${s}" data-testid="entity-provider" data-loading="true"></pre>

<script type="text/javascript">
(function () {
    const container = document.querySelector('#entity_provider_widget_container_${s}');
    const params = {
        api:"${r.api}",
        iri:"${r.iri}",
        ontologyId:"${r.ontologyId}",
        parameter:"${r.parameter}"
    };

    const idle = {
        isLoading: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        provider: undefined,
        providers: []
    };

    function show(state) {
        container.textContent = JSON.stringify(state, null, 2);
        container.setAttribute('data-loading', String(state.isLoading));
    }

    if (!${r.enabled} || (!params.iri && !params.ontologyId)) {
        show(idle);
        return;
    }

    show({ ...idle, isLoading: true });

    Promise.all([
        window['ts4nfdiWidgets'].getEntityProvider(params),
        window['ts4nfdiWidgets'].getEntityProviders(params)
    ])
        .then(([provider, providers]) => show({ ...idle, isSuccess: true, provider, providers }))
        .catch((error) => show({ ...idle, isError: true, error: error.message }));
})();
<\/script>
        `},argTypes:A,args:w},o={args:E},t={args:h},e={args:_},i={args:S};var a,n,d;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: entityProviderArgs
}`,...(d=(n=o.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var p,m,c;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: ontologyProviderArgs
}`,...(c=(m=t.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var g,u,l;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: notFoundArgs
}`,...(l=(u=e.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var y,v,P;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: disabledArgs
}`,...(P=(v=i.parameters)==null?void 0:v.docs)==null?void 0:P.source}}};const cr=["entityProvider","ontologyProvider","notFound","disabled"];export{cr as __namedExportsOrder,mr as default,i as disabled,o as entityProvider,e as notFound,t as ontologyProvider};
