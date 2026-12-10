import{u as K,o as L,v as X,y as Y,B as Z,p as oo,w as ro,z as to,C as eo,l as ao,a5 as io}from"./provider-CGUhcwmm.js";import{E as r}from"./globals-BRPlzodq.js";import{c as so,j as no}from"./client-DFp2fd_t.js";import{W as po}from"./EntityRelationsWidget-CrjO2a-W.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./ClassExpression-HnOSbb7s.js";import"./OntologyBadge-CQWMNfoB.js";import"./badge-ZQTZiYDb.js";import"./href_validator-B8HQpRtP.js";import"./color_utils-DXo7H-IU.js";import"./_button-BP895Vhi.js";import"./icon-CzyWwSEm.js";import"./preload-helper-Dp1pzeXC.js";import"./inner_text-5nne4HKF.js";import"./ExpandableOntologyBadgeList-DhL3MBoC.js";import"./Tooltip-BuxFNPxc.js";import"./icon_tip-B-zDUaQB.js";import"./tool_tip-D9fgB_Vl.js";import"./reposition_on_scroll-C9U9N-WF.js";import"./shadow-C3r1EJ72.js";import"./panel-BCQO2hVk.js";import"./portal-BoA2f7-R.js";import"./useCombinedRefs-Crz01-E9.js";import"./card-BHoIW5Zi.js";import"./spacer-B9TOmHlm.js";import"./button-Ban99pZb.js";import"./_button_display-BKy0Zf-O.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";import"./title-CCbv0cWg.js";import"./flex_item-CpZqag_3.js";const go={...ao,...eo,...to,...ro,...oo,...Z,...Y,...X,...L,...K},mo={api:"https://semanticlookup.zbmed.de/api/",iri:"",ontologyId:"",entityType:"term",hasTitle:!0,showBadges:!0,parameter:"",onNavigateToEntity:"Console message",onNavigateToOntology:"Console message",onNavigateToDisambiguate:"Console message"},co={api:r,entityType:"term",ontologyId:"agro",iri:"http://purl.obolibrary.org/obo/AGRO_00000002"},lo={api:r,entityType:"term",ontologyId:"go",iri:"http://purl.obolibrary.org/obo/BFO_0000004"},yo={api:r,entityType:"individual",ontologyId:"bco",iri:"http://purl.obolibrary.org/obo/IAO_0000120"},uo={api:r,entityType:"term",ontologyId:"go",iri:"http://purl.obolibrary.org/obo/GO_0048021"},To={api:r,entityType:"term",ontologyId:"bfo",iri:"http://purl.obolibrary.org/obo/BFO_0000001"},Ao={api:r,entityType:"property",ontologyId:"ro",iri:"http://purl.obolibrary.org/obo/RO_0000057"},bo={api:r,entityType:"property",ontologyId:"ro",iri:"http://purl.obolibrary.org/obo/RO_0002170"},Io={api:r,entityType:"term",ontologyId:"iao",iri:"http://purl.obolibrary.org/obo/IAO_0000078"},vo={api:r,entityType:"term",ontologyId:"aism",iri:"http://purl.obolibrary.org/obo/UBERON_0000006"},Eo={api:r,entityType:"term",ontologyId:"foodon",iri:"http://purl.obolibrary.org/obo/FOODON_00003382"},fo={api:r,entityType:"individual",ontologyId:"bco",iri:"http://purl.obolibrary.org/obo/IAO_0000120",onNavigateToEntity:"Navigate to EBI page",onNavigateToOntology:"Navigate to EBI page",onNavigateToDisambiguate:"Navigate to EBI page"},u=new WeakMap;function Oo(o,t){let e=u.get(t);e||(e=so.createRoot(t),u.set(t,e)),e.render(no.jsx(po,{...o}))}window.ts4nfdiWidgets={...window.ts4nfdiWidgets,createEntityRelations:Oo};let No=0;function ho(){return No++}const ar={title:"Additional Entity Metadata/EntityRelationsWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:io}}},render:o=>{const t=ho();return`
<div id="autocomplete_widget_container_${t}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createEntityRelations(
    {
        api:"${o.api}",
        entityType:"${o.entityType}",
        ontologyId:"${o.ontologyId}",
        iri:"${o.iri}",
        hasTitle:${o.hasTitle},
        showBadges:${o.showBadges},
        parameter:"${o.parameter}",
        onNavigateToEntity:${o.onNavigateToEntity},
        onNavigateToOntology:${o.onNavigateToOntology},
        onNavigateToDisambiguate:${o.onNavigateToDisambiguate}
    },
    document.querySelector('#autocomplete_widget_container_${t}')
)
<\/script>
        `},argTypes:go,args:mo},a={args:co},i={args:lo},s={args:yo},n={args:uo},p={args:To},g={args:Ao},m={args:bo},c={args:Io},l={args:vo},y={args:Eo},d={args:fo};var T,A,b;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: SubEntityOfArgs
}`,...(b=(A=a.parameters)==null?void 0:A.docs)==null?void 0:b.source}}};var I,v,E;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: AllValuesFromArgs
}`,...(E=(v=i.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var f,O,N;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: DifferentFromArgs
}`,...(N=(O=s.parameters)==null?void 0:O.docs)==null?void 0:N.source}}};var h,S,_;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: EquivalentToArgs
}`,...(_=(S=n.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var B,w,R;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: SingleValueArgs
}`,...(R=(w=p.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var C,D,$;g.parameters={...g.parameters,docs:{...(C=g.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: InverseOfArgs
}`,...($=(D=g.parameters)==null?void 0:D.docs)==null?void 0:$.source}}};var x,F,P;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: PropertyChainArgs
}`,...(P=(F=m.parameters)==null?void 0:F.docs)==null?void 0:P.source}}};var W,V,q;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: InstancesArgs
}`,...(q=(V=c.parameters)==null?void 0:V.docs)==null?void 0:q.source}}};var j,Q,k;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: AxiomsArgs
}`,...(k=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:k.source}}};var z,G,M;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: QualifiedCardinalityArgs
}`,...(M=(G=y.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var U,H,J;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: NavigateToEBIPageArgs
}`,...(J=(H=d.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};const ir=["SubEntityOf","AllValuesFrom","DifferentFrom","EquivalentTo","SingleValue","InverseOf","PropertyChain","Instances","Axioms","QualifiedCardinality","NavigateToEBIPage"];export{i as AllValuesFrom,l as Axioms,s as DifferentFrom,n as EquivalentTo,c as Instances,g as InverseOf,d as NavigateToEBIPage,m as PropertyChain,y as QualifiedCardinality,p as SingleValue,a as SubEntityOf,ir as __namedExportsOrder,ar as default};
