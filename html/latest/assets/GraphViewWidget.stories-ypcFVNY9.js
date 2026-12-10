import{a6 as X,a7 as Y,a8 as Z,a9 as rr,aa as er,c as ar,ab as or,ac as tr,ad as ir,w as sr,l as nr,ae as pr}from"./provider-foVDN_JL.js";import{E as t,T as i}from"./globals--TyacGVf.js";import{c as cr,j as lr}from"./client-DFp2fd_t.js";import{W as dr}from"./GraphViewWidget-DfSOD27j.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./ts4nfdiGraphStyle-DEBK50Pl.js";import"./popover-BGWHeRnQ.js";import"./useCombinedRefs-Crz01-E9.js";import"./reposition_on_scroll-Cz-OzxNz.js";import"./screen_reader_only-CjnVyUXN.js";import"./portal-DgSOguz_.js";import"./focus_trap-fM9jKE6g.js";import"./panel-DXlyosMB.js";import"./shadow-DI4cW_kR.js";import"./_button-1UbPtTmu.js";import"./icon-BEg0MEE-.js";import"./preload-helper-Dp1pzeXC.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";import"./button_empty-DySTPfK5.js";import"./_button_display-BVrXIMzR.js";import"./href_validator-B8HQpRtP.js";import"./button-CugAUulH.js";const hr={...nr,...sr,...ir,...tr,...or,...ar,...er,...rr,...Z,...Y,...X},mr={api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},e={api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1,targetIri:""},br={...e,api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_139544",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},gr={...e,api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},ur={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},Cr={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},yr={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Wr={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0,onNodeClick:r=>{var o;let a=`https://www.ebi.ac.uk/ols4/api/v2/ontologies/chebi/classes/${encodeURIComponent(encodeURIComponent(r))}?includeObsoleteEntities=true`;(o=window.open(a,"_blank"))==null||o.focus()}},Ir={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",targetIri:"http://purl.obolibrary.org/obo/CHEBI_30151",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},fr={...e,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_36875",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Ar={api:i,iri:"https://database.factgrid.de/entity/Q692839",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,targetIri:"",parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},kr={api:i,iri:"https://database.factgrid.de/entity/Q522817",targetIri:"https://database.factgrid.de/entity/Q522788",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},C=new WeakMap;function _r(r,a){let o=C.get(a);o||(o=cr.createRoot(a),C.set(a,o)),o.render(lr.jsx(dr,{...r}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createGraphView:_r};let wr=0;function Gr(){return wr++}const Xr={title:"Hierarchy and Graph/GraphViewWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:pr}}},render:r=>{const a=Gr();return`
<div id="graph_view_widget_container_${a}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createGraphView(
    {
        iri:"${r.iri}",
        ontologyId:"${r.ontologyId}",
        api:"${r.api}",                
        rootWalk: ${r.rootWalk},
        className:${r.className},
        hierarchy: ${r.hierarchy},
        targetIri: "${r.targetIri}",
        onNodeClick: ${r.onNodeClick},
        edgeLabel: ${JSON.stringify(r.edgeLabel)},
        parameter: "${r.parameter}",
        hideLegend: ${r.hideLegend},
        stopFullWidth: ${r.stopFullWidth}
    },
    document.querySelector('#graph_view_widget_container_${a}')
)
<\/script>
        `},argTypes:hr,args:mr},s={args:e},n={args:br,parameters:{docs:{disable:!0}}},p={args:gr,parameters:{docs:{disable:!0}}},c={args:ur,parameters:{docs:{disable:!0}}},l={args:Cr,parameters:{docs:{disable:!0}}},d={args:yr,parameters:{docs:{disable:!0}}},h={args:Wr,parameters:{docs:{disable:!0}}},m={args:Ir,parameters:{docs:{disable:!0}}},b={args:fr,parameters:{docs:{disable:!0}}},g={args:Ar,parameters:{docs:{disable:!0}}},u={args:kr,parameters:{docs:{disable:!0}}};var y,W,I;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: ChebiIonArgs
}`,...(I=(W=s.parameters)==null?void 0:W.docs)==null?void 0:I.source}}};var f,A,k;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: ChebiIonComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(k=(A=n.parameters)==null?void 0:A.docs)==null?void 0:k.source}}};var _,w,G;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: ChebiIonRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(G=(w=p.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var H,E,N;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: ChebiWaterArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(N=(E=c.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var T,B,R;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: ChebiWaterRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(R=(B=l.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var L,S,$;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...($=(S=d.parameters)==null?void 0:S.docs)==null?void 0:$.source}}};var O,v,x;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: WithOnNodeDoubleClickCallbackArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(x=(v=h.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var D,V,j;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(j=(V=m.parameters)==null?void 0:V.docs)==null?void 0:j.source}}};var P,Q,q;b.parameters={...b.parameters,docs:{...(P=b.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: ChebiIonAndIonRadicalWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(q=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:q.source}}};var F,K,U;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: GraphWithGermanLabelArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(U=(K=g.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var J,M,z;u.parameters={...u.parameters,docs:{...(J=u.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: GraphWithGermanLabelWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(z=(M=u.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};const Yr=["ChebiIon","ChebiIonComparison","ChebiIonRootWalk","ChebiWater","ChebiWaterRootWalk","ChebiCaffeineHierarchy","WithOnNodeDoubleClickCallback","ChebiCaffeineHierarchyWithComparison","ChebiIonAndIonRadicalWithComparison","GraphWithGermanLabel","GraphWithGermanLabelWithComparison"];export{d as ChebiCaffeineHierarchy,m as ChebiCaffeineHierarchyWithComparison,s as ChebiIon,b as ChebiIonAndIonRadicalWithComparison,n as ChebiIonComparison,p as ChebiIonRootWalk,c as ChebiWater,l as ChebiWaterRootWalk,g as GraphWithGermanLabel,u as GraphWithGermanLabelWithComparison,h as WithOnNodeDoubleClickCallback,Yr as __namedExportsOrder,Xr as default};
