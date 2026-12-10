"use client";import{R as ae}from"./widgetDescriptions-wA870Ppl.js";import{r as z,j as e,d as le}from"./iframe-bvCPfq2q.js";import{u as de}from"./useQuery-BvhW9C6I.js";import{av as ue,m as me,u as ce,aw as ge,p as pe,ax as fe,ay as ye,az as be,aA as he,aB as we,l as ve}from"./storyArgs-CDpxywxW.js";import{E as ke}from"./screen_reader_only-Bm0k0I6h.js";import{E as j}from"./link-CC7ZAsoJ.js";import{E as D}from"./button_icon-jJHw3Zex.js";import{E as Oe,a as xe}from"./description_list-BqEHSYru.js";import{E as M}from"./spacer-CIGKvZ4U.js";import{E as Te}from"./text-MLMz-K7o.js";import{E as Ie}from"./selectable-JMNIvg6r.js";import{E as R}from"./in_memory_table-DCXjGXFW.js";import{a as qe,Z as Se,E as Pe}from"./globals-BasEmmWc.js";import{E as F}from"./button-CHMLRtPK.js";import"./preload-helper-Dp1pzeXC.js";import"./loading_spinner-DuUGHDkB.js";import"./href_validator-DQRrMdC9.js";import"./icon-TVREiYSO.js";import"./link.styles-Cl-afons.js";import"./_button_display-D5fi-oeH.js";import"./useCombinedRefs-BeENX91B.js";import"./_button-BeEFsMKP.js";import"./title-gIbDg5JU.js";import"./panel-Dhjdyfck.js";import"./shadow-3yjpn6kK.js";import"./delay_render-D3y6UzcK.js";import"./field_search-DbMA0GnM.js";import"./form_control_layout-xViTcJZW.js";import"./basic_table-BfhpYZ1B.js";import"./tool_tip-DZsk_G9q.js";import"./reposition_on_scroll-Bjj_ZR4r.js";import"./portal--BF1TUrV.js";import"./popover-Dh5Tad24.js";import"./focus_trap-Ddu1PODK.js";import"./button_empty-Dk7fylna.js";import"./flex_item-D9NjkSah.js";import"./flex_group-Dr6V8rDF.js";import"./icon_tip-CkiKLgsa.js";import"./inner_text-CcpJkJsF.js";import"./auto_sizer-DXhn_1zR.js";import"./index.esm-B8Uwtdzy.js";import"./badge-D8X156SD.js";import"./color_utils-DGuHUkaW.js";import"./emotion-css.esm-5ilHxhAe.js";import"./text_truncate-krmGdImb.js";function ee(r){const{resources:m,isLoading:c,isError:g,onNavigate:s,useLegacy:x,actions:T,className:I,initialEntriesPerPage:q,pageSizeOptions:t,initialSortField:p,initialSortDir:S,...d}=r,o={initialPageSize:q,pageSizeOptions:t},P=p?{sort:{field:p,direction:S??"asc"}}:!0,[A,re]=z.useState({}),[W,ie]=z.useState(""),te=I||"ts4nfdi-resources-style",C=[{name:"Logo",field:"config.logo",render:n=>n?e.jsx("img",{width:"100%",style:{objectFit:"contain"},src:n.startsWith("/images")?ue+n:n,alt:"-logo-"}):e.jsx(e.Fragment,{}),width:"80px",sortable:!1},{name:"Resource Name",field:"config.title",width:"14em",sortable:!0},{name:"Short Name",field:"ontologyId",render:n=>e.jsx(j,{href:"#",onClick:i=>{i.preventDefault(),typeof s=="function"&&s(n||"")},children:n}),width:"9em",sortable:!0},{name:"Description",field:"config.description",css:le`
        display: block;
        max-height: 200px;
        overflow: auto;
      `},{name:"Version",field:"config.version",width:"7em"},{name:"Loaded on",field:"loaded",width:"8em",dataType:"date",sortable:!0},{name:"Terms",field:"numberOfTerms",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{name:"Properties",field:"numberOfProperties",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{name:"Individuals",field:"numberOfIndividuals",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7em",sortable:!0},{width:"40px",actions:[...T||[],{render:n=>e.jsx(D,{href:n.config.fileLocation,iconType:"download","aria-label":"Download",isDisabled:!n.config.allowDownload||!n.config.fileLocation||n.config.fileLocation.startsWith("file://")})}]}],se=n=>{var u,y;const i={...A};if(i[n.ontologyId])delete i[n.ontologyId];else{let a=null,b="",h="";if(n.config.homepage&&(a=n.config.homepage),(y=(u=n==null?void 0:n.config)==null?void 0:u.annotations)!=null&&y.license){const l=n.config.annotations.license;x?l[0]!==""&&(b=`https://${l[0]}`,h=l[0]):(b=l.url?l.url:"",h=l.label?l.label:"")}const E=[];a&&E.push({title:"Homepage",description:e.jsx(j,{href:`${a||"-"}`,children:`${a||"-"}`})}),h!==""&&E.push({title:"License",description:e.jsx(j,{href:`${b!==""?b:null}`,children:`${h}`})}),i[n.ontologyId]=e.jsx(xe,{listItems:E})}re(i)},_=[...C,{align:"right",width:"40px",isExpander:!0,name:e.jsx(ke,{children:e.jsx("span",{children:"Expand row"})}),mobileOptions:{header:!1},render:n=>{const i={...A};return e.jsx(D,{onClick:()=>{se(n)},iconType:i[n.ontologyId]?"arrowDown":"arrowRight","aria-label":i[n.ontologyId]?"Collapse":"Expand"})}}],L={box:{incremental:!0,placeholder:"Search by ontology or resource name"},onChange:({queryText:n})=>{ie(n)}},f=m.filter(n=>{var i;if(W==="")return!0;{const u=W.trim().toLowerCase(),y=(n.ontologyId||"").toLowerCase();return(((i=n.config)==null?void 0:i.title)||"").toLowerCase().includes(u)||y.includes(u)}}),oe=!c&&!g;return e.jsxs("div",{className:te,"data-testid":"resources",children:[oe&&e.jsxs(e.Fragment,{children:[e.jsx(Oe,{title:"Licenses",iconType:"info",color:"warning",children:e.jsx("p",{children:"The use and distribution of the terminologies beyond this service is only permitted in compliance with the license conditions of the respective terminology, also in compliance with the license conditions in the respective countries."})}),e.jsx(M,{size:"m"}),e.jsxs(Te,{size:"xs",children:["Showing ",e.jsx("strong",{children:f.length})," ",e.jsx("strong",{children:"Ontologies"})]}),e.jsx(M,{size:"s"}),e.jsx(Ie,{margin:"none",style:{height:2}}),e.jsx(R,{columns:_,items:f,pagination:o,sorting:P,search:L,itemIdToExpandedRowMap:A,itemId:"ontologyId",...d})]}),c&&e.jsx(R,{columns:_,items:f,pagination:o,sorting:P,search:L,loading:!0,...d}),g&&e.jsx(R,{columns:C,items:f,pagination:o,sorting:P,search:L,...d})]})}ee.__docgenInfo={description:"",methods:[],displayName:"ResourcesPresentation",props:{useLegacy:{required:!1,tsType:{name:"boolean"},description:"Toggle between OLS3 (legacy) and OLS4 API versions."},className:{required:!1,tsType:{name:"string"},description:"CSS class for styling"},resources:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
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
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"Action<OlsResource>"}],raw:"Array<Action<OlsResource>>"},description:"Pass actions to each item in the table."},onNavigate:{required:!1,tsType:{name:"union",raw:"((ontologyId: string) => void) | string",elements:[{name:"unknown"},{name:"string"}]},description:"This function is called every time an ontology link is clicked."}}};const Ee={...ve,...we,...he,...be,...ye,...fe,...pe,...ge,...ce},je={api:"",useLegacy:!0,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",actions:[],onNavigate:"Console message",parameter:""},N={api:Se,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",onNavigate:"Console message"},Re=[{render:r=>e.jsx(D,{href:"",iconType:"search","aria-label":"Search"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show terms"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show properties"})},{render:r=>e.jsx(F,{href:"",size:"s",children:"Show individuals"})}],Fe={...N,actions:Re},De={api:Pe,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",parameter:"",useLegacy:!1},Ne={...N,api:qe,useLegacy:!1,parameter:"collectionId=ff5491d1-d0a9-481e-ac90-0fad065fa097"},An={title:"Ontology Metadata/ResourcesWidget",component:ne,parameters:{layout:"centered",docs:{description:{component:ae}}},argTypes:Ee,args:je},w={name:"Default",args:N},v={name:"With Actions",args:Fe},k={name:"With Logos",args:De},O={name:"FAIRagro Collection",args:Ne};var B,$,V;w.parameters={...w.parameters,docs:{...(B=w.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(X=(K=O.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};const Ln=["ResourcesWidget1","WithActions","ResourcesWidgetLogos","FAIRagroCollection"];export{O as FAIRagroCollection,w as ResourcesWidget1,k as ResourcesWidgetLogos,v as WithActions,Ln as __namedExportsOrder,An as default};
