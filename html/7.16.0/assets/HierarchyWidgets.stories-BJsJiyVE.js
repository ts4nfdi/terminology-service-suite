import{aL as s,aO as ur,aN as br,aa as Tr,aU as Ir,b0 as Ar,b1 as Hr,b2 as Sr,b3 as Nr,b4 as fr,b5 as Or,b6 as Er,b7 as _r,b8 as kr,o as vr,v as Cr,ae as Lr,b9 as Rr,ba as Ur,bb as Pr}from"./provider-CGUhcwmm.js";import{E as a,T as hr,c as $r,F as wr}from"./globals-BRPlzodq.js";import"./index-BxlMbtUe.js";import"./client-DFp2fd_t.js";import"./HierarchyWidget-ztJzuFPn.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./OntoPortalApi-CwibgRRH.js";import"./OntologyBadge-CQWMNfoB.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./title-CCbv0cWg.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./button-Ban99pZb.js";import"./_button_display-BKy0Zf-O.js";import"./useCombinedRefs-Crz01-E9.js";import"./spacer-B9TOmHlm.js";import"./accordion-D7tJmFfR.js";import"./button_icon-twGCkQy_.js";import"./health-C60MuQFv.js";import"./flex_group-BTQX8J8G.js";import"./flex_item-CpZqag_3.js";import"./panel-BCQO2hVk.js";import"./shadow-C3r1EJ72.js";const Gr={...Ur,...Rr,...Lr,...Cr,...vr,...kr,..._r,...Er,...Or,...fr,...Nr,...Sr,...Hr,...Ar,...Ir,...Tr,...br,...ur},e={apiUrl:"",backendType:"ols",apiKey:"",onNavigateToEntity:"Console message",onNavigateToOntology:"Console message",iri:"",ontologyId:"",entityType:"term",includeObsoleteEntities:s.INCLUDE_OBSOLETE_ENTITIES,preferredRoots:s.PREFERRED_ROOTS,keepExpansionStates:s.KEEP_EXPANSION_STATES,showSiblingsOnInit:s.SHOW_SIBLINGS_ON_INIT,useLegacy:s.USE_LEGACY,hierarchyWrap:s.WRAP,parameter:"",targetIri:"",showHeader:s.SHOW_HEADER,showComparisonTitleInHeader:s.SHOW_COMPARISON_TITLE_IN_HEADER},Dr={...e,apiUrl:a,backendType:"ols",iri:"http://purl.obolibrary.org/obo/MONDO_0005015",entityType:"class",ontologyId:"efo"},Wr={...e,apiUrl:a,backendType:"ols",iri:"http://purl.obolibrary.org/obo/IAO_0000120",entityType:"individual",ontologyId:"bco"},Br={...e,apiUrl:a,backendType:"ols",iri:"",entityType:"class",ontologyId:"uberon",preferredRoots:!0},xr={...e,apiUrl:a,backendType:"ols",iri:"",entityType:"class",ontologyId:"uberon",includeObsoleteEntities:!0,useLegacy:!0},Kr={...e,apiUrl:a,backendType:"ols",iri:"",entityType:"property",ontologyId:"bco",useLegacy:!0},Mr={...e,apiUrl:a,backendType:"ols",iri:"",entityType:"individual",ontologyId:"bco"},Fr={...e,apiUrl:a,backendType:"ols",iri:"http://purl.obolibrary.org/obo/UBERON_2001747",entityType:"class",ontologyId:"uberon"},Qr={...e,apiUrl:wr,backendType:"skosmos",iri:"http://www.yso.fi/onto/yso/p864",ontologyId:"yso"},Vr={...e,apiUrl:"https://concepts.sagepub.com/vocabularies/rest/v1/",backendType:"skosmos",iri:"https://concepts.sagepub.com/social-science/concept/economic_forecasting",ontologyId:"social-science"},Yr={...e,apiUrl:"https://data.biodivportal.gfbio.org",backendType:"ontoportal",iri:"http://terminologies.gfbio.org/terms/IOC_Strigops-habroptila",ontologyId:"IOC",entityType:"class",apiKey:""},jr={...e,apiUrl:$r,backendType:"ols",iri:"http://purl.obolibrary.org/obo/NCIT_C2984",entityType:"class",ontologyId:"ncit",useLegacy:!0},qr={...e,apiUrl:hr,backendType:"ols",iri:"https://database.factgrid.de/entity/Q692839",entityType:"class",ontologyId:"ohdab",useLegacy:!1,parameter:"lang=de"},Xr={...e,apiUrl:"https://agrovoc.fao.org/browse/rest/v1/",backendType:"skosmos",iri:"http://aims.fao.org/aos/agrovoc/c_1731",showSiblingsOnInit:!0,ontologyId:"agrovoc",parameter:"lang=de"},Zr={...e,apiUrl:a,backendType:"ols",iri:"http://purl.obolibrary.org/obo/CHEBI_27594",targetIri:"http://purl.obolibrary.org/obo/CHEBI_18248",entityType:"class",ontologyId:"chebi"},zr={...e,apiUrl:a,backendType:"ols",iri:"http://purl.obolibrary.org/obo/MONDO_0005015",targetIri:"http://purl.obolibrary.org/obo/MONDO_0004335",entityType:"class",ontologyId:"efo"},Jr={...e,apiUrl:hr,backendType:"ols",iri:"https://database.factgrid.de/entity/Q692839",targetIri:"https://database.factgrid.de/entity/Q522788",entityType:"class",ontologyId:"ohdab",useLegacy:!1,parameter:"lang=de"};let re=0;function ee(){return re++}const Re={title:"Hierarchy and Graph/HierarchyWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:Pr}}},render:r=>{const A=ee();return`        
<div id="hierarchy_semlookp_container_${A}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createHierarchy(
    {
        apiUrl:"${r.apiUrl}",
        apiKey:"${r.apiKey}",
        backendType:"${r.backendType}",
        iri:"${r.iri}",
        entityType:"${r.entityType}",
        ontologyId:"${r.ontologyId}",
        includeObsoleteEntities:${r.includeObsoleteEntities},
        useLegacy:${r.useLegacy},
        preferredRoots:${r.preferredRoots},
        keepExpansionStates:${r.keepExpansionStates},
        showSiblingsOnInit:${r.showSiblingsOnInit},
        onNavigateToEntity:${r.onNavigateToEntity},
        onNavigateToOntology:${r.onNavigateToOntology},
        hierarchyWrap:${r.hierarchyWrap},
        showHeader:${r.showHeader},
        showComparisonTitleInHeader:${r.showComparisonTitleInHeader},
        targetIri:"${r.targetIri}",
        className:"${r.className}",
        parameter:"${r.parameter}"
    },
    document.querySelector('#hierarchy_semlookp_container_${A}')
)
<\/script>
        `},argTypes:Gr,args:e},o={args:{...Dr,className:"ts4nfdi-hierarchy-style"}},t={args:{...Wr,className:"ts4nfdi-hierarchy-style"}},i={args:{...Br,className:"ts4nfdi-hierarchy-style"}},n={args:{...xr,className:"ts4nfdi-hierarchy-style"}},c={args:{...Kr,className:"ts4nfdi-hierarchy-style"}},p={args:{...Mr,className:"ts4nfdi-hierarchy-style"}},y={args:{...Fr,className:"ts4nfdi-hierarchy-style"}},l={args:{...Qr,className:"ts4nfdi-hierarchy-style"}},d={args:{...Vr,className:"ts4nfdi-hierarchy-style"}},m={args:{...Yr,className:"ts4nfdi-hierarchy-style"}},g={args:{...jr,className:"ts4nfdi-hierarchy-style"}},h={args:{...qr,className:"ts4nfdi-hierarchy-style"}},u={args:{...Xr,className:"ts4nfdi-hierarchy-style"}},b={args:{...Zr,className:"ts4nfdi-hierarchy-style"}},T={args:{...Jr,className:"ts4nfdi-hierarchy-style"}},I={args:{...zr,className:"ts4nfdi-hierarchy-style"}};var H,S,N;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...ClassHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(N=(S=o.parameters)==null?void 0:S.docs)==null?void 0:N.source}}};var f,O,E;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...IndividualHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(E=(O=t.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};var _,k,v;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...PreferredRootsArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(v=(k=i.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var C,L,R;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...IncludeObsoleteEntitiesArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(R=(L=n.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var U,P,$;c.parameters={...c.parameters,docs:{...(U=c.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...PropertyRootsArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...($=(P=c.parameters)==null?void 0:P.docs)==null?void 0:$.source}}};var w,G,D;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...IndividualRootsArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(D=(G=p.parameters)==null?void 0:G.docs)==null?void 0:D.source}}};var W,B,x;y.parameters={...y.parameters,docs:{...(W=y.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...LargeHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(x=(B=y.parameters)==null?void 0:B.docs)==null?void 0:x.source}}};var K,M,F;l.parameters={...l.parameters,docs:{...(K=l.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...SkosHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(F=(M=l.parameters)==null?void 0:M.docs)==null?void 0:F.source}}};var Q,V,Y;d.parameters={...d.parameters,docs:{...(Q=d.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...SagePubHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(Y=(V=d.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var j,q,X;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...OntoportalHierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(X=(q=m.parameters)==null?void 0:q.docs)==null?void 0:X.source}}};var Z,z,J;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...OLS3HierarchyArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(J=(z=g.parameters)==null?void 0:z.docs)==null?void 0:J.source}}};var rr,er,ar;h.parameters={...h.parameters,docs:{...(rr=h.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  args: {
    ...OLSGermanArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(ar=(er=h.parameters)==null?void 0:er.docs)==null?void 0:ar.source}}};var sr,or,tr;u.parameters={...u.parameters,docs:{...(sr=u.parameters)==null?void 0:sr.docs,source:{originalSource:`{
  args: {
    ...SkosmosAgrovocGermanArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(tr=(or=u.parameters)==null?void 0:or.docs)==null?void 0:tr.source}}};var ir,nr,cr;b.parameters={...b.parameters,docs:{...(ir=b.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  args: {
    ...CompareHierarchiesArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(cr=(nr=b.parameters)==null?void 0:nr.docs)==null?void 0:cr.source}}};var pr,yr,lr;T.parameters={...T.parameters,docs:{...(pr=T.parameters)==null?void 0:pr.docs,source:{originalSource:`{
  args: {
    ...CompareHierarchiesGermanArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(lr=(yr=T.parameters)==null?void 0:yr.docs)==null?void 0:lr.source}}};var dr,mr,gr;I.parameters={...I.parameters,docs:{...(dr=I.parameters)==null?void 0:dr.docs,source:{originalSource:`{
  args: {
    ...CompareHierarchiesSubEntityArgs,
    className: "ts4nfdi-hierarchy-style"
  }
}`,...(gr=(mr=I.parameters)==null?void 0:mr.docs)==null?void 0:gr.source}}};const Ue=["ClassHierarchy","IndividualHierarchy","PreferredRoots","IncludeObsoleteEntities","PropertyRoots","IndividualRoots","LargeHierarchy","SkosHierarchy","SagePubHierarchy","OntoportalHierarchy","OLS3Hierarchy","OLSGerman","SkosmosAgrovocGerman","CompareHierarchies","CompareHierarchiesGerman","CompareHierarchiesSubEntity"];export{o as ClassHierarchy,b as CompareHierarchies,T as CompareHierarchiesGerman,I as CompareHierarchiesSubEntity,n as IncludeObsoleteEntities,t as IndividualHierarchy,p as IndividualRoots,y as LargeHierarchy,g as OLS3Hierarchy,h as OLSGerman,m as OntoportalHierarchy,i as PreferredRoots,c as PropertyRoots,d as SagePubHierarchy,l as SkosHierarchy,u as SkosmosAgrovocGerman,Ue as __namedExportsOrder,Re as default};
