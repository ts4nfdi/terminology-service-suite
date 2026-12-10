import{ak as k,n as w,al as B}from"./provider-CGUhcwmm.js";import{j as t,r as E,c as S}from"./client-DFp2fd_t.js";import{Q as W,a as v}from"./QueryClientProvider-DxErYAg7.js";import{u as C}from"./useQuery-DVvMkHLJ.js";import{J as b,M as R,t as A}from"./mappingUtils-D3Am7zrr.js";import{E as n}from"./panel-BCQO2hVk.js";import{E as p}from"./text-YKeVM7Z7.js";import"./link-CE39kXgb.js";import"./href_validator-B8HQpRtP.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./screen_reader_only-DWEzlUaP.js";import"./link.styles-CDAQ6ono.js";import"./button_icon-twGCkQy_.js";import"./_button_display-BKy0Zf-O.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-BP895Vhi.js";import"./shadow-C3r1EJ72.js";const $={...k},u={api:"https://coli-conc.gbv.de/api/",source:"http://uri.gbv.de/terminology/nsk/Rec%20B%202000",target:"http://uri.gbv.de/terminology/bk/86.26",MappingDetailBackgroundColor:"#ebedef"};function P(r){const{api:e,source:i,target:f,MappingDetailBackgroundColor:M}=r,_=E.useMemo(()=>new b(e),[e]),{data:x,isLoading:y,isError:D,error:a}=C(["mappings",e,i],()=>_.getMappingsByFrom(i)),s=(x??[]).find(j=>{var g;return(((g=j.to)==null?void 0:g.memberSet)??[]).some(h=>h.uri===f)});return y?t.jsx(n,{paddingSize:"m",children:t.jsx(p,{children:"Loading mapping..."})}):D?t.jsx(n,{paddingSize:"m",children:t.jsxs(p,{color:"danger",children:["Failed to load mapping:"," ",a instanceof Error?a.message:String(a)]})}):s?t.jsx(R,{mapping:A(s),MappingDetailBackgroundColor:M}):t.jsx(n,{paddingSize:"m",children:t.jsx(p,{children:"No mapping found from this source to this target."})})}function Q(r){const e=new W;return t.jsx(w,{colorMode:"light",globalStyles:!1,children:t.jsx(v,{client:e,children:t.jsx(P,{...r})})})}const c=new WeakMap;function T(r,e){let i=c.get(e);i||(i=S.createRoot(e),c.set(e,i)),i.render(t.jsx(Q,{...r}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createMappingDetail:T};let z=0;function q(){return z++}const oe={title:"Mapping/MappingDetailWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:B}}},render:r=>{const e=q();return`
<div id="mapping_detail_widget_container_${e}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createMappingDetail(
    {
        api:"${r.api}",
        source:"${r.source}",
        target:"${r.target}",
        MappingDetailBackgroundColor:"${r.MappingDetailBackgroundColor}"
    },
    document.querySelector('#mapping_detail_widget_container_${e}')
)
<\/script>
        `},argTypes:$,args:u},o={args:u};var d,l,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: MappingDetailWidgetStoryArgs_Rec_B_2000
}`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const ae=["Rec_B_2000"];export{o as Rec_B_2000,ae as __namedExportsOrder,oe as default};
