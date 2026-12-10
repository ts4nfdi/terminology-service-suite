import{a6 as Ir,a7 as Wr,a8 as Ar,a9 as fr,aa as kr,c as Br,ab as Or,ac as Pr,ad as _r,w as Nr,ae as Tr,l as A,af as Gr}from"./provider-CGUhcwmm.js";import{A as gr,B as br,b as ur,E as t,T as i}from"./globals-BRPlzodq.js";import{c as Hr,j as vr}from"./client-DFp2fd_t.js";import{W as wr}from"./GraphViewWidget-C2UCmbiJ.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./ts4nfdiGraphStyle-DEBK50Pl.js";import"./OntoPortalApi-CwibgRRH.js";import"./call_out-CTU6D89k.js";import"./button_icon-twGCkQy_.js";import"./_button_display-BKy0Zf-O.js";import"./href_validator-B8HQpRtP.js";import"./useCombinedRefs-Crz01-E9.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./title-CCbv0cWg.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";import"./spacer-B9TOmHlm.js";import"./screen_reader_only-DWEzlUaP.js";import"./popover-B3uCrLdU.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./portal-BoA2f7-R.js";import"./focus_trap-DBTSx553.js";import"./button_empty-MoS1dnVl.js";import"./button-Ban99pZb.js";const Er={api:{...A.api,options:[...A.api.options,br,ur,gr]},...Tr,backendType:{control:"select",options:["ols","ontoportal"],description:"Selects the built-in API backend matching `api`: `ols` or `ontoportal`. Defaults to `ols` when omitted. A supplied `graphDriver` overrides this selection.",table:{defaultValue:{summary:"ols"}}},graphDriver:{control:!1,description:'Optional custom driver implementing getGraph(request): Promise<GraphData>. OLS and OntoPortal have built-in drivers, so users of those services do not need to supply graphDriver. Omit it and configure api, backendType (defaults to "ols"), and apiKey for OntoPortal. Custom drivers override the built-in selection, handle their own authentication, and should retain a stable instance across React renders.'},...Nr,..._r,...Pr,...Or,...Br,...kr,...fr,...Ar,...Wr,...Ir},Sr={api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},o={api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!1,hierarchy:!1,targetIri:""},Rr={...o,api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_139544",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},Dr={...o,api:i,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},Lr={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!1,hierarchy:!1},xr={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_15377",ontologyId:"chebi",rootWalk:!0,hierarchy:!1},$r={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Kr={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",ontologyId:"chebi",rootWalk:!0,hierarchy:!0,onNodeClick:r=>{var a;let e=`https://www.ebi.ac.uk/ols4/api/v2/ontologies/chebi/classes/${encodeURIComponent(encodeURIComponent(r))}?includeObsoleteEntities=true`;(a=window.open(e,"_blank"))==null||a.focus()}},Vr={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_27732",targetIri:"http://purl.obolibrary.org/obo/CHEBI_30151",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},Fr={...o,api:t,iri:"http://purl.obolibrary.org/obo/CHEBI_24870",targetIri:"http://purl.obolibrary.org/obo/CHEBI_36875",ontologyId:"chebi",rootWalk:!0,hierarchy:!0},jr={api:i,iri:"https://database.factgrid.de/entity/Q692839",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,targetIri:"",parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},Jr={api:i,iri:"https://database.factgrid.de/entity/Q522817",targetIri:"https://database.factgrid.de/entity/Q522788",ontologyId:"ohdab",rootWalk:!0,hierarchy:!0,parameter:"lang=de",edgeLabel:"OhdAB-Kategorie"},yr={api:ur,backendType:"ontoportal",apiKey:"",iri:"http://purl.bioontology.org/ontology/MESH/D008545",ontologyId:"MESH",rootWalk:!0,hierarchy:!0},Cr={api:br,backendType:"ontoportal",apiKey:"",iri:"http://terminologies.gfbio.org/terms/BioBank_lepidoptera",ontologyId:"BIOBANK",rootWalk:!0,hierarchy:!0},qr={...Cr,api:gr,iri:"http://purl.obolibrary.org/obo/FOODON_00003538",targetIri:"http://purl.obolibrary.org/obo/FOODON_00003459",ontologyId:"FOODON",rootWalk:!0,hierarchy:!0},Mr={...Cr,iri:"http://purl.obolibrary.org/obo/NCBITaxon_2489341",targetIri:"http://purl.obolibrary.org/obo/NCBITaxon_643745",ontologyId:"NCBITAXON",rootWalk:!0,hierarchy:!0},f=new WeakMap;function Qr(r,e){let a=f.get(e);a||(a=Hr.createRoot(e),f.set(e,a)),a.render(vr.jsx(wr,{...r}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createGraphView:Qr};let Ur=0;function Xr(){return Ur++}const _o={title:"Hierarchy and Graph/GraphViewWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:Gr}}},render:r=>{const e=Xr();return`
<div id="graph_view_widget_container_${e}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createGraphView(
    {
        iri:"${r.iri}",
        ontologyId:"${r.ontologyId}",
        api:"${r.api}",
        backendType: ${JSON.stringify(r.backendType)},
        apiKey: ${JSON.stringify(r.apiKey)},
        rootWalk: ${r.rootWalk},
        className:${r.className},
        hierarchy: ${r.hierarchy},
        targetIri: ${JSON.stringify(r.targetIri)},
        onNodeClick: ${r.onNodeClick},
        edgeLabel: ${JSON.stringify(r.edgeLabel)},
        parameter: "${r.parameter}",
        hideLegend: ${r.hideLegend},
        stopFullWidth: ${r.stopFullWidth}
    },
    document.querySelector('#graph_view_widget_container_${e}')
)
<\/script>
        `},argTypes:Er,args:Sr},s={args:o},n={args:Rr,parameters:{docs:{disable:!0}}},p={args:Dr,parameters:{docs:{disable:!0}}},c={args:Lr,parameters:{docs:{disable:!0}}},l={args:xr,parameters:{docs:{disable:!0}}},d={args:$r,parameters:{docs:{disable:!0}}},h={args:Kr,parameters:{docs:{disable:!0}}},m={args:Vr,parameters:{docs:{disable:!0}}},g={args:Fr,parameters:{docs:{disable:!0}}},b={args:jr,parameters:{docs:{disable:!0}}},u={args:Jr,parameters:{docs:{disable:!0}}},y={name:"BioPortal Hierarchy",args:yr},C={name:"BiodivPortal Hierarchy",args:{...yr,rootWalk:!0,hierarchy:!0}},I={name:"AgroPortal Comparison",args:qr},W={name:"BiodivPortal Complex Comparison",args:Mr};var k,B,O;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: ChebiIonArgs
}`,...(O=(B=s.parameters)==null?void 0:B.docs)==null?void 0:O.source}}};var P,_,N;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: ChebiIonComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(N=(_=n.parameters)==null?void 0:_.docs)==null?void 0:N.source}}};var T,G,H;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: ChebiIonRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(H=(G=p.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var v,w,E;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: ChebiWaterArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(E=(w=c.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var S,R,D;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: ChebiWaterRootWalkArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(D=(R=l.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};var L,x,$;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...($=(x=d.parameters)==null?void 0:x.docs)==null?void 0:$.source}}};var K,V,F;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: WithOnNodeDoubleClickCallbackArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(F=(V=h.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var j,J,q;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: ChebiCaffeineHierarchyWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(q=(J=m.parameters)==null?void 0:J.docs)==null?void 0:q.source}}};var M,Q,U;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: ChebiIonAndIonRadicalWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(U=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,z,Y;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: GraphWithGermanLabelArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(Y=(z=b.parameters)==null?void 0:z.docs)==null?void 0:Y.source}}};var Z,rr,or;u.parameters={...u.parameters,docs:{...(Z=u.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: GraphWithGermanLabelWithComparisonArgs,
  parameters: {
    docs: {
      disable: true
    }
  }
}`,...(or=(rr=u.parameters)==null?void 0:rr.docs)==null?void 0:or.source}}};var er,ar,tr;y.parameters={...y.parameters,docs:{...(er=y.parameters)==null?void 0:er.docs,source:{originalSource:`{
  name: "BioPortal Hierarchy",
  args: BioPortalGraphArgs
}`,...(tr=(ar=y.parameters)==null?void 0:ar.docs)==null?void 0:tr.source}}};var ir,sr,nr;C.parameters={...C.parameters,docs:{...(ir=C.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  name: "BiodivPortal Hierarchy",
  args: {
    ...BioPortalGraphArgs,
    rootWalk: true,
    hierarchy: true
  }
}`,...(nr=(sr=C.parameters)==null?void 0:sr.docs)==null?void 0:nr.source}}};var pr,cr,lr;I.parameters={...I.parameters,docs:{...(pr=I.parameters)==null?void 0:pr.docs,source:{originalSource:`{
  name: "AgroPortal Comparison",
  args: AgroPortalComparisonArgs
}`,...(lr=(cr=I.parameters)==null?void 0:cr.docs)==null?void 0:lr.source}}};var dr,hr,mr;W.parameters={...W.parameters,docs:{...(dr=W.parameters)==null?void 0:dr.docs,source:{originalSource:`{
  name: "BiodivPortal Complex Comparison",
  args: BiodivPortalComplexComparisonArgs
}`,...(mr=(hr=W.parameters)==null?void 0:hr.docs)==null?void 0:mr.source}}};const No=["ChebiIon","ChebiIonComparison","ChebiIonRootWalk","ChebiWater","ChebiWaterRootWalk","ChebiCaffeineHierarchy","WithOnNodeDoubleClickCallback","ChebiCaffeineHierarchyWithComparison","ChebiIonAndIonRadicalWithComparison","GraphWithGermanLabel","GraphWithGermanLabelWithComparison","OntoPortal","BiodivPortalHierarchy","AgroPortalComplexComparison","BiodivPortalComplexComparison"];export{I as AgroPortalComplexComparison,W as BiodivPortalComplexComparison,C as BiodivPortalHierarchy,d as ChebiCaffeineHierarchy,m as ChebiCaffeineHierarchyWithComparison,s as ChebiIon,g as ChebiIonAndIonRadicalWithComparison,n as ChebiIonComparison,p as ChebiIonRootWalk,c as ChebiWater,l as ChebiWaterRootWalk,b as GraphWithGermanLabel,u as GraphWithGermanLabelWithComparison,y as OntoPortal,h as WithOnNodeDoubleClickCallback,No as __namedExportsOrder,_o as default};
