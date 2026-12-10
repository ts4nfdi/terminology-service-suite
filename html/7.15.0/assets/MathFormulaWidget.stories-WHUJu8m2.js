import{aF as L,aG as f,aH as I,aI as w,l as x,aJ as S}from"./provider-foVDN_JL.js";import{T as A}from"./globals--TyacGVf.js";import"./index-BotAGmYV.js";import"./client-DFp2fd_t.js";import"./MathFormulaWidget-BAiobqHj.js";import"./purify.es-5AjVNlXF.js";import"./QueryClientProvider-Be7tKDAl.js";import"./useQuery-1-txVdcL.js";import"./text-LYFiCliK.js";import"./link.styles-G_ACOnLQ.js";const F=A,T="mathmoddb",_="https://portal.mardi4nfdi.de/entity/Q6674137",b='<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mo>=</mo><mn>1</mn></math>',v='<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>formula example</mtext></math>',E='<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mi>c</mi></mfrac></math>',P={...x,...w,...I,...f,...L},$={mathML:b},D={mathML:v},R={mathML:E},O={api:"",ontologyId:"",iri:""},N={api:F,ontologyId:T,iri:_,mathProperty:"https://portal.mardi4nfdi.de/entity/P989"};let W=0;function k(){return W++}const U={title:"Entity Metadata/MathFormulaWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:S}}},render:t=>{const n=k();return`
<div id="math_formula_widget_container_${n}"></div>

<script type="text/javascript">
window['ts4nfdiWidgets'].createMathFormula(
    {
      api: "${t.api}",
      ontologyId: "${t.ontologyId}",
      iri: "${t.iri}",
      mathProperty: "${t.mathProperty}",
      mathML: ${JSON.stringify(t.mathML??"")},
    },
    document.querySelector('#math_formula_widget_container_${n}')
)
<\/script>
        `},argTypes:P,args:O},a={args:N},r={args:$,parameters:{docs:{description:{story:"Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."}}}},o={args:D,parameters:{docs:{description:{story:"Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."}}}},e={args:R,parameters:{docs:{description:{story:"Renders a slightly more complex MathML formula with a fraction."}}}};var m,s,i;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: MathmoddbDefiningFormulaStoryArgs
}`,...(i=(s=a.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};var p,c,d;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: MathMLInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."
      }
    }
  }
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var h,M,l;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: MathMLTextInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."
      }
    }
  }
}`,...(l=(M=o.parameters)==null?void 0:M.docs)==null?void 0:l.source}}};var u,g,y;e.parameters={...e.parameters,docs:{...(u=e.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: MathMLFractionInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a slightly more complex MathML formula with a fraction."
      }
    }
  }
}`,...(y=(g=e.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};const V=["MathmoddbDefiningFormula","MathMLInput","MathMLTextInput","MathMLFractionInput"];export{e as MathMLFractionInput,r as MathMLInput,o as MathMLTextInput,a as MathmoddbDefiningFormula,V as __namedExportsOrder,U as default};
