import{af as d,ag as c,ah as g,n as m,ai as l}from"./provider-foVDN_JL.js";import{Z as y}from"./globals--TyacGVf.js";import{j as i,c as A}from"./client-DFp2fd_t.js";import{Q as f,a as x}from"./QueryClientProvider-Be7tKDAl.js";import{E as b}from"./button-CugAUulH.js";import"./_button-1UbPtTmu.js";import"./_button_display-BVrXIMzR.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";const S={...g,...c,...d},W={apiQuery:"",buttonText:"",buttonSize:"m"},J={apiQuery:y+"ontologies/atc",buttonText:"show JSON",buttonSize:"m"};function T(t){const{apiQuery:e,buttonText:o,buttonSize:u}=t;return i.jsx(b,{href:e,target:"_blank",size:u||"m","data-testid":"json-api",children:o})}function _(t){const e=new f;return i.jsx(m,{colorMode:"light",children:i.jsx(x,{client:e,children:i.jsx(T,{apiQuery:t.apiQuery,buttonText:t.buttonText,buttonSize:t.buttonSize})})})}const n=new WeakMap;function j(t,e){let o=n.get(e);o||(o=A.createRoot(e),n.set(e,o)),o.render(i.jsx(_,{...t}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createJsonApi:j};let w=0;function Q(){return w++}const k={title:"API/JsonApiWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:l}}},render:t=>{const e=Q();return`
<div id="json_api_widget_container_${e}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createJsonApi(
    {
        apiQuery:"${t.apiQuery}",
        buttonText:"${t.buttonText}",
        buttonSize:"${t.buttonSize}",
    },
    document.querySelector('#json_api_widget_container_${e}')
)
<\/script>
        `},argTypes:S,args:W},r={args:J};var s,a,p;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: JsonApiWidgetDefaultArgs
}`,...(p=(a=r.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};const q=["JsonApiWidgetDefault"];export{r as JsonApiWidgetDefault,q as __namedExportsOrder,k as default};
