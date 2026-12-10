import{G as M}from"./widgetDescriptions-wA870Ppl.js";import{G as X}from"./GraphViewWidget-B1jZFvtg.js";import{E as e,T as a}from"./globals-BasEmmWc.js";import{E as Y,F as Z,G as rr,H as er,I as ar,c as or,J as tr,K as sr,L as ir,t as nr,l as pr}from"./storyArgs-CDpxywxW.js";import"./iframe-bvCPfq2q.js";import"./preload-helper-Dp1pzeXC.js";import"./useQuery-BvhW9C6I.js";import"./popover-Dh5Tad24.js";import"./loading_spinner-DuUGHDkB.js";import"./useCombinedRefs-BeENX91B.js";import"./reposition_on_scroll-Bjj_ZR4r.js";import"./screen_reader_only-Bm0k0I6h.js";import"./portal--BF1TUrV.js";import"./focus_trap-Ddu1PODK.js";import"./panel-Dhjdyfck.js";import"./shadow-3yjpn6kK.js";import"./_button-BeEFsMKP.js";import"./icon-TVREiYSO.js";import"./text-MLMz-K7o.js";import"./link.styles-Cl-afons.js";import"./button_empty-Dk7fylna.js";import"./_button_display-D5fi-oeH.js";import"./href_validator-DQRrMdC9.js";import"./button-CHMLRtPK.js";const cr={...pr,...nr,...ir,...sr,...tr,...or,...ar,...er,...rr,...Z,...Y},lr={api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},r={api:a,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1,targetIri:""},hr={...r,api:a,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_139544",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},dr={...r,api:a,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},br={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},mr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},gr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},ur={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0,onNodeClick:j=>{var m;let z=`https://www.ebi.ac.uk/ols4/api/v2/ontologies/chebi/classes/${encodeURIComponent(encodeURIComponent(j))}?includeObsoleteEntities=true`;(m=window.open(z,"_blank"))==null||m.focus()}},Cr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",targetIri:"http://purl.obolibrary.org/obo/CHEBI_30151",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},yr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_36875",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Ir={api:a,iri:"https://database.factgrid.de/entity/Q692839",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,targetIri:"",parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},Wr={api:a,iri:"https://database.factgrid.de/entity/Q522817",targetIri:"https://database.factgrid.de/entity/Q522788",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},Fr={title:"Hierarchy and Graph/GraphViewWidget",component:X,parameters:{layout:"centered",docs:{description:{component:M}}},argTypes:cr,args:lr},o={args:r},t={args:hr,parameters:{docs:{disable:!0}}},s={args:dr,parameters:{docs:{disable:!0}}},i={args:br,parameters:{docs:{disable:!0}}},n={args:mr,parameters:{docs:{disable:!0}}},p={args:gr,parameters:{docs:{disable:!0}}},c={args:ur,parameters:{docs:{disable:!0}}},l={args:Cr,parameters:{docs:{disable:!0}}},h={args:yr,parameters:{docs:{disable:!0}}},d={args:Ir,parameters:{docs:{disable:!0}}},b={args:Wr,parameters:{docs:{disable:!0}}};var g,u,C;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: ChebiIonArgs
}`,...(C=(u=o.parameters)==null?void 0:u.docs)==null?void 0:C.source}}};var y,I,W;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: ChebiIonComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(W=(I=t.parameters)==null?void 0:I.docs)==null?void 0:W.source}}};var A,f,k;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: ChebiIonRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(k=(f=s.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var G,H,E;i.parameters={...i.parameters,docs:{...(G=i.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: ChebiWaterArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(E=(H=i.parameters)==null?void 0:H.docs)==null?void 0:E.source}}};var _,T,B;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: ChebiWaterRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(B=(T=n.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var R,S,L;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(L=(S=p.parameters)==null?void 0:S.docs)==null?void 0:L.source}}};var N,w,O;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: WithOnNodeDoubleClickCallbackArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(O=(w=c.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};var D,V,P;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(P=(V=l.parameters)==null?void 0:V.docs)==null?void 0:P.source}}};var K,Q,v;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: ChebiIonAndIonRadicalWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(v=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:v.source}}};var x,U,q;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: GraphWithGermanLabelArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(q=(U=d.parameters)==null?void 0:U.docs)==null?void 0:q.source}}};var F,J,$;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: GraphWithGermanLabelWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...($=(J=b.parameters)==null?void 0:J.docs)==null?void 0:$.source}}};const Jr=["ChebiIon","ChebiIonComparison","ChebiIonRootWalk","ChebiWater","ChebiWaterRootWalk","ChebiCaffeineHierarchy","WithOnNodeDoubleClickCallback","ChebiCaffeineHierarchyWithComparison","ChebiIonAndIonRadicalWithComparison","GraphWithGermanLabel","GraphWithGermanLabelWithComparison"];export{p as ChebiCaffeineHierarchy,l as ChebiCaffeineHierarchyWithComparison,o as ChebiIon,h as ChebiIonAndIonRadicalWithComparison,t as ChebiIonComparison,s as ChebiIonRootWalk,i as ChebiWater,n as ChebiWaterRootWalk,d as GraphWithGermanLabel,b as GraphWithGermanLabelWithComparison,c as WithOnNodeDoubleClickCallback,Jr as __namedExportsOrder,Fr as default};
