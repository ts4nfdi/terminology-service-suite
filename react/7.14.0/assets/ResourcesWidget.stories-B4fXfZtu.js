"use client";import{aT as re,m as ie,u as te,aU as se,p as oe,aV as ae,aW as le,aX as de,aY as ue,aZ as ce,l as me,a_ as ge}from"./storyArgs-BZp3CR7o.js";import{r as _,j as e,a as pe}from"./iframe-Bz0Dc4r3.js";import{u as fe}from"./useQuery-p9XVtpiN.js";import{E as ye}from"./screen_reader_only-DJSPO8Go.js";import{E}from"./link-DRldrCF3.js";import{E as F}from"./button_icon-KKSxTU-9.js";import{E as be,a as he}from"./description_list-BdF3I831.js";import{E as C}from"./spacer-DPnuXBbW.js";import{E as we}from"./text-CiuP1zTw.js";import{E as ve}from"./selectable-DeRKThXN.js";import{E as R}from"./in_memory_table-DRho-IAo.js";import{b as ke,Z as Oe,E as Te}from"./globals-1uEo64sR.js";import{E as j}from"./button-D2nRPLeP.js";import"./preload-helper-Dp1pzeXC.js";import"./loading_spinner-BOoz5o9x.js";import"./href_validator-CatuHZBT.js";import"./icon-Di8-87Zl.js";import"./link.styles-DrJJ_hjI.js";import"./_button_display-CN0mce3K.js";import"./useCombinedRefs-82naVo1F.js";import"./_button-CP__jjJM.js";import"./title-DA_6YU_W.js";import"./panel-KkvWPOnd.js";import"./shadow-D87toGVH.js";import"./delay_render-Cw4VSCd7.js";import"./field_search-CsWjerAP.js";import"./form_control_layout-b19hMThx.js";import"./basic_table-n2ACej6j.js";import"./tool_tip-Dasp5aV3.js";import"./reposition_on_scroll-DQ9-splQ.js";import"./portal-ClRfY4oD.js";import"./popover-DuzhYggp.js";import"./focus_trap-B0VBIoRJ.js";import"./button_empty-DFb811oM.js";import"./flex_item-BQHop0lJ.js";import"./flex_group-DM2KWzM8.js";import"./icon_tip-CbntnMvC.js";import"./inner_text-CM5CLPi9.js";import"./auto_sizer-D1zAsn6N.js";import"./index.esm-C9WV3H31.js";import"./badge-BzjYl8Qp.js";import"./color_utils-DgA900Yk.js";import"./emotion-css.esm-DTThxTXS.js";import"./text_truncate-CX2iFq4b.js";function X(r){const{resources:l,isLoading:d,isError:g,onNavigate:s,useLegacy:x,actions:I,className:q,...u}=r,[t,P]=_.useState({}),[p,L]=_.useState(""),c=q||"ts4nfdi-resources-style",N=[{name:"Logo",field:"config.logo",render:n=>n?e.jsx("img",{width:"100%",style:{objectFit:"contain"},src:n.startsWith("/images")?re+n:n,alt:"-logo-"}):e.jsx(e.Fragment,{}),width:"7%",sortable:!1},{name:"Resource Name",field:"config.title",width:"15%",sortable:!0},{name:"Short Name",field:"ontologyId",render:n=>e.jsx(E,{href:"#",onClick:i=>{i.preventDefault(),typeof s=="function"&&s(n||"")},children:n}),width:"10%",sortable:!0},{name:"Description",field:"config.description",css:pe`
        display: block;
        max-height: 200px;
        overflow: auto;
      `},{name:"Version",field:"config.version",width:"7%"},{name:"Loaded on",field:"loaded",width:"8%",dataType:"date",sortable:!0},{name:"Terms",field:"numberOfTerms",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7%",sortable:!0},{name:"Properties",field:"numberOfProperties",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7%",sortable:!0},{name:"Individuals",field:"numberOfIndividuals",render:n=>Number.isFinite(n)?e.jsx(e.Fragment,{children:n.toLocaleString()}):e.jsx(e.Fragment,{}),width:"7%",sortable:!0},{width:"2%",actions:[...I||[],{render:n=>e.jsx(F,{href:n.config.fileLocation,iconType:"download","aria-label":"Download",isDisabled:!n.config.allowDownload||!n.config.fileLocation||n.config.fileLocation.startsWith("file://")})}]}],ee=n=>{var m,y;const i={...t};if(i[n.ontologyId])delete i[n.ontologyId];else{let o=null,b="",h="";if(n.config.homepage&&(o=n.config.homepage),(y=(m=n==null?void 0:n.config)==null?void 0:m.annotations)!=null&&y.license){const a=n.config.annotations.license;x?a[0]!==""&&(b=`https://${a[0]}`,h=a[0]):(b=a.url?a.url:"",h=a.label?a.label:"")}const A=[];o&&A.push({title:"Homepage",description:e.jsx(E,{href:`${o||"-"}`,children:`${o||"-"}`})}),h!==""&&A.push({title:"License",description:e.jsx(E,{href:`${b!==""?b:null}`,children:`${h}`})}),i[n.ontologyId]=e.jsx(he,{listItems:A})}P(i)},W=[...N,{align:"right",width:"40px",isExpander:!0,name:e.jsx(ye,{children:e.jsx("span",{children:"Expand row"})}),mobileOptions:{header:!1},render:n=>{const i={...t};return e.jsx(F,{onClick:()=>{ee(n)},iconType:i[n.ontologyId]?"arrowDown":"arrowRight","aria-label":i[n.ontologyId]?"Collapse":"Expand"})}}],S={box:{incremental:!0,placeholder:"Search by ontology or resource name"},onChange:({queryText:n})=>{L(n)}},f=l.filter(n=>{var i;if(p==="")return!0;{const m=p.trim().toLowerCase(),y=(n.ontologyId||"").toLowerCase();return(((i=n.config)==null?void 0:i.title)||"").toLowerCase().includes(m)||y.includes(m)}}),ne=!d&&!g;return e.jsxs("div",{className:c,"data-testid":"resources",children:[ne&&e.jsxs(e.Fragment,{children:[e.jsx(be,{title:"Licenses",iconType:"info",color:"warning",children:e.jsx("p",{children:"The use and distribution of the terminologies beyond this service is only permitted in compliance with the license conditions of the respective terminology, also in compliance with the license conditions in the respective countries."})}),e.jsx(C,{size:"m"}),e.jsxs(we,{size:"xs",children:["Showing ",e.jsx("strong",{children:f.length})," ",e.jsx("strong",{children:"Ontologies"})]}),e.jsx(C,{size:"s"}),e.jsx(ve,{margin:"none",style:{height:2}}),e.jsx(R,{columns:W,items:f,pagination:!0,sorting:!0,search:S,itemIdToExpandedRowMap:t,itemId:"ontologyId",...u})]}),d&&e.jsx(R,{columns:W,items:f,pagination:!0,sorting:!0,search:S,loading:!0,...u}),g&&e.jsx(R,{columns:N,items:f,pagination:!0,sorting:!0,search:S,...u})]})}X.__docgenInfo={description:"",methods:[],displayName:"ResourcesPresentation",props:{useLegacy:{required:!1,tsType:{name:"boolean"},description:"Toggle between OLS3 (legacy) and OLS4 API versions."},className:{required:!1,tsType:{name:"string"},description:"CSS class for styling"},resources:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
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
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"Action<OlsResource>"}],raw:"Array<Action<OlsResource>>"},description:"Pass actions to each item in the table."},onNavigate:{required:!1,tsType:{name:"union",raw:"((ontologyId: string) => void) | string",elements:[{name:"unknown"},{name:"string"}]},description:"This function is called every time an ontology link is clicked."}}};const xe=!0;function Ie(r){return{ontologyId:r.getOntologyId(),loaded:r.getLoaded(),numberOfTerms:r.getNumClasses(),numberOfProperties:r.getNumProperties(),numberOfIndividuals:r.getNumIndividuals(),config:{logo:r.getLogoURL(),title:r.getName().trim(),description:r.getDescription(),preferredPrefix:r.getPreferredPrefix(),allowDownload:r.getAllowDownload(),fileLocation:r.getIri(),version:r.getVersion(),iri:r.getIri(),homepage:r.getHomepage(),annotations:{license:r.getLicense()}}}}function J(r){const{api:l,onNavigate:d,parameter:g,useLegacy:s=xe,actions:x,className:I,...q}=r,u=new ie(l),{data:t,isError:P,isLoading:p}=fe(["ontologiesData",l,g,s],async()=>u.getOntologiesData(r.parameter,s)),L=s?(t==null?void 0:t.properties.map(c=>({...c.properties})))||[]:(t==null?void 0:t.properties.map(c=>Ie(c)))||[];return e.jsx(X,{...q,resources:L,isLoading:p,isError:P,onNavigate:d,useLegacy:s,actions:x,className:I})}J.__docgenInfo={description:"",methods:[],displayName:"ResourcesWidget",props:{api:{required:!0,tsType:{name:"string"},description:"The API instance for the API call."},parameter:{required:!1,tsType:{name:"string"},description:""},useLegacy:{required:!1,tsType:{name:"boolean"},description:"Toggle between OLS3 (legacy) and OLS4 API versions."},className:{required:!1,tsType:{name:"string"},description:"CSS class for styling"},initialEntriesPerPage:{required:!1,tsType:{name:"number"},description:"Initial number of entries displayed per page."},pageSizeOptions:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:"Possible values for number of entries displayed per page."},initialSortField:{required:!1,tsType:{name:"string"},description:"Column the table is sorted by initially."},initialSortDir:{required:!1,tsType:{name:"union",raw:'"asc" | "desc"',elements:[{name:"literal",value:'"asc"'},{name:"literal",value:'"desc"'}]},description:"Initial sorting direction."},actions:{required:!1,tsType:{name:"Array",elements:[{name:"Action",elements:[{name:"intersection",raw:`ForcedOntologyIdObj & {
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
}`,signature:{properties:[{key:"logo",value:{name:"string",required:!1}},{key:"title",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"preferredPrefix",value:{name:"string",required:!0}},{key:"allowDownload",value:{name:"boolean",required:!0}},{key:"fileLocation",value:{name:"string",required:!0}},{key:"version",value:{name:"string",required:!1}},{key:{name:"string"},value:{name:"unknown",required:!0}}]},required:!0}},{key:{name:"string"},value:{name:"unknown",required:!0}}]}}]}],raw:"Action<OlsResource>"}],raw:"Array<Action<OlsResource>>"},description:"Pass actions to each item in the table."},onNavigate:{required:!1,tsType:{name:"union",raw:"((ontologyId: string) => void) | string",elements:[{name:"unknown"},{name:"string"}]},description:"This function is called every time an ontology link is clicked."}}};const{expect:qe,waitFor:Pe,within:Le}=__STORYBOOK_MODULE_TEST__,Se={...me,...ce,...ue,...de,...le,...ae,...oe,...se,...te},Ae={api:"",useLegacy:!0,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",actions:[],onNavigate:"Console message",parameter:""},D={api:Oe,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",onNavigate:"Console message"},Ee=[{render:r=>e.jsx(F,{href:"",iconType:"search","aria-label":"Search"})},{render:r=>e.jsx(j,{href:"",size:"s",children:"Show terms"})},{render:r=>e.jsx(j,{href:"",size:"s",children:"Show properties"})},{render:r=>e.jsx(j,{href:"",size:"s",children:"Show individuals"})}],Re={...D,actions:Ee},je={api:Te,initialEntriesPerPage:100,pageSizeOptions:[10,25,50,100],initialSortField:"config.preferredPrefix",initialSortDir:"asc",targetLink:"https://semanticlookup.zbmed.de/dev/",parameter:"",useLegacy:!1},Fe={...D,api:ke,useLegacy:!1,parameter:"collectionId=ff5491d1-d0a9-481e-ac90-0fad065fa097"},T=async({canvasElement:r})=>{const l=Le(r);await Pe(async()=>{const d=l.getByTestId("resources");await qe(d).toBeInTheDocument()},{timeout:3e3})},qn={title:"Ontology Metadata/ResourcesWidget",component:J,parameters:{layout:"centered",docs:{description:{component:ge}}},argTypes:Se,args:Ae},w={name:"Default",args:D,play:T},v={name:"With Actions",args:Re,play:T},k={name:"With Logos",args:je,play:T},O={name:"FAIRagro Collection",args:Fe,play:T};var z,B,M;w.parameters={...w.parameters,docs:{...(z=w.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: "Default",
  args: ResourcesWidget1Args,
  play: commonResourcesWidgetPlay
}`,...(M=(B=w.parameters)==null?void 0:B.docs)==null?void 0:M.source}}};var U,V,Y;v.parameters={...v.parameters,docs:{...(U=v.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: "With Actions",
  args: WithActionsArgs,
  play: commonResourcesWidgetPlay
}`,...(Y=(V=v.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var $,H,Q;k.parameters={...k.parameters,docs:{...($=k.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: "With Logos",
  args: ResourcesWidgetLogosArgs,
  play: commonResourcesWidgetPlay
}`,...(Q=(H=k.parameters)==null?void 0:H.docs)==null?void 0:Q.source}}};var Z,G,K;O.parameters={...O.parameters,docs:{...(Z=O.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: "FAIRagro Collection",
  args: FAIRagroCollectionArgs,
  play: commonResourcesWidgetPlay
}`,...(K=(G=O.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};const Pn=["ResourcesWidget1","WithActions","ResourcesWidgetLogos","FAIRagroCollection"];export{O as FAIRagroCollection,w as ResourcesWidget1,k as ResourcesWidgetLogos,v as WithActions,Pn as __namedExportsOrder,qn as default};
