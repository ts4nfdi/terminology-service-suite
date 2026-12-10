import{aG as L,aH as f,aI as I,aJ as w,l as x,aK as S}from"./provider-CGUhcwmm.js";import{T as A}from"./globals-BRPlzodq.js";import"./index-BNJ3uvSa.js";import"./client-DFp2fd_t.js";import"./MathFormulaWidget-FHHYjoYo.js";import"./purify.es-5AjVNlXF.js";import"./QueryClientProvider-DxErYAg7.js";import"./useQuery-DVvMkHLJ.js";import"./text-YKeVM7Z7.js";import"./link.styles-CDAQ6ono.js";const T=A,F="mathmoddb",_="https://portal.mardi4nfdi.de/entity/Q6674137",b='<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mo>=</mo><mn>1</mn></math>',v='<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>formula example</mtext></math>',E='<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mi>c</mi></mfrac></math>',P={...x,...w,...I,...f,...L},$={mathML:b},D={mathML:v},R={mathML:E},O={api:"",ontologyId:"",iri:""},N={api:T,ontologyId:F,iri:_,mathProperty:"https://portal.mardi4nfdi.de/entity/P989"};let W=0;function k(){return W++}const U={title:"Entity Metadata/MathFormulaWidget",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:S}}},render:t=>{const n=k();return`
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
