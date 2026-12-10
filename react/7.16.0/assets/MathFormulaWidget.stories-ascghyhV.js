import{i as u}from"./widgetDescriptions-wA870Ppl.js";import{M as y}from"./MathFormulaWidget-B_3HX1sd.js";import{T as L}from"./globals-CO-hocpt.js";import{a1 as f,a2 as x,a3 as I,a4 as w,l as A}from"./storyArgs-hKDnbVfT.js";import"./iframe-BuM-rON_.js";import"./preload-helper-Dp1pzeXC.js";import"./useQuery-BNHu-nwm.js";import"./text-WfHV0krZ.js";import"./loading_spinner-CuuThwfZ.js";import"./link.styles-DRkjEFkB.js";const S=L,T="mathmoddb",F="https://portal.mardi4nfdi.de/entity/Q6674137",b='<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mo>=</mo><mn>1</mn></math>',E='<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>formula example</mtext></math>',D='<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mi>c</mi></mfrac></math>',R={...A,...w,...I,...x,...f},P={mathML:b},v={mathML:E},O={mathML:D},W={api:"",ontologyId:"",iri:""},_={api:S,ontologyId:T,iri:F,mathProperty:"https://portal.mardi4nfdi.de/entity/P989"},J={title:"Entity Metadata/MathFormulaWidget",component:y,parameters:{layout:"centered",docs:{description:{component:u}}},argTypes:R,args:W},t={args:_},a={args:P,parameters:{docs:{description:{story:"Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."}}}},r={args:v,parameters:{docs:{description:{story:"Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."}}}},o={args:O,parameters:{docs:{description:{story:"Renders a slightly more complex MathML formula with a fraction."}}}};var e,n,s;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: MathmoddbDefiningFormulaStoryArgs
}`,...(s=(n=t.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var m,i,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: MathMLInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a simple formula from a direct MathML string. The value of mathML should be MathML markup, not an entity IRI."
      }
    }
  }
}`,...(p=(i=a.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var h,c,d;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: MathMLTextInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Shows how plain text can be rendered when it is wrapped in valid MathML, for example inside an mtext element."
      }
    }
  }
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var M,l,g;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: MathMLFractionInputStoryArgs,
  parameters: {
    docs: {
      description: {
        story: "Renders a slightly more complex MathML formula with a fraction."
      }
    }
  }
}`,...(g=(l=o.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};const K=["MathmoddbDefiningFormula","MathMLInput","MathMLTextInput","MathMLFractionInput"];export{o as MathMLFractionInput,a as MathMLInput,r as MathMLTextInput,t as MathmoddbDefiningFormula,K as __namedExportsOrder,J as default};
