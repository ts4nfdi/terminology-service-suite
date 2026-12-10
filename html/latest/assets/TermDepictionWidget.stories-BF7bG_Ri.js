import{x as _,ad as f,w as E,l as x,d4 as P}from"./provider-CGUhcwmm.js";import{G as w,E as c}from"./globals-BRPlzodq.js";import{c as G,j as b}from"./client-DFp2fd_t.js";import{W as L}from"./TermDepictionWidget-Br0aXWck.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./OlsThingApi-Bqr2PboX.js";import"./model-viewer-BNdxy5m2.js";import"./shadow-C3r1EJ72.js";import"./screen_reader_only-DWEzlUaP.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./overlay_mask-OYymZlXC.js";import"./emotion-css.esm-D-WuVhEg.js";import"./useCombinedRefs-Crz01-E9.js";import"./portal-BoA2f7-R.js";import"./focus_trap-DBTSx553.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";const C={...x,...E,...f,..._},S={api:c,iri:"",ontologyId:"",useLegacy:!1},N={api:c,iri:"http://purl.obolibrary.org/obo/UBERON_0001443",ontologyId:"uberon",useLegacy:!1},h={api:c,iri:"http://purl.obolibrary.org/obo/UBERON_0002048",ontologyId:"uberon",useLegacy:!1},O={api:w,iri:"https://nomenclature.info/nom/5254",ontologyId:"http://bartoc.org/en/node/1232",useLegacy:!0},$={api:w,iri:"https://iconclass.org/25F",ontologyId:"https://test.iconclass.org/",useLegacy:!0},n=new WeakMap;function R(e,t){let o=n.get(t);o||(o=G.createRoot(t),n.set(t,o)),o.render(b.jsx(L,{...e}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createDepiction:R};let j=0;function v(){return j++}const se={title:"Additional Entity Metadata/TermDepictionWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:P}}},render:e=>{const t=v();return`
<div id="term_depiction_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createDepiction(
    {
        iri:"${e.iri}",
        ontologyId:"${e.ontologyId}",
        api:"${e.api}",                
        useLegacy:${e.useLegacy},
    },
    document.querySelector('#term_depiction_widget_container_${t}')
)
<\/script>
        `},argTypes:C,args:S},r={args:N},i={args:h},s={args:O},a={args:$};var p,m,g;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: TermDepictionWidgetExampleArgs
}`,...(g=(m=r.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var d,l,u;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: TermDepictionWidget3DArgs
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var y,D,A;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: ColiConcAPIGatewayDepictionArgs
}`,...(A=(D=s.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var I,T,W;a.parameters={...a.parameters,docs:{...(I=a.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: IconclassAPIGatewayDepictionArgs
}`,...(W=(T=a.parameters)==null?void 0:T.docs)==null?void 0:W.source}}};const ae=["TermDepictionWidgetExample","TermDepictionWidget3D","ColiConcAPIGatewayDepiction","IconclassAPIGatewayDepiction"];export{s as ColiConcAPIGatewayDepiction,a as IconclassAPIGatewayDepiction,i as TermDepictionWidget3D,r as TermDepictionWidgetExample,ae as __namedExportsOrder,se as default};
