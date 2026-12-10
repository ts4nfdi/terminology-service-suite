import{M as f}from"./provider-CGUhcwmm.js";import{E as w,a as A,d as S,e as E,n as _,o as h}from"./index-CMSuddwr.js";import"./client-DFp2fd_t.js";import"./globals-BRPlzodq.js";import"./emotion-css.esm-D-WuVhEg.js";import"./_button-BP895Vhi.js";import"./popover-B3uCrLdU.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./screen_reader_only-DWEzlUaP.js";import"./portal-BoA2f7-R.js";import"./focus_trap-DBTSx553.js";import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./tool_tip-D9fgB_Vl.js";import"./description_list-CrVLU9zH.js";import"./is_within_hooks-C87wXhyh.js";import"./inner_text-5nne4HKF.js";import"./delay_render-Bu9n9jbn.js";import"./button_icon-twGCkQy_.js";import"./_button_display-BKy0Zf-O.js";import"./href_validator-B8HQpRtP.js";import"./overlay_mask-OYymZlXC.js";import"./index.esm-Cqhjp-yT.js";import"./auto_sizer-DRYW5EsJ.js";import"./call_out-CTU6D89k.js";import"./title-CCbv0cWg.js";import"./spacer-B9TOmHlm.js";import"./flex_group-BTQX8J8G.js";import"./flex_item-CpZqag_3.js";import"./badge-ZQTZiYDb.js";import"./color_utils-DXo7H-IU.js";import"./link-CE39kXgb.js";import"./accordion-D7tJmFfR.js";let $=0;function b(){return $++}const cr={title:"API Gateway/EntityProviderHook",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:f}}},render:r=>{const s=b();return`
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
}`,...(P=(v=i.parameters)==null?void 0:v.docs)==null?void 0:P.source}}};const gr=["entityProvider","ontologyProvider","notFound","disabled"];export{gr as __namedExportsOrder,cr as default,i as disabled,o as entityProvider,e as notFound,t as ontologyProvider};
