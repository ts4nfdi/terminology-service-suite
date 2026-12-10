import{G as yr}from"./widgetDescriptions-wA870Ppl.js";import{G as Ir}from"./GraphViewWidget-C__lGjuQ.js";import{A as mr,B as dr,b as hr,E as o,T as e}from"./globals-CO-hocpt.js";import{E as Ar,F as Wr,G as kr,H as fr,I as Br,c as Pr,J as Or,K as Gr,L as Tr,t as Hr,M as _r,l as I}from"./storyArgs-hKDnbVfT.js";import"./iframe-BuM-rON_.js";import"./preload-helper-Dp1pzeXC.js";import"./useQuery-BNHu-nwm.js";import"./OntoPortalApi-F2YGSXWo.js";import"./call_out-03t1TwLZ.js";import"./loading_spinner-CuuThwfZ.js";import"./button_icon-D2M4Vgsp.js";import"./_button_display-ZDouRgWn.js";import"./href_validator-iNDLJJIP.js";import"./useCombinedRefs-C3yRNnqq.js";import"./_button-BpecoTcV.js";import"./icon-CLZTqkEM.js";import"./title-CpFAfK7H.js";import"./text-WfHV0krZ.js";import"./link.styles-DRkjEFkB.js";import"./screen_reader_only-BSLIVBGY.js";import"./spacer-DG2f22s9.js";import"./panel-DtED00CM.js";import"./shadow-B70-Khwl.js";import"./popover-Bl_u4qHt.js";import"./reposition_on_scroll-CioE5i9B.js";import"./portal-BBXdSs1f.js";import"./focus_trap-E86pWrWi.js";import"./button_empty-C2mBmDRm.js";import"./button-BFzsFf4t.js";const Nr={api:{...I.api,options:[...I.api.options,dr,hr,mr]},..._r,backendType:{control:"select",options:["ols","ontoportal"],description:"Selects the built-in API backend matching `api`: `ols` or `ontoportal`. Defaults to `ols` when omitted. A supplied `graphDriver` overrides this selection.",table:{defaultValue:{summary:"ols"}}},graphDriver:{control:!1,description:'Optional custom driver implementing getGraph(request): Promise<GraphData>. OLS and OntoPortal have built-in drivers, so users of those services do not need to supply graphDriver. Omit it and configure api, backendType (defaults to "ols"), and apiKey for OntoPortal. Custom drivers override the built-in selection, handle their own authentication, and should retain a stable instance across React renders.'},...Hr,...Tr,...Gr,...Or,...Pr,...Br,...fr,...kr,...Wr,...Ar},Er={api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},r={api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1,targetIri:""},vr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_139544",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},Sr={...r,api:e,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},Dr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},Rr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},Lr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},wr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0,onNodeClick:ur=>{var y;let Cr=`https://www.ebi.ac.uk/ols4/api/v2/ontologies/chebi/classes/${encodeURIComponent(encodeURIComponent(ur))}?includeObsoleteEntities=true`;(y=window.open(Cr,"_blank"))==null||y.focus()}},xr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",targetIri:"http://purl.obolibrary.org/obo/CHEBI_30151",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Kr={...r,api:o,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_36875",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Vr={api:e,iri:"https://database.factgrid.de/entity/Q692839",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,targetIri:"",parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},Fr={api:e,iri:"https://database.factgrid.de/entity/Q522817",targetIri:"https://database.factgrid.de/entity/Q522788",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},gr={api:hr,backendType:"ontoportal",apiKey:"",iri:"http://purl.bioontology.org/ontology/MESH/D008545",ontologyId:"MESH",rootWalk:!0,hierarchy:!0},br={api:dr,backendType:"ontoportal",apiKey:"",iri:"http://terminologies.gfbio.org/terms/BioBank_lepidoptera",ontologyId:"BIOBANK",rootWalk:!0,hierarchy:!0},Mr={...br,api:mr,iri:"http://purl.obolibrary.org/obo/FOODON_00003538",targetIri:"http://purl.obolibrary.org/obo/FOODON_00003459",ontologyId:"FOODON",rootWalk:!0,hierarchy:!0},Qr={...br,iri:"http://purl.obolibrary.org/obo/NCBITaxon_2489341",targetIri:"http://purl.obolibrary.org/obo/NCBITaxon_643745",ontologyId:"NCBITAXON",rootWalk:!0,hierarchy:!0},Wo={title:"Hierarchy and Graph/GraphViewWidget",component:Ir,parameters:{layout:"centered",docs:{description:{component:yr}}},argTypes:Nr,args:Er},a={args:r},t={args:vr,parameters:{docs:{disable:!0}}},s={args:Sr,parameters:{docs:{disable:!0}}},i={args:Dr,parameters:{docs:{disable:!0}}},n={args:Rr,parameters:{docs:{disable:!0}}},p={args:Lr,parameters:{docs:{disable:!0}}},c={args:wr,parameters:{docs:{disable:!0}}},l={args:xr,parameters:{docs:{disable:!0}}},m={args:Kr,parameters:{docs:{disable:!0}}},d={args:Vr,parameters:{docs:{disable:!0}}},h={args:Fr,parameters:{docs:{disable:!0}}},g={name:"BioPortal Hierarchy",args:gr},b={name:"BiodivPortal Hierarchy",args:{...gr,rootWalk:!0,hierarchy:!0}},u={name:"AgroPortal Comparison",args:Mr},C={name:"BiodivPortal Complex Comparison",args:Qr};var A,W,k;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: ChebiIonArgs
}`,...(k=(W=a.parameters)==null?void 0:W.docs)==null?void 0:k.source}}};var f,B,P;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: ChebiIonComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(P=(B=t.parameters)==null?void 0:B.docs)==null?void 0:P.source}}};var O,G,T;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: ChebiIonRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(T=(G=s.parameters)==null?void 0:G.docs)==null?void 0:T.source}}};var H,_,N;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: ChebiWaterArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(N=(_=i.parameters)==null?void 0:_.docs)==null?void 0:N.source}}};var E,v,S;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: ChebiWaterRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var D,R,L;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(L=(R=p.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};var w,x,K;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: WithOnNodeDoubleClickCallbackArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(K=(x=c.parameters)==null?void 0:x.docs)==null?void 0:K.source}}};var V,F,M;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(M=(F=l.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var Q,q,U;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: ChebiIonAndIonRadicalWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(U=(q=m.parameters)==null?void 0:q.docs)==null?void 0:U.source}}};var J,X,$;d.parameters={...d.parameters,docs:{...(J=d.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: GraphWithGermanLabelArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...($=(X=d.parameters)==null?void 0:X.docs)==null?void 0:$.source}}};var j,z,Y;h.parameters={...h.parameters,docs:{...(j=h.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: GraphWithGermanLabelWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(Y=(z=h.parameters)==null?void 0:z.docs)==null?void 0:Y.source}}};var Z,rr,or;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: "BioPortal Hierarchy",
  args: BioPortalGraphArgs
}`,...(or=(rr=g.parameters)==null?void 0:rr.docs)==null?void 0:or.source}}};var er,ar,tr;b.parameters={...b.parameters,docs:{...(er=b.parameters)==null?void 0:er.docs,source:{originalSource:`{
  name: "BiodivPortal Hierarchy",
  args: {
    ...BioPortalGraphArgs,
    rootWalk: true,
    hierarchy: true
  }
}`,...(tr=(ar=b.parameters)==null?void 0:ar.docs)==null?void 0:tr.source}}};var sr,ir,nr;u.parameters={...u.parameters,docs:{...(sr=u.parameters)==null?void 0:sr.docs,source:{originalSource:`{
  name: "AgroPortal Comparison",
  args: AgroPortalComparisonArgs
}`,...(nr=(ir=u.parameters)==null?void 0:ir.docs)==null?void 0:nr.source}}};var pr,cr,lr;C.parameters={...C.parameters,docs:{...(pr=C.parameters)==null?void 0:pr.docs,source:{originalSource:`{
  name: "BiodivPortal Complex Comparison",
  args: BiodivPortalComplexComparisonArgs
}`,...(lr=(cr=C.parameters)==null?void 0:cr.docs)==null?void 0:lr.source}}};const ko=["ChebiIon","ChebiIonComparison","ChebiIonRootWalk","ChebiWater","ChebiWaterRootWalk","ChebiCaffeineHierarchy","WithOnNodeDoubleClickCallback","ChebiCaffeineHierarchyWithComparison","ChebiIonAndIonRadicalWithComparison","GraphWithGermanLabel","GraphWithGermanLabelWithComparison","OntoPortal","BiodivPortalHierarchy","AgroPortalComplexComparison","BiodivPortalComplexComparison"];export{u as AgroPortalComplexComparison,C as BiodivPortalComplexComparison,b as BiodivPortalHierarchy,p as ChebiCaffeineHierarchy,l as ChebiCaffeineHierarchyWithComparison,a as ChebiIon,m as ChebiIonAndIonRadicalWithComparison,t as ChebiIonComparison,s as ChebiIonRootWalk,i as ChebiWater,n as ChebiWaterRootWalk,d as GraphWithGermanLabel,h as GraphWithGermanLabelWithComparison,g as OntoPortal,c as WithOnNodeDoubleClickCallback,ko as __namedExportsOrder,Wo as default};
