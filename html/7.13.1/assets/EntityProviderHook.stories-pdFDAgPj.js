import{K as f}from"./provider-DavY89HZ.js";import{E as w,a as A,d as S,e as E,n as _,o as h}from"./index-CWc1CV2q.js";import"./client-DFp2fd_t.js";import"./globals-p90pkwp0.js";import"./description_list-B7dSfJoq.js";import"./button_icon-2I93tsm5.js";import"./_button_display-B2hg8YLc.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-BAL9m2BS.js";import"./icon-D0e5OKZR.js";import"./preload-helper-Dp1pzeXC.js";import"./title-BSXb45y2.js";import"./text-CIFBIPON.js";import"./link.styles-D3fDYLMu.js";import"./panel-DCaTUZ_u.js";import"./shadow-Be__pllR.js";import"./spacer-BdSdn3wA.js";import"./screen_reader_only-orISK7po.js";import"./is_within_hooks-CNIp2Dia.js";import"./emotion-css.esm-CZMDyPN2.js";import"./popover-CFZgV8Se.js";import"./reposition_on_scroll-B2l_4Y3u.js";import"./portal-i1F_OAr4.js";import"./focus_trap-Dh3NnRGz.js";import"./tool_tip-CavudBMj.js";import"./inner_text-CKfgPmTL.js";import"./delay_render-BPgdrdG1.js";import"./overlay_mask-BhlNnwxm.js";import"./index.esm-DBq8KAjR.js";import"./auto_sizer-B6z2gu9i.js";import"./flex_group-BjIKVQ_P.js";import"./flex_item-D3vwMFgu.js";import"./badge-CphDPX0J.js";import"./color_utils-CAfc_6iC.js";import"./link-CA4hEYXg.js";import"./accordion-Cb6giz0K.js";let $=0;function b(){return $++}const mr={title:"API Gateway/EntityProviderHook",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:f}}},render:r=>{const s=b();return`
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
