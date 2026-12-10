import{c as w,aB as A,aC as f,aD as T,aE as b,w as _,ax as C,aF as B}from"./provider-CGUhcwmm.js";import"./index-BF5vBugy.js";import"./client-DFp2fd_t.js";import"./IriWidget-CVV8rK0P.js";import"./QueryClientProvider-DxErYAg7.js";/* empty css                        */import"./flex_item-CpZqag_3.js";import"./link-CE39kXgb.js";import"./href_validator-B8HQpRtP.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./screen_reader_only-DWEzlUaP.js";import"./link.styles-CDAQ6ono.js";import"./button_icon-twGCkQy_.js";import"./_button_display-BKy0Zf-O.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-BP895Vhi.js";const P={...C,..._,...b,...T,...f,...A,...w},h={iri:"",color:"text",iriText:"",urlPrefix:"",externalIcon:!0,className:""},$={iri:"http://purl.obolibrary.org/obo/NCIT_C2985"},N={iri:"http://purl.obolibrary.org/obo/NCIT_C2985",externalIcon:!1},W={...h,iri:"http://purl.obolibrary.org/obo/NCIT_C2985",copyButton:"left"},E={iri:"http://purl.obolibrary.org/obo/OBI_0000070",urlPrefix:"https://terminology.nfdi4chem.de/ts/ontologies/vibso/terms?iri="};let S=0;function v(){return S++}const X={title:"Entity Metadata/IriWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:B}}},render:r=>{const s=v();return`
<div id="iri_widget_container_${s}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createIri(
    {
        iri:"${r.iri}",
        iriText:"${r.iriText}",
        color:"${r.color}",
        externalIcon: ${r.externalIcon},
        urlPrefix:"${r.urlPrefix}",
        copyButton:"${r.copyButton}",
        className:"${r.className}",
    },
    document.querySelector('#iri_widget_container_${s}')
)
<\/script>
        `},argTypes:P,args:h},t={args:$},o={args:N},e={args:W},i={args:E};var a,c,n;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: IriWidget1Args
}`,...(n=(c=t.parameters)==null?void 0:c.docs)==null?void 0:n.source}}};var p,m,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: withoutExternalIconArgs
}`,...(l=(m=o.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var u,g,d;e.parameters={...e.parameters,docs:{...(u=e.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: withCopyButtonArgs
}`,...(d=(g=e.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var y,x,I;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: withUrlPrefixArgs
}`,...(I=(x=i.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};const Y=["IriWidget1","withoutExternalIcon","withCopyButton","withUrlPrefix"];export{t as IriWidget1,Y as __namedExportsOrder,X as default,e as withCopyButton,i as withUrlPrefix,o as withoutExternalIcon};
