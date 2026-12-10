"use client";import{R as ae}from"./widgetDescriptions-wA870Ppl.js";import{r as z,j as e,d as le}from"./iframe-BuM-rON_.js";import{u as de}from"./useQuery-BNHu-nwm.js";import{av as ue,m as me,u as ce,aw as ge,p as pe,ax as fe,ay as ye,az as be,aA as he,aB as we,l as ve}from"./storyArgs-hKDnbVfT.js";import{E as ke}from"./screen_reader_only-BSLIVBGY.js";import{E as j}from"./link-Cc8wuwl9.js";import{E as D}from"./button_icon-D2M4Vgsp.js";import{E as Oe}from"./call_out-03t1TwLZ.js";import{E as M}from"./spacer-DG2f22s9.js";import{E as xe}from"./text-WfHV0krZ.js";import{E as Te}from"./selectable-D2ggjFEC.js";import{E as R}from"./in_memory_table-B6Lm19at.js";import{E as Ie}from"./description_list-BfFEtt9Q.js";import{a as qe,Z as Se,E as Pe}from"./globals-CO-hocpt.js";import{E as F}from"./button-BFzsFf4t.js";import"./preload-helper-Dp1pzeXC.js";import"./loading_spinner-CuuThwfZ.js";import"./href_validator-iNDLJJIP.js";import"./icon-CLZTqkEM.js";import"./link.styles-DRkjEFkB.js";import"./_button_display-ZDouRgWn.js";import"./useCombinedRefs-C3yRNnqq.js";import"./_button-BpecoTcV.js";import"./title-CpFAfK7H.js";import"./panel-DtED00CM.js";import"./shadow-B70-Khwl.js";import"./field_search-CT0NqaoQ.js";import"./form_control_layout-DJwyfeOi.js";import"./basic_table-CoT7Sade.js";import"./tool_tip-IdRhRCXd.js";import"./reposition_on_scroll-CioE5i9B.js";import"./portal-BBXdSs1f.js";import"./popover-Bl_u4qHt.js";import"./focus_trap-E86pWrWi.js";import"./button_empty-C2mBmDRm.js";import"./flex_item-CXBiYHF1.js";import"./delay_render-DVrOAVB9.js";import"./flex_group-BafCO4yv.js";import"./icon_tip-PflF8PRc.js";import"./inner_text-BUdIe06j.js";import"./auto_sizer--jc9V198.js";import"./index.esm-xmJ1cGLm.js";import"./badge-Djk6WQ0u.js";import"./color_utils-Cl8MIOf8.js";import"./emotion-css.esm-CHESj7jf.js";import"./text_truncate-BW9edCLo.js";function ee(r){const{resources:m,isLoading:c,isError:g,onNavigate:s,useLegacy:x,actions:T,className:I,initialEntriesPerPage:q,pageSizeOptions:t,initialSortField:p,initialSortDir:S,...d}=r,o={initialPageSize:q,pageSizeOptions:t},P=p?{sort:{field:p,direction:S??"asc"}}:!0,[A,re]=z.useState({}),[W,ie]=z.useState(""),te=I||"ts4nfdi-resources-style",C=[{name:"Logo",field:"config.logo",render:n=>n?e.jsx("img",{width:"100%",style:{objectFit:"contain"},src:n.startsWith("/images")?ue+n:n,alt:"-logo-"}):e.jsx(e.Fragment,{}),width:"80px",sortable:!1},{name:"Resource Name",field:"config.title",width:"14em",sortable:!0},{name:"Short Name",field:"ontologyId",render:n=>e.jsx(j,{href:"#",onClick:i=>{i.preventDefault(),typeof s=="function"&&s(n||"")},children:n}),width:"9em",sortable:!0},{name:"Description",field:"config.description",css:le`
        display: block;
        max-height: 200px;
        overflow: auto;
      `},{name:"Version",field:"config.version",width:"7em"},{name:"Loaded on",field:"loaded",width:"8em",dataType:"date",sortable:!0},{name:"Terms",field:"numberOfTerms",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{name:"Properties",field:"numberOfProperties",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{name:"Individuals",field:"numberOfIndividuals",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{width:"40px",actions:[...T||[],{render:n=>e.jsx(D,{href:n.config.fileLocation,iconType:"download","aria-label":"Download",isDisabled:!n.config.allowDownload||!n.config.fileLocation||n.config.fileLocation.startsWith("file://")})}]}],se=n=>{var u,y;const i={...A};if(i[n.ontologyId])delete i[n.ontologyId];else{let a=null,b="",h="";if(n.config.homepage&&(a=n.config.homepage),(y=(u=n==null?void 0:n.config)==null?void 0:u.annotations)!=null&&y.license){const l=n.config.annotations.license;x?l[0]!==""&&(b=`https://${l[0]}`,h=l[0]):(b=l.url?l.url:"",h=l.label?l.label:"")}const E=[];a&&E.push({title:"Homepage",description:e.jsx(j,{href:`${a||"-"}`,children:`${a||"-"}`})}),h!==""&&E.push({title:"License",description:e.jsx(j,{href:`${b!==""?b:null}`,children:`${h}`})}),i[n.ontologyId]=e.jsx(Ie,{listItems:E})}re(i)},_=[...C,{align:"right",width:"40px",isExpander:!0,name:e.jsx(ke,{children:e.jsx("span",{children:"Expand row"})}),mobileOptions:{header:!1},render:n=>{const i={...A};return e.jsx(D,{onClick:()=>{se(n)},iconType:i[n.ontologyId]?"arrowDown":"arrowRight","aria-label":i[n.ontologyId]?"Collapse":"Expand"})}}],L={box:{incremental:!0,placeholder:"Search by ontology or resource name"},onChange:({queryText:n})=>{ie(n)}},f=m.filter(n=>{var i;if(W==="")return!0;{const u=W.trim().toLowerCase(),y=(n.ontologyId||"").toLowerCase();return(((i=n.config)==null?void 0:i.title)||"").toLowerCase().includes(u)||y.includes(u)}}),oe=!c&&!g;return e.jsxs("div",{className:te,"data-testid":"resources",children:[oe&&e.jsxs(e.Fragment,{children:[e.jsx(Oe,{title:"Licenses",iconType:"info",color:"warning",children:e.jsx("p",{children:"The use and distribution of the terminologies beyond this service is only permitted in compliance with the license conditions of the respective terminology, also in compliance with the license conditions in the respective countries."})}),e.jsx(M,{size:"m"}),e.jsxs(xe,{size:"xs",children:["Showing ",e.jsx("strong",{children:f.length})," ",e.jsx("strong",{children:"Ontologies"})]}),e.jsx(M,{size:"s"}),e.jsx(Te,{margin:"none",style:{height:2}}),e.jsx(R,{columns:_,items:f,pagination:o,sorting:P,search:L,itemIdToExpandedRowMap:A,itemId:"ontologyId",...d})]}),c&&e.jsx(R,{columns:_,items:f,pagination:o,sorting:P,search:L,loading:!0,...d}),g&&e.jsx(R,{columns:C,items:f,pagination:o,sorting:P,search:L,...d})]})}ee.__docgenInfo={description:"",methods:[],displayName:"ResourcesPresentation",props:{useLegacy:{required:!1,tsType:{name:"boolean"},description:"Toggle between OLS3 (legacy) and OLS4 API versions."},className:{required:!1,tsType:{name:"string"},description:"CSS class for styling"},resources:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,elements:[{name:"signature",type:"object",raw:`{
  /**
   * Select a specific ontology by id
   */
  ontologyId: string;
}`,signature:{properties:[{key:"ontologyId",value:{name:"string",required:!0},description:"Select a specific ontology by id"}]}},{name:"signature",type:"object",raw:`{
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"loaded",value:{name:"string",required:!0}},{key:"numberOfTerms",value:{name:"number",required:!0}},{key:"numberOfProperties",value:{name:"number",required:!0}},{key:"numberOfIndividuals",value:{name:"number",required:!0}},{key:"config",value:{name:"signature",type:"object",raw:`{
  logo?: string;
  title: string;
  description: string;
  preferredPrefix: string;
  allowDownload: boolean;
  fileLocation: string;
  version?: string;
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"OlsResource[]"},description:"The already resolved resources shown in the table."},isLoading:{required:!1,tsType:{name:"boolean"},description:"Shows the table in its loading state."},isError:{required:!1,tsType:{name:"boolean"},description:`True when a lookup performed by the caller failed. The license notice and
the resource count are then hidden.`},initialEntriesPerPage:{required:!1,tsType:{name:"number"},description:"Initial number of entries displayed per page."},pageSizeOptions:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:"Possible values for number of entries displayed per page."},initialSortField:{required:!1,tsType:{name:"string"},description:"Column the table is sorted by initially."},initialSortDir:{required:!1,tsType:{name:"union",raw:'"asc" | "desc"',elements:[{name:"literal",value:'"asc"'},{name:"literal",value:'"desc"'}]},description:"Initial sorting direction."},actions:{required:!1,tsType:{name:"Array",elements:[{name:"Action",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,elements:[{name:"signature",type:"object",raw:`{
  /**
   * Select a specific ontology by id
   */
  ontologyId: string;
}`,signature:{properties:[{key:"ontologyId",value:{name:"string",required:!0},description:"Select a specific ontology by id"}]}},{name:"signature",type:"object",raw:`{
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"loaded",value:{name:"string",required:!0}},{key:"numberOfTerms",value:{name:"number",required:!0}},{key:"numberOfProperties",value:{name:"number",required:!0}},{key:"numberOfIndividuals",value:{name:"number",required:!0}},{key:"config",value:{name:"signature",type:"object",raw:`{
  logo?: string;
  title: string;
  description: string;
  preferredPrefix: string;
  allowDownload: boolean;
  fileLocation: string;
  version?: string;
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"Action<OlsResource>"}],raw:"Array<Action<OlsResource>>"},description:"Pass actions to each item in the table."},onNavigate:{required:!1,tsType:{name:"union",raw:"((ontologyId: string) => void) | string",elements:[{name:"unknown"},{name:"string"}]},description:"This function is called every time an ontology link is clicked."}}};const Ae=!0;function Le(r){return{ontologyId:r.getOntologyId(),loaded:r.getLoaded(),numberOfTerms:r.getNumClasses(),numberOfProperties:r.getNumProperties(),numberOfIndividuals:r.getNumIndividuals(),config:{logo:r.getLogoURL(),title:r.getName().trim(),description:r.getDescription(),preferredPrefix:r.getPreferredPrefix(),allowDownload:r.getAllowDownload(),fileLocation:r.getIri(),version:r.getVersion(),iri:r.getIri(),homepage:r.getHomepage(),annotations:{license:r.getLicense()}}}}function ne(r){const{api:m,onNavigate:c,parameter:g,useLegacy:s=Ae,actions:x,className:T,...I}=r,q=new me(m),{data:t,isError:p,isLoading:S}=de(["ontologiesData",m,g,s],async()=>q.getOntologiesData(r.parameter,s)),d=s?(t==null?void 0:t.properties.map(o=>({...o.properties})))||[]:(t==null?void 0:t.properties.map(o=>Le(o)))||[];return e.jsx(ee,{...I,resources:d,isLoading:S,isError:p,onNavigate:c,useLegacy:s,actions:x,className:T})}ne.__docgenInfo={description:"",methods:[],displayName:"ResourcesWidget",props:{api:{required:!0,tsType:{name:"string"},description:"The API instance for the API call."},parameter:{required:!1,tsType:{name:"string"},description:""},useLegacy:{required:!1,tsType:{name:"boolean"},description:"Toggle between OLS3 (legacy) and OLS4 API versions."},className:{required:!1,tsType:{name:"string"},description:"CSS class for styling"},initialEntriesPerPage:{required:!1,tsType:{name:"number"},description:"Initial number of entries displayed per page."},pageSizeOptions:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:"Possible values for number of entries displayed per page."},initialSortField:{required:!1,tsType:{name:"string"},description:"Column the table is sorted by initially."},initialSortDir:{required:!1,tsType:{name:"union",raw:'"asc" | "desc"',elements:[{name:"literal",value:'"asc"'},{name:"literal",value:'"desc"'}]},description:"Initial sorting direction."},actions:{required:!1,tsType:{name:"Array",elements:[{name:"Action",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,elements:[{name:"signature",type:"object",raw:`{
  /**
   * Select a specific ontology by id
   */
  ontologyId: string;
}`,signature:{properties:[{key:"ontologyId",value:{name:"string",required:!0},description:"Select a specific ontology by id"}]}},{name:"signature",type:"object",raw:`{
  loaded: string;
  numberOfTerms: number;
  numberOfProperties: number;
  numberOfIndividuals: number;
  config: {
    logo?: string;
    title: string;
    description: string;
    preferredPrefix: string;
    allowDownload: boolean;
    fileLocation: string;
    version?: string;
    [otherFields: string]: unknown;
  };
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"loaded",value:{name:"string",required:!0}},{key:"numberOfTerms",value:{name:"number",required:!0}},{key:"numberOfProperties",value:{name:"number",required:!0}},{key:"numberOfIndividuals",value:{name:"number",required:!0}},{key:"config",value:{name:"signature",type:"object",raw:`{
  logo?: string;
  title: string;
  description: string;
  preferredPrefix: string;
  allowDownload: boolean;
  fileLocation: string;
  version?: string;
  [otherFields: string]: unknown;
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"Action<OlsResource>"}],raw:"Array<Action<OlsResource>>"},description:"Pass actions to each item in the table."},onNavigate:{required:!1,tsType:{name:"union",raw:"((ontologyId: string) => void) | string",elements:[{name:"unknown"},{name:"string"}]},description:"This function is called every time an ontology link is clicked."}}};const Ee={...ve,...we,...he,...be,...ye,...fe,...pe,...ge,...ce},je={api:"",useLegacy:!0,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",actions:[],onNavigate:"Console message",parameter:""},N={api:Se,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",onNavigate:"Console message"},Re=[{render:r=>e.jsx(D,{href:"",iconType:"search","aria-label":"Search"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show terms"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show properties"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show individuals"})}],Fe={...N,actions:Re},De={api:Pe,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",parameter:"",useLegacy:!1},Ne={...N,api:qe,useLegacy:!1,parameter:"collectionId=ff5491d1-d0a9-481e-ac90-0fad065fa097"},Ln={title:"Ontology Metadata/ResourcesWidget",component:ne,parameters:{layout:"centered",docs:{description:{component:ae}}},argTypes:Ee,args:je},w={name:"Default",args:N},v={name:"With Actions",args:Fe},k={name:"With Logos",args:De},O={name:"FAIRagro Collection",args:Ne};var B,$,V;w.parameters={...w.parameters,docs:{...(B=w.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Default",
  args: ResourcesWidget1Args
}`,...(V=($=w.parameters)==null?void 0:$.docs)==null?void 0:V.source}}};var H,Q,U;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: "With Actions",
  args: WithActionsArgs
}`,...(U=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var Y,G,Z;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: "With Logos",
  args: ResourcesWidgetLogosArgs
}`,...(Z=(G=k.parameters)==null?void 0:G.docs)==null?void 0:Z.source}}};var J,K,X;O.parameters={...O.parameters,docs:{...(J=O.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: "FAIRagro Collection",
  args: FAIRagroCollectionArgs
}`,...(X=(K=O.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};const En=["ResourcesWidget1","WithActions","ResourcesWidgetLogos","FAIRagroCollection"];export{O as FAIRagroCollection,w as ResourcesWidget1,k as ResourcesWidgetLogos,v as WithActions,En as __namedExportsOrder,Ln as default};
