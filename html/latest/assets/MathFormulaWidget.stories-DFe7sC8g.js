import{aF as I,aG as f,aH as x,aI as F,l as T,aJ as S}from"./provider-foVDN_JL.js";import{T as _}from"./globals-p90pkwp0.js";import"./index-BotAGmYV.js";import"./client-DFp2fd_t.js";import"./MathFormulaWidget-BAiobqHj.js";import"./purify.es-5AjVNlXF.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";const{expect:A,waitFor:P,within:b}=__STORYBOOK_MODULE_TEST__,E=_,O="mathmoddb",W="https://portal.mardi4nfdi.de/entity/Q6674137",v='<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mo>=</mo><mn>1</mn></math>',D='<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>formula example</mtext></math>',R='<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mi>c</mi></mfrac></math>',$={...T,...F,...x,...f,...I},B={mathML:v},N={mathML:D},k={mathML:R},J={api:"",ontologyId:"",iri:""},j={api:E,ontologyId:O,iri:W,mathProperty:"https://portal.mardi4nfdi.de/entity/P989"},m=async({canvasElement:t})=>{const a=b(t);await P(async()=>{const w=a.getByTestId("math-formula");await A(w).toBeInTheDocument()},{timeout:3e3})};let q=0;function G(){return q++}const tt={title:"Entity Metadata/MathFormulaWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:S}}},render:t=>{const a=G();return`
<div id="math_formula_widget_container_${a}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createMathFormula(
    {
      api: "${t.api}",
      ontologyId: "${t.ontologyId}",
      iri: "${t.iri}",
      mathProperty: "${t.mathProperty}",
      mathML: ${JSON.stringify(t.mathML??"")},
    },
    document.querySelector('#math_formula_widget_container_${a}')
)
<\/script>
        `},argTypes:$,args:J},r={args:j,play:m},o={args:B,parameters:{docs:{description:{story:"Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."}}},play:m},e={args:N,parameters:{docs:{description:{story:"Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."}}},play:m},n={args:k,parameters:{docs:{description:{story:"Renders a slightly more complex MathML formula with a fraction."}}},play:m};var s,i,p;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: MathmoddbDefiningFormulaStoryArgs,
  play: commonMathFormulaWidgetPlay
}`,...(p=(i=r.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var c,d,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: MathMLInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."
      }
    }
  },
  play: commonMathFormulaWidgetPlay
}`,...(h=(d=o.parameters)==null?void 0:d.docs)==null?void 0:h.source}}};var l,M,u;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: MathMLTextInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."
      }
    }
  },
  play: commonMathFormulaWidgetPlay
}`,...(u=(M=e.parameters)==null?void 0:M.docs)==null?void 0:u.source}}};var y,g,L;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: MathMLFractionInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a slightly more complex MathML formula with a fraction."
      }
    }
  },
  play: commonMathFormulaWidgetPlay
}`,...(L=(g=n.parameters)==null?void 0:g.docs)==null?void 0:L.source}}};const at=["MathmoddbDefiningFormula","MathMLInput","MathMLTextInput","MathMLFractionInput"];export{n as MathMLFractionInput,o as MathMLInput,e as MathMLTextInput,r as MathmoddbDefiningFormula,at as __namedExportsOrder,tt as default};
