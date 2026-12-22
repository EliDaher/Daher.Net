import{o as je,r as s,j as e,ac as te,G as pe,ae as we,a4 as ve,J as ie,u as ke,a as Se,D as Te,B as De}from"./index-CfUbvNca.js";import{l as he}from"./index-DyBRN9Uz.js";import{b as Ce,c as Re}from"./balance-C2-b5QVa.js";import{P as Oe}from"./plus-Dir9doik.js";import{T as ze}from"./trash-2-DoMuQ1de.js";import{P as xe}from"./printer-C9sB5nmq.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=je("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);function $e({loading:t,internetMatchingRows:a,internetOriginalRows:v,finalTable:U,setFinalTable:V,searchText:F,work:K,setWork:E,internetTotal:T,setInternetTotal:C}){const[R,g]=s.useState([]),[O,_]=s.useState([]),[M,B]=s.useState(null),N=Date.now(),S=new Date(N),[k,Q]=s.useState(["1/26","2/26","3/26","4/26","5/26","6/26","7/26","8/26","9/26","10/26","11/26","12/26","1/27","2/27","3/27","4/27","5/27","6/27","7/27","8/27","9/27","10/27","11/27","12/27","1/28","2/28","3/28","4/28","5/28","6/28","7/28"]);s.useEffect(()=>{a.length>0?(g(a),_(v),E(!1)):(g([]),_([]),E(!1))},[a]);const L=(h,y,z)=>{te.post("https://server-uvnz.onrender.com/update",{row:h,col:y,value:z}).then(q=>{}).catch(q=>{console.error("Error updating data:",q)})};return t?e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{})}):M?e.jsx("div",{className:"m-6 w-full text-red-500",children:M}):e.jsxs("div",{className:"shadow-md shadow-foreground/30 p-4 m-3 border rounded-xl bg-background",dir:"rtl",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h2",{className:"text-center font-bold text-gray-900 text-xl my-4",children:"فواتير الإنترنت"}),e.jsx("div",{children:e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-primary-400",children:["انترنت ",T]})})]}),e.jsx("div",{className:"w-full overflow-auto max-h-96 rounded-lg border border-gray-300",children:R.length>0?e.jsxs("table",{className:"w-full text-sm border-collapse",children:[e.jsx("thead",{className:"bg-gray-800 text-white text-center",children:e.jsxs("tr",{className:"max-h-2 leading-none border-xl border-primary-800",children:[e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"#"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[0px]",children:"رقم الهاتف"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[120px]",children:"اسم المشترك"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2 bg-gray-800 sticky right-[240px]",children:"الشركة"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"السرعة"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"تاريخ التسديد"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[288px]",children:"الفاتورة الشهرية"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[400px]",children:"ملاحظات"}),k.map((h,y)=>e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"border border-gray-600 px-4 py-2",children:h}),e.jsx("th",{className:"border border-gray-600 px-4 py-2",children:h}),e.jsx("th",{className:"border border-gray-600 px-4 py-2"})]}))]})}),e.jsx("tbody",{children:R.map((h,y)=>{const z=Object.values(h);return e.jsx("tr",{className:`even:bg-gray-100 transition-all\r
                                        duration-200 [&>*:nth-child(3n+11)>*>*]:w-7 \r
                                        [&>*:nth-child(8)]:bg-yellow-300 \r
                                        [&>*:nth-child(7)]:bg-green-400 \r
                                        hover:bg-primary-100 [&>*:nth-child(8)>*>*]:w-52 \r
                                        [&>*:nth-child(6)>*>*]:w-12 [&>*:nth-child(5)>*>*]:w-12 \r
                                        [&>*:nth-child(4)>*>*]:w-12 [&>*:nth-child(1)>*>*]:w-12\r
                                        [&>*:nth-child(-n+4)]:sticky\r
                                        [&>*:nth-child(7)]:sticky\r
                                        [&>*:nth-child(8)]:sticky\r
                                        [&>*:nth-child(2)]:right-[0px]\r
                                        [&>*:nth-child(3)]:right-[120px]\r
                                        [&>*:nth-child(4)]:right-[248px]\r
                                        [&>*:nth-child(7)]:right-[297px]\r
                                        [&>*:nth-child(8)]:right-[410px]\r
                                        [&>*:nth-child(-n+4)]:bg-background\r
                                        `,"data-key":y,children:Array.from({length:100},(H,i)=>e.jsx("td",{className:"border border-gray-300",children:e.jsxs("div",{className:"flex",children:[e.jsx("input",{type:"text",value:z[i]||"",onChange:P=>{const l=[...R];l[y]={...l[y],[Object.keys(h)[i]||`field_${i}`]:P.target.value},g(l)},className:"p-1 w-32 bg-transparent outline-none text-center"}),e.jsx("button",{onClick:P=>{var W,Y;const l=S.toLocaleDateString("en-US"),d=[...R];if(d[y][i]==l){const c=Object.keys(h)[i]||`field_${i}`,G=Object.keys(h)[i-1]||`field_${i-1}`;d[y]={...d[y],[G]:"",[c]:""},g(d),isNaN(z[i-1])||C(Number(T)-Number(z[i-1]));const w=(W=P.target.closest("tr"))==null?void 0:W.getAttribute("data-key");if(w!=null){const D=O[w];var f=i,m="";L(D,f,m),f=i-1,m="",L(D,f,m)}const x={customerName:h[2],customerNumber:h[1],customerDetails:h[3],invoiceNumber:k[i/3-3],invoiceValue:h[6]};V(D=>D.filter(p=>!(p.customerName===x.customerName&&p.customerNumber===x.customerNumber&&p.customerDetails===x.customerDetails&&p.invoiceNumber===x.invoiceNumber&&p.invoiceValue===x.invoiceValue)))}else{const c=Object.keys(h)[i]||`field_${i}`,G=Object.keys(h)[i-1]||`field_${i-1}`,w=h[6];d[y]={...d[y],[G]:w,[c]:l},g(d),isNaN(z[i-1])||C(Number(T)+Number(w));const x=(Y=P.target.closest("tr"))==null?void 0:Y.getAttribute("data-key");if(x!=null){const p=O[x];var f=i,m=l;L(p,f,m),f=i-1,m=w,L(p,f,m)}const D={category:"internetTotal",customerName:h[2],customerNumber:h[1],customerDetails:h[3],invoiceNumber:k[i/3-3],invoiceValue:h[6]};V([...U,D])}},className:`hover:bg-accent-600 w-4 ${Number(i+1)%3===1&&i>7?"bg-accent-400":"hidden"} ${h[i-1]?"bg-red-400 hover:bg-red-600":""}`,children:"+"})]})},i))},y)})})]}):e.jsx("p",{className:"text-center text-gray-500 py-4",children:"لم يتم العثور على أي فواتير."})})]})}function Fe(t){const a=String(t||"").toLowerCase();return a.includes("ÙƒÙ‡Ø±Ø¨")||a.includes("كهرب")?"elecTotal":a.includes("Ù…ÙŠØ§")||a.includes("ميا")?"waterTotal":a.includes("Ø§Ø±Ø¶")||a.includes("ارضي")||a.includes("أرضي")?"phoneTotal":"otherTotal"}function Ee({loading:t,elecMatchingRows:a,elecOriginalRows:v,finalTable:U,setFinalTable:V,searchText:F,work:K,setWork:E,elecTotal:T,phoneTotal:C,waterTotal:R,otherTotal:g,setElecTotal:O,setPhoneTotal:_,setWaterTotal:M,setOtherTotal:B}){const[N,S]=s.useState([]),[k,Q]=s.useState([]),[L,h]=s.useState(null),y=Date.now(),z=new Date(y),[q,H]=s.useState(["1","1","1","1","1","1","1","1","1","1","1","1","1"]),i=(l,d,f)=>{te.post("https://server-uvnz.onrender.com/updateElec",{row:l,col:d,value:f}).then(m=>{}).catch(m=>{console.error("Error updating data:",m)})};s.useEffect(()=>{a.length>0?(S(a),Q(v),E(!1)):(S([]),Q([]),E(!1))},[a]);const P=(l,d)=>{const f=Number(d);if(Number.isFinite(f)){if(l==="phoneTotal"){_(m=>Number(m)+f);return}if(l==="waterTotal"){M(m=>Number(m)+f);return}if(l==="otherTotal"){B(m=>Number(m)+f);return}O(m=>Number(m)+f)}};return t?e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{})}):L?e.jsx("div",{className:"m-6 w-full text-red-500",children:L}):e.jsxs("div",{className:"shadow-md shadow-foreground/30 p-4 m-3 border rounded-xl bg-background",dir:"rtl",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h2",{className:"text-right font-bold text-text-950 text-xl my-4 mr-2",children:"فواتير الخدمات الحكومية"}),e.jsxs("div",{className:"flex gap-5 items-right",children:[e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-gray-400",children:["أخرى ",g]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-orange-400",children:["ارضي ",C]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-yellow-400",children:["كهرباء ",T]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-blue-400",children:["مياه ",R]})]})]}),e.jsx("div",{className:"w-full overflow-auto max-h-96 rounded-lg border border-gray-300",children:N.length>0?e.jsxs("table",{className:"w-full text-sm border-collapse",children:[e.jsx("thead",{className:"bg-gray-800 text-white text-center",children:e.jsxs("tr",{className:"max-h-4 leading-none border-xl border-primary-800",children:[e.jsx("th",{className:"border border-gray-600 px-1 sticky right-[0px] z-20 top-0 bg-gray-800",children:"#"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[47px] z-20 top-0 bg-gray-800",children:"نوع الفاتورة"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[165px] z-20 top-0 bg-gray-800"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[292px] z-20 top-0 bg-gray-800",children:"الرقم"}),q.map(l=>e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"border border-gray-600 bg-primary-800"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"الدورة"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"قيمة الفاتورة"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"المبلغ المقبوض"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"تاريخ الدفع"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"ملاحظات"})]}))]})}),e.jsx("tbody",{children:N.map((l,d)=>{const f=Object.values(l),m=Fe(f[1]);return e.jsx("tr",{className:`transition-all duration-200 
                                        ${m==="phoneTotal"?"bg-orange-200/80":""}
                                        ${m==="elecTotal"?"bg-yellow-200/80":""}
                                        ${m==="waterTotal"?"bg-blue-200/80":""}
                                        ${m==="otherTotal"?"bg-gray-200/80":""}
                                        [&>*:nth-child(6n-1)>*:nth-child(1)>*]:w-1 [&>*:nth-child(1)>*>*]:w-12
                                        [&>*:nth-child(6n-1)>*>*]:w-20 [&>*:nth-child(6n-1)]:bg-primary-700 
                                        hover:bg-primary-100 [&>*:nth-child(6n)>*:nth-child(1)>*]:w-14
                                        [&>*:nth-child(-n+4)]:sticky [&>*:nth-child(-n+4)]:z-10
                                        [&>*:nth-child(-n+4)]:bg-background
                                        [&>*:nth-child(-n+4)]:font-bold

                                        [&>*:nth-child(1)]:right-0
                                        [&>*:nth-child(2)]:right-[47px]
                                        [&>*:nth-child(3)]:right-[165px]
                                        [&>*:nth-child(4)]:right-[292px]`,"data-key":d,children:Array.from({length:70},(Y,c)=>e.jsx("td",{className:"border border-gray-300",children:e.jsxs("div",{className:"flex",children:[e.jsx("input",{type:"text",value:f[c]||"",onChange:G=>{const w=[...N];if(w[d]){const x=Object.keys(l)[c]||`field_${c}`;w[d]={...w[d],[x]:G.target.value},S(w)}},className:"p-1 w-32 bg-transparent outline-none text-center"}),e.jsx("button",{onClick:G=>{var r,n;const w=z.toLocaleDateString("en-US"),x=[...N];if(x[d][c]==w){const u=Object.keys(l)[c]||`field_${c}`,b=Object.keys(l)[c-1]||`field_${c-1}`;x[d]={...x[d],[b]:"",[u]:""},S(x),P(m,-Number(f[c-1]));const A=(r=G.target.closest("tr"))==null?void 0:r.getAttribute("data-key");if(A!=null){const $=k[A];var D=c,p="";i($,D,p),D=c-1,p="",i($,D,p)}const j={customerName:l[2],customerNumber:l[3],customerDetails:l[1],invoiceNumber:l[c-3],invoiceValue:l[c-2]};V($=>$.filter(J=>!(J.customerName===j.customerName&&J.customerNumber===j.customerNumber&&J.customerDetails===j.customerDetails&&J.invoiceNumber===j.invoiceNumber&&J.invoiceValue===j.invoiceValue)))}else{const u=Object.keys(l)[c]||`field_${c}`,b=Object.keys(l)[c-1]||`field_${c-1}`,A=l[c-2];x[d]={...x[d],[b]:A,[u]:w},S(x),P(m,A);const j=(n=G.target.closest("tr"))==null?void 0:n.getAttribute("data-key");if(j!=null){const J=k[j];var D=c,p=w;i(J,D,p),D=c-1,p=A,i(J,D,p)}const $={category:m,customerName:l[2],customerNumber:l[3],customerDetails:l[1],invoiceNumber:l[c-3],invoiceValue:l[c-2]};V([...U,$])}},className:`hover:bg-accent-600 w-4 ${c%6===2&&c>4?"bg-accent-500":"hidden"} ${l[c-1]?"bg-red-400 hover:bg-red-600":""}`,children:"+"})]})},c))},d)})})]}):e.jsx("p",{className:"text-center text-gray-500 py-4",children:"لم يتم العثور على أي فواتير."})})]})}function Me({finalTable:t}){return e.jsx(e.Fragment,{children:t.length>0?e.jsx("div",{className:"mt-5 text-center",dir:"rtl",children:e.jsxs("table",{className:"w-full text-text-900 shadow shadow-primary-900",children:[e.jsx("thead",{className:"border border-primary-400",children:e.jsxs("tr",{className:"border border-primary-400",children:[e.jsx("th",{className:"w-10 px-2",children:"نوع الفاتورة"}),e.jsx("th",{className:"w-10 px-2",children:"الاسم"}),e.jsx("th",{className:"w-10 px-2",children:"الرقم"}),e.jsx("th",{className:"w-10 px-2",children:"الدورة"}),e.jsx("th",{className:"w-10 px-2",children:"المبلغ"})]})}),e.jsx("tbody",{className:"",children:t.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerDetails}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerName}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerNumber}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.invoiceNumber}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.invoiceValue})]}))})]})}):e.jsx(e.Fragment,{})})}const Pe=[{label:"حسم 500",category:"internetTotal",value:-500,details:"Discount"},{label:"بخشيش 500",category:"phoneTotal",value:500,details:"زيادة"},{label:"باقة 5",category:"phoneTotal",value:3e3,details:"باقة 5"},{label:"باقة 10",category:"phoneTotal",value:5e3,details:"باقة 10"},{label:"باقة 20",category:"phoneTotal",value:7500,details:"باقة 20"},{label:"باقة 30",category:"phoneTotal",value:1e4,details:"باقة 30"},{label:"باقة 50",category:"phoneTotal",value:14e3,details:"باقة 50"},{label:"باقة 75",category:"phoneTotal",value:17e3,details:"باقة 75"},{label:"باقة 100",category:"phoneTotal",value:23e3,details:"باقة 100"},{label:"باقة 200",category:"phoneTotal",value:42e3,details:"باقة 200"}],I=[{value:"internetTotal",label:"إنترنت",color:"border-sky-200 bg-sky-50 text-sky-800"},{value:"elecTotal",label:"كهرباء",color:"border-amber-200 bg-amber-50 text-amber-800"},{value:"waterTotal",label:"مياه",color:"border-cyan-200 bg-cyan-50 text-cyan-800"},{value:"phoneTotal",label:"أرضي",color:"border-orange-200 bg-orange-50 text-orange-800"},{value:"otherTotal",label:"أخرى",color:"border-gray-200 bg-gray-50 text-gray-800"}],ce=Pe,ae={category:"",value:"",details:""},Ve={internetTotal:0,elecTotal:0,waterTotal:0,phoneTotal:0,otherTotal:0};function X(t){return Number(t||0).toLocaleString("en-EG",{minimumFractionDigits:0})}function _e(t){return Number(t.internetTotal||0)+Number(t.elecTotal||0)+Number(t.waterTotal||0)+Number(t.phoneTotal||0)+Number(t.otherTotal||0)}function Be(t){return I.some(a=>a.value===t)}function Le(t){if(Be(t.category))return t.category;const a=String(t.customerDetails||"").toLowerCase();return a.includes("ÙƒÙ‡Ø±Ø¨")||a.includes("كهرب")?"elecTotal":a.includes("Ù…ÙŠØ§")||a.includes("ميا")?"waterTotal":a.includes("Ø§Ø±Ø¶")||a.includes("ارضي")||a.includes("أرضي")?"phoneTotal":"otherTotal"}function Ke(t){const a=Le(t);return a?{...t,category:a}:t}function qe({clearAllTables:t,finalTable:a,isOpen:v,onClose:U,onSubmit:V,categoryTotals:F}){const K=s.useRef(null),E=s.useRef(null),T=s.useRef(!1),[C,R]=s.useState(null),[g,O]=s.useState(ae),[_,M]=s.useState(""),[B,N]=s.useState([]),[S,k]=s.useState(""),[Q,L]=s.useState(""),h=JSON.parse(localStorage.getItem("DaherUser")||"{}"),y=s.useMemo(()=>B.reduce((r,n)=>({...r,[n.category]:Number(r[n.category]||0)+Number(n.invoiceValue||0)}),Ve),[B]),z=s.useMemo(()=>({internetTotal:Number(F.internetTotal||0)+y.internetTotal,elecTotal:Number(F.elecTotal||0)+y.elecTotal,waterTotal:Number(F.waterTotal||0)+y.waterTotal,phoneTotal:Number(F.phoneTotal||0)+y.phoneTotal,otherTotal:Number(F.otherTotal||0)+y.otherTotal}),[F,y]),q=_e(z),H=s.useMemo(()=>[...a,...B].map(Ke),[a,B]),i=s.useMemo(()=>{const r=new Map;return H.forEach((n,u)=>{const b=String(n.customerName||"-"),A=String(n.customerNumber||"-"),j=`${b}::${A}`,$=r.get(j);if($){$.rows.push(n);return}r.set(j,{key:`${j}::${u}`,customerName:b,customerNumber:A,rows:[n]})}),Array.from(r.values())},[H]),P=Number(g.value),l=!!g.category&&!!g.details.trim()&&Number.isFinite(P)&&P!==0,d=C!==null,f=()=>{N([]),O(ae),M(""),k(""),L("")},m=()=>{d||(T.current=!1,f(),U())},W=async r=>{var n,u;R(r),L("");try{(await Ce({amount:q,employee:h.username,details:H,categoryTotals:z})).success&&(f(),t(),V(),U())}catch(b){L(((u=(n=b==null?void 0:b.response)==null?void 0:n.data)==null?void 0:u.message)||(b==null?void 0:b.message)||"تعذر حفظ الفاتورة")}finally{R(null),T.current=!1}},Y=async r=>{r.preventDefault(),await W("save")},c=he.useReactToPrint({contentRef:E,pageStyle:`
  @page {
    size: 80mm auto;
    margin: 0;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 80mm !important;
    max-width: 80mm !important;
    overflow: hidden !important;
    font-family: Arial, sans-serif;
    color: black !important;
    background: white !important;
  }

  @media print {
    body {
      width: 80mm !important;
      max-width: 80mm !important;
      margin: 0 !important;
      padding: 0 !important;
      font-size: 13px;
    }

    .receipt-print {
      position: static !important;
      left: auto !important;
      top: auto !important;
      direction: rtl;
      width: 74mm !important;
      max-width: 74mm !important;
      margin: 0 auto !important;
      padding: 3mm 0 4mm !important;
      color: black !important;
      background: white !important;
      font-family: Arial, sans-serif;
      font-size: 13px;
      line-height: 1.45;
      overflow: visible !important;
    }

    .receipt-header {
      text-align: center;
      font-size: 14px;
      font-weight: 900;
      margin: 0 0 8px 0;
    }

    .receipt-header span {
      display: block;
      margin-bottom: 2px;
    }

    .receipt-header span + span {
      font-size: 12px;
      font-weight: 800;
    }

    .receipt-section {
      border-top: 1px dashed black;
      padding-top: 4px;
      margin-top: 5px;
    }

    .receipt-group {
      break-inside: avoid;
      border-bottom: 1px dashed black;
      padding: 4px 0;
    }

    .receipt-customer {
      display: flex;
      justify-content: space-between;
      gap: 3.5px;
      margin-bottom: 2px;
      font-size: 12px;
      font-weight: 900;
    }

    .receipt-customer span {
      min-width: 0;
      word-break: break-word;
      overflow-wrap: anywhere;
    }

    .receipt-customer-number {
      flex: 0 0 auto;
      direction: ltr;
      text-align: left;
    }

    .receipt-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(12mm, max-content) minmax(18mm, max-content);
      align-items: start;
      gap: 5px;
      padding: 3px 0;
      font-size: 13px;
      font-weight: 700;
    }

    .receipt-row span {
      min-width: 0;
      word-break: break-word;
      overflow-wrap: anywhere;
    }

    .receipt-cycle,
    .receipt-amount {
      direction: ltr;
      text-align: left;
      white-space: nowrap;
      word-break: normal;
      overflow-wrap: normal;
    }

    .receipt-amount {
      font-weight: 800;
    }

    .receipt-total-line {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 0;
      font-size: 18px;
      font-weight: 550;
    }

    .receipt-category-totals {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 0;
      break-inside: avoid;
    }

    .receipt-category-totals .receipt-total-line {
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 2px 6px;
      font-size: 14px;
      white-space: nowrap;
    }

    .receipt-category-totals .receipt-total-line + .receipt-total-line {
      border-inline-start: 1px solid black;
    }

    .receipt-category-totals .receipt-total-line span:last-child {
      direction: ltr;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    .receipt-grand-total {
      border-top: 2px solid black;
      margin-top: 8px;
      padding-top: 7px;
      font-weight: 900;
      font-size: 21px;
    }

    .no-print {
      display: none !important;
    }
  }
`,onAfterPrint:()=>{T.current}}),G=()=>{d||(T.current=!0,c())},w=()=>{const r=new Date,n={year:"numeric",month:"2-digit",day:"2-digit",weekday:"long",hour:"2-digit",minute:"2-digit",second:"2-digit"};return r.toLocaleDateString("en-GB",n)},x=()=>{const r=Number(g.value),n=g.details.trim(),u=I.find(b=>b.value===g.category);if(!u||!n||!Number.isFinite(r)||r===0){k("اختر التصنيف وأدخل القيمة والتفاصيل");return}k(""),N(b=>[...b,{id:`${Date.now()}-${b.length}`,category:g.category,customerDetails:u.label,customerName:n,customerNumber:"يدوي",invoiceNumber:"-",invoiceValue:r}]),O(ae)},D=r=>{const n=r.target.value;M(n);const u=ce[Number(n)],b=Number(u==null?void 0:u.value),A=String((u==null?void 0:u.details)||"").trim(),j=I.find($=>$.value===(u==null?void 0:u.category));if(!u||!j||!A||!Number.isFinite(b)||b===0){k("اختر التصنيف وأدخل القيمة والتفاصيل"),M("");return}k(""),N($=>[...$,{id:`${Date.now()}-${$.length}`,category:j.value,customerDetails:j.label,customerName:A,customerNumber:"يدوي",invoiceNumber:"-",invoiceValue:b}]),M("")},p=r=>{N(n=>n.filter(u=>u.id!==r))};return v?pe.createPortal(e.jsx("div",{className:"fixed inset-0 z-[100] flex bg-black/60 sm:items-center sm:justify-center sm:p-2",children:e.jsxs("div",{className:"flex h-[100svh] w-screen flex-col overflow-hidden bg-background shadow-2xl sm:h-[calc(100svh-1rem)] sm:w-[calc(100vw-1rem)] sm:rounded-lg sm:border lg:max-h-[calc(100svh-1rem)] lg:max-w-[1180px]",dir:"rtl",children:[e.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 border-b bg-muted/30 px-4 py-3 sm:px-5",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("h2",{className:"text-lg font-bold text-foreground sm:text-xl",children:"تأكيد الفواتير"}),e.jsx("p",{className:"hidden text-sm text-muted-foreground sm:block",children:"مراجعة الفاتورة وإضافة أي سطر يدوي قبل الحفظ"})]}),e.jsx("button",{"aria-label":"إغلاق",className:"inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background text-muted-foreground hover:bg-muted disabled:opacity-50",disabled:d,onClick:m,type:"button",children:e.jsx(we,{className:"h-4 w-4"})})]}),e.jsxs("form",{className:"flex min-h-0 flex-1 flex-col overflow-hidden",onSubmit:Y,children:[e.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto p-2 sm:p-3 lg:p-4",children:e.jsxs("div",{className:"grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_360px]",children:[e.jsxs("div",{className:"order-2 min-w-0 bg-white lg:order-1",children:[e.jsxs("div",{ref:K,className:"mx-auto max-w-full rounded-md border bg-white p-3 text-gray-950 shadow-sm print:border-0 print:shadow-none sm:p-4 lg:max-w-3xl",children:[e.jsxs("div",{className:"header text-center font-bold",children:[e.jsx("span",{className:"block text-lg",children:"Daher.Net"}),e.jsx("span",{className:"block text-sm",children:w()})]}),e.jsx("div",{className:"mt-4 max-w-full overflow-x-auto text-right",children:H.length>0?e.jsxs("table",{className:"w-full min-w-[560px] border-collapse text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border bg-gray-100",children:[e.jsx("th",{className:"px-2 py-2",children:"نوع الفاتورة"}),e.jsx("th",{className:"px-2 py-2",children:"الاسم"}),e.jsx("th",{className:"px-2 py-2",children:"الرقم"}),e.jsx("th",{className:"px-2 py-2",children:"الدورة"}),e.jsx("th",{className:"px-2 py-2",children:"المبلغ"})]})}),e.jsx("tbody",{children:H.map((r,n)=>e.jsxs("tr",{className:"border-b",children:[e.jsx("td",{className:"px-2 py-2",children:r.customerDetails||"-"}),e.jsx("td",{className:"px-2 py-2",children:r.customerName||"-"}),e.jsx("td",{className:"px-2 py-2",children:r.customerNumber||"-"}),e.jsx("td",{className:"px-2 py-2",children:r.invoiceNumber||"-"}),e.jsx("td",{className:"px-2 py-2 font-bold",children:X(r.invoiceValue)})]},`${r.id||r.customerNumber||"row"}-${n}`))})]}):e.jsx("div",{className:"rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground",children:"لا توجد فواتير محددة"})}),e.jsxs("div",{className:"totalValue mt-4 flex items-center justify-between border-t pt-3",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:X(q)})]})]}),e.jsxs("div",{ref:E,className:"receipt-print fixed left-[-10000px] top-0 bg-white text-gray-950",dir:"rtl",children:[e.jsxs("div",{className:"receipt-header",children:[e.jsx("span",{children:"Daher.Net"}),e.jsx("span",{children:w()})]}),e.jsx("div",{className:"receipt-section",children:i.length>0?i.map(r=>e.jsxs("div",{className:"receipt-group",children:[e.jsxs("div",{className:"receipt-customer",children:[e.jsx("span",{children:r.customerName}),e.jsx("span",{className:"receipt-customer-number",children:r.customerNumber})]}),r.rows.map((n,u)=>e.jsxs("div",{className:"receipt-row",children:[e.jsx("span",{children:n.customerDetails||"-"}),e.jsx("span",{className:"receipt-cycle",children:n.invoiceNumber||"-"}),e.jsx("span",{className:"receipt-amount",children:X(n.invoiceValue)})]},`${n.id||n.invoiceNumber||"print-row"}-${u}`))]},r.key)):e.jsx("div",{className:"receipt-row text-center font-bold",children:"Ù„Ø§ ØªÙˆØ¬Ø¯ ÙÙˆØ§ØªÙŠØ± Ù…Ø­Ø¯Ø¯Ø©"})}),e.jsx("div",{className:"receipt-section receipt-category-totals",children:I.filter(r=>Number(z[r.value])!==0).map(r=>e.jsxs("div",{className:"receipt-total-line",children:[e.jsx("span",{children:r.label}),e.jsx("span",{children:X(z[r.value])})]},r.value))}),e.jsxs("div",{className:"receipt-total-line receipt-grand-total",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:X(q)})]})]})]}),e.jsx("aside",{className:"no-print order-1 min-w-0 rounded-md border bg-muted/20 p-3 lg:order-2 lg:p-4",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("section",{className:"rounded-md border bg-background p-3 sm:p-4",children:[e.jsx("p",{className:"text-sm font-semibold text-muted-foreground",children:"المجموع النهائي"}),e.jsx("p",{className:"mt-1 text-3xl font-extrabold text-primary",children:X(q)})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold",children:"الإجماليات حسب التصنيف"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:I.map(r=>e.jsxs("div",{className:`rounded-md border p-3 ${r.color}`,children:[e.jsx("p",{className:"text-xs font-semibold",children:r.label}),e.jsx("p",{className:"mt-1 text-lg font-extrabold",children:X(z[r.value])})]},r.value))})]}),e.jsxs("section",{className:"space-y-3 rounded-md border bg-background p-3 sm:p-4",children:[e.jsx("h3",{className:"text-sm font-bold",children:"إضافة سطر يدوي"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"اختصار جاهز"}),e.jsxs("select",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",value:_,onChange:D,children:[e.jsx("option",{value:"",children:"اختر اختصار للإضافة السريعة"}),ce.map((r,n)=>e.jsxs("option",{value:n,children:[r.label," - ",X(r.value)]},`${r.label}-${n}`))]})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"التصنيف"}),e.jsxs("select",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",value:g.category,onChange:r=>O(n=>({...n,category:r.target.value})),children:[e.jsx("option",{value:"",children:"اختر التصنيف"}),I.map(r=>e.jsx("option",{value:r.value,children:r.label},r.value))]})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"القيمة"}),e.jsx("input",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",onChange:r=>O(n=>({...n,value:r.target.value})),placeholder:"0",type:"number",value:g.value})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"التفاصيل"}),e.jsx("input",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",onChange:r=>O(n=>({...n,details:r.target.value})),placeholder:"مثال: فرق فاتورة",type:"text",value:g.details})]}),S&&e.jsx("p",{className:"text-sm text-destructive",children:S}),e.jsxs("button",{className:"inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50",disabled:!l,onClick:x,type:"button",children:[e.jsx(Oe,{className:"h-4 w-4"}),"إضافة السطر"]})]})]}),B.length>0&&e.jsxs("section",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold",children:"الأسطر اليدوية"}),e.jsx("div",{className:"space-y-2",children:B.map(r=>e.jsxs("div",{className:"flex items-center gap-3 rounded-md border bg-background p-3",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"truncate text-sm font-bold",children:r.customerName}),e.jsxs("p",{className:"text-xs text-muted-foreground",children:[r.customerDetails," - ",X(r.invoiceValue)]})]}),e.jsx("button",{"aria-label":"حذف السطر",className:"inline-flex h-8 w-8 items-center justify-center rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90",onClick:()=>p(r.id),type:"button",children:e.jsx(ze,{className:"h-4 w-4"})})]},r.id))})]}),Q&&e.jsx("p",{className:"rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",children:Q})]})})]})}),e.jsxs("div",{className:"no-print flex shrink-0 flex-wrap gap-2 border-t bg-background p-3 sm:p-4",children:[e.jsxs("button",{className:"inline-flex h-10 min-w-[8rem] flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60",disabled:d,type:"submit",children:[e.jsx(Ae,{className:"h-4 w-4"}),C==="save"?"جاري الحفظ...":"Save"]}),e.jsxs("button",{className:"inline-flex h-10 min-w-[8rem] flex-1 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-bold text-accent-foreground hover:bg-accent/90 disabled:opacity-60",disabled:d,onClick:G,type:"button",children:[e.jsx(xe,{className:"h-4 w-4"}),C==="print"?"جاري الحفظ...":"Print"]}),e.jsx("button",{className:"inline-flex h-10 min-w-[6rem] flex-1 items-center justify-center rounded-md border px-4 text-sm font-bold hover:bg-muted disabled:opacity-60 sm:flex-none",disabled:d,onClick:m,type:"button",children:"Close"})]})]})]})}),document.body):null}function Ge({payOrInv:t,isOpen:a,onClose:v,onSubmit:U,mahal:V=!1,cashReport:F=!1}){if(!a)return null;const[K,E]=s.useState(0),[T,C]=s.useState(""),[R,g]=s.useState(""),O=JSON.parse(localStorage.getItem("DaherUser")),[_,M]=s.useState(!1),B=async N=>{var S;N.preventDefault();try{M(!0);const k={amount:t=="pay"?Number(K):Number(-K),employee:V?"mahal":O.username,details:[{customerDetails:R,customerName:t=="pay"?T:O.username,customerNumber:"0",invoiceNumber:"0",invoiceValue:t=="pay"?Number(K):Number(-K)}]};(F?await ve.post("/api/balance/billCashMovement",{amount:Math.abs(Number(K)),type:t==="pay"?"receipt":"payment",description:R,customerName:T}):await te.post("https://server-uvnz.onrender.com/addInvoice",k)).data.success&&(ie.success("تمت إضافة الفاتورة بنجاح!"),U(),v())}catch(k){console.error("حدث خطأ أثناء إرسال الفاتورة:",((S=k.response)==null?void 0:S.data)||k.message),ie.error("حدث خطأ أثناء إرسال الفاتورة")}M(!1)};return e.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30",children:e.jsxs("div",{className:"bg-white rounded-lg shadow-lg p-6 w-96 relative rtl",children:[e.jsx("button",{className:"absolute top-2 left-2 text-gray-500 hover:text-gray-800",onClick:v,children:"✕"}),e.jsx("h2",{className:"text-xl font-bold text-gray-800 mb-4 text-right",children:t=="pay"?"اضافة الى الصندوق":"دفع من الصندوق"}),e.jsxs("form",{onSubmit:B,dir:"rtl",children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{htmlFor:"Amount",className:"mr-1 block text-sm font-medium text-gray-700",children:"اسم المشترك"}),e.jsx("input",{autoFocus:!0,placeholder:"عابر",onBlur:N=>{T||C("عابر")},value:T,onChange:N=>{C(N.target.value)},tabIndex:1,type:"text",id:"Amount",required:!0,className:"focus:outline-primary mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-right"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{htmlFor:"Amount",className:"mr-1 block text-sm font-medium text-gray-700",children:"القيمة"}),e.jsx("input",{value:K,onChange:N=>{E(N.target.value)},tabIndex:1,type:"number",id:"Amount",required:!0,className:"focus:outline-primary mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-right"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{htmlFor:"Details",className:"mr-1 block text-sm font-medium text-gray-700 text-right",children:"تفاصيل"}),e.jsx("textarea",{value:R,onChange:N=>{g(N.target.value)},tabIndex:2,id:"Details",required:!0,className:"focus:outline-primary mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"})]}),e.jsxs("div",{className:"flex justify-start",children:[e.jsx("button",{disabled:!!_,type:"submit",className:"bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600",children:_?"جاري الحفظ ...":"Save"}),e.jsx("button",{className:"mr-auto bg-red-500 text-white px-4 py-2 rounded-md hover:text-white",onClick:v,children:"Close"})]})]})]})})}const Ue=new Date().toISOString().split("T")[0];function se(t){return Number(t||0).toLocaleString("en-EG",{minimumFractionDigits:0})}function be(t){var v;const a=((v=t==null?void 0:t.invoiceData)==null?void 0:v.details)??(t==null?void 0:t.details)??[];return Array.isArray(a)?a:a&&typeof a=="object"?Object.values(a):[]}function de(t){var a;return Number(((a=t==null?void 0:t.invoiceData)==null?void 0:a.amount)??(t==null?void 0:t.amount)??0)}function ge(t){var a;return String(((a=t==null?void 0:t.invoiceData)==null?void 0:a.timestamp)??(t==null?void 0:t.timestamp)??(t==null?void 0:t.createdAt)??(t==null?void 0:t.date)??"-")}function me(t){const a=ge(t),v=new Date(a);return Number.isNaN(v.getTime())?a:v.toLocaleString("en-GB")}function ne(t){const a=be(t);return a.length>0?a.map(v=>[v.customerName,v.customerNumber,v.invoiceNumber].filter(Boolean).join(" / ")).filter(Boolean).join("، "):typeof t.details=="string"&&t.details.trim()?t.details:"لا تفاصيل"}function ue(t){const a=new Date(ge(t)).getTime();return Number.isNaN(a)?0:a}function Ze(){const t=ke(),[a,v]=s.useState({PhNumber:""}),[U,V]=s.useState(!1),[F,K]=s.useState(0),[E,T]=s.useState(0),[C,R]=s.useState(0),[g,O]=s.useState(0),[_,M]=s.useState(0),[B,N]=s.useState(0),[S,k]=s.useState([]),[Q,L]=s.useState(0),[h,y]=s.useState(0),[z,q]=s.useState(0),[H,i]=s.useState(0),P=JSON.parse(localStorage.getItem("DaherUser")),[l,d]=s.useState(!1),f=()=>d(!1),m=()=>d(!0),W=()=>{f(),t.invalidateQueries({queryKey:["invoice-recent-balance-operations"]})},[Y,c]=s.useState(!1),[G]=s.useState("pay"),w=()=>c(!1),[x,D]=s.useState(Ue),[p,r]=s.useState(null),n=s.useRef(null),u=()=>{w(),t.invalidateQueries({queryKey:["invoice-recent-balance-operations"]})},[b,A]=s.useState(!1),{data:j,isLoading:$,isFetching:J}=Se({queryKey:["invoice-recent-balance-operations",x],queryFn:()=>Re("all",x)}),ee=s.useMemo(()=>[...Array.isArray(j==null?void 0:j.data)?j.data:[]].sort((Z,Ne)=>ue(Ne)-ue(Z)),[j]),le=be(p),fe=he.useReactToPrint({contentRef:n,pageStyle:`
  @page {
    size: 80mm auto;
    margin: 0;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 80mm !important;
    max-width: 80mm !important;
    overflow: hidden !important;
    font-family: Arial, sans-serif;
    color: black !important;
    background: white !important;
  }

  @media print {
    body {
      width: 80mm !important;
      max-width: 80mm !important;
      margin: 0 !important;
      padding: 0 !important;
      font-size: 12px;
    }

    .balance-operation-print {
      position: static !important;
      left: auto !important;
      top: auto !important;
      direction: rtl;
      width: 74mm !important;
      max-width: 74mm !important;
      margin: 0 auto !important;
      padding: 3mm 0 4mm !important;
      color: black !important;
      background: white !important;
      font-family: Arial, sans-serif;
      line-height: 1.35;
      overflow: visible !important;
    }

    .balance-operation-header {
      text-align: center;
      font-size: 13px;
      font-weight: 900;
      margin: 0 0 8px 0;
    }

    .balance-operation-header span {
      display: block;
      margin-bottom: 2px;
    }

    .balance-operation-meta {
      border-top: 1px dashed black;
      border-bottom: 1px dashed black;
      padding: 4px 0;
      margin-bottom: 5px;
      font-size: 11px;
      font-weight: 800;
    }

    .balance-operation-meta div,
    .balance-operation-total {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 0;
    }

    .balance-operation-row {
      break-inside: avoid;
      border-bottom: 1px dashed black;
      padding: 3px 0;
      font-size: 10.5px;
      font-weight: 700;
    }

    .balance-operation-customer {
      display: flex;
      justify-content: space-between;
      gap: 5px;
      margin-bottom: 2px;
      font-weight: 900;
    }

    .balance-operation-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 16mm 18mm;
      gap: 3px;
    }

    .balance-operation-row span,
    .balance-operation-meta span {
      min-width: 0;
      word-break: break-word;
      overflow-wrap: anywhere;
    }

    .balance-operation-cycle,
    .balance-operation-amount {
      text-align: left;
      white-space: nowrap;
    }

    .balance-operation-amount {
      font-weight: 900;
    }

    .balance-operation-total {
      border-top: 2px solid black;
      margin-top: 6px;
      padding-top: 5px;
      font-weight: 900;
      font-size: 19px;
    }
  }
`,onAfterPrint:()=>r(null)}),ye=o=>{pe.flushSync(()=>{r(o)}),fe()},re=()=>{K(0),T(0),O(0),R(0),M(0),k([]),y([]),L([]),i([]),q([])},oe=async()=>{if(a!=null&&a.PhNumber){A(!0);try{const o=await te.post("https://server-uvnz.onrender.com/search",a);y(o.data.elecOriginalRows),L(o.data.elecMatchingRows),i(o.data.internetOriginalRows),q(o.data.internetMatchingRows)}catch(o){console.error(o)}finally{A(!1)}}};return s.useEffect(()=>{N(Number(F)+Number(E)+Number(C)+Number(g)+Number(_))},[F,E,C,g,_]),e.jsxs(e.Fragment,{children:[e.jsx(Te,{children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex-col w-full",children:[e.jsxs("div",{className:"sticky top-0 z-30 py-3 shadow bg-foreground/10 flex flex-wrap justify-center mt-4 select-none",children:[e.jsxs("div",{className:"flex shadow-[0px_0px_4px] shadow-accent-400 mr-5 rounded-lg text-text-950",children:[e.jsx("button",{onClick:()=>{m(),S.length>0},className:"text-center text-lg p-2 border-r rounded-l-lg border-text-950 bg-accent-200 hover:bg-accent-300 text-accent-foreground font-bold",children:"انهاء"}),e.jsx("div",{className:"text-center text-xl p-2 rounded-r-lg",children:B})]}),e.jsx("input",{type:"text",placeholder:"بحث برقم الهاتف",className:"p-2 rounded-l-lg w-60 text-center bg-background text-text-900 shadow-md outline-none border border-primary-500",value:a.PhNumber,onChange:o=>{v({PhNumber:o.target.value})},onKeyDown:o=>{o.key==="Enter"&&(o.preventDefault(),V(!0),oe(),re())}}),e.jsx("button",{onClick:()=>{V(!0),oe(),re()},className:"p-2 rounded-r-lg bg-primary-500 text-white font-bold",children:"بحث"})]}),e.jsxs("div",{className:"bg-foreground/5 p-1",children:[e.jsx($e,{loading:b,internetOriginalRows:H,internetMatchingRows:z,finalTable:S,setFinalTable:k,searchText:a,work:U,setWork:V,internetTotal:F,setInternetTotal:K}),e.jsx(Ee,{loading:b,elecOriginalRows:h,elecMatchingRows:Q,finalTable:S,setFinalTable:k,searchText:a,work:U,setWork:V,elecTotal:E,setElecTotal:T,phoneTotal:C,setPhoneTotal:R,waterTotal:g,setWaterTotal:O,otherTotal:_,setOtherTotal:M})]}),e.jsx("div",{className:"w-80 m-auto rounded-lg px-6 py-3",children:e.jsx(Me,{finalTable:S})}),e.jsx(qe,{setTotalInvoices:N,clearAllTables:re,TotalInvoices:B,finalTable:S,isOpen:l,onClose:f,onSubmit:W,categoryTotals:{internetTotal:F,elecTotal:E,waterTotal:g,phoneTotal:C,otherTotal:_}})]}),e.jsxs("section",{className:"rounded-lg border bg-background shadow-sm",dir:"rtl",children:[e.jsxs("div",{className:"flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-foreground",children:"آخر العمليات المضافة إلى الرصيد"}),e.jsxs("p",{className:"mt-1 text-sm text-muted-foreground",children:[x," - ",P.role==="admin"?ee.length:ee.filter(o=>o.employee===P.username).length," عملية"]})]}),e.jsxs("div",{className:"flex flex-col gap-2 sm:flex-row sm:items-center",children:[e.jsx("label",{className:"text-sm font-medium text-muted-foreground",htmlFor:"recentBalanceDate",children:"التاريخ"}),e.jsx("input",{className:"h-10 rounded-md border border-input bg-background px-3 py-2 text-sm",id:"recentBalanceDate",onChange:o=>D(o.target.value),type:"date",value:x})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-[760px] w-full text-sm text-foreground",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-foreground/10 text-right",children:[e.jsx("th",{className:"px-4 py-3",children:"#"}),e.jsx("th",{className:"px-4 py-3",children:"الموظف"}),e.jsx("th",{className:"px-4 py-3",children:"التفاصيل"}),e.jsx("th",{className:"px-4 py-3",children:"المبلغ"}),e.jsx("th",{className:"px-4 py-3",children:"التاريخ"}),e.jsx("th",{className:"px-4 py-3 text-center",children:"الطباعة"})]})}),e.jsx("tbody",{children:$?e.jsx("tr",{children:e.jsx("td",{className:"px-4 py-8 text-center text-muted-foreground",colSpan:6,children:"جاري التحميل..."})}):ee.length>0?(P.role!=="admin"?ee.filter(o=>o.employee===P.username):ee).map((o,Z)=>e.jsxs("tr",{className:"border-t transition hover:bg-foreground/5",children:[e.jsx("td",{className:"px-4 py-3",children:Z+1}),e.jsx("td",{className:"px-4 py-3 font-medium",children:o.employee||"غير محدد"}),e.jsx("td",{className:"max-w-[420px] px-4 py-3",children:e.jsx("span",{className:"line-clamp-2",title:ne(o),children:ne(o)})}),e.jsx("td",{className:"px-4 py-3 font-bold text-primary",children:se(de(o))}),e.jsx("td",{className:"px-4 py-3 text-muted-foreground",children:me(o)}),e.jsx("td",{className:"px-4 py-3",children:e.jsx("div",{className:"flex justify-center",children:e.jsxs(De,{disabled:J,onClick:()=>ye(o),size:"sm",type:"button",variant:"outline",children:[e.jsx(xe,{className:"h-4 w-4"}),"طباعة"]})})})]},o._id??o.id??Z)):e.jsx("tr",{children:e.jsx("td",{className:"px-4 py-8 text-center text-muted-foreground",colSpan:6,children:"لا توجد عمليات"})})})]})})]}),e.jsxs("div",{ref:n,className:"balance-operation-print fixed left-[-10000px] top-0 bg-white text-gray-950",dir:"rtl",children:[e.jsxs("div",{className:"balance-operation-header",children:[e.jsx("span",{children:"Daher.Net"}),e.jsx("span",{children:me(p)})]}),e.jsx("div",{className:"balance-operation-meta",children:e.jsxs("div",{children:[e.jsx("span",{children:"الموظف"}),e.jsx("span",{children:(p==null?void 0:p.employee)||"غير محدد"})]})}),le.length>0?le.map((o,Z)=>e.jsxs("div",{className:"balance-operation-row",children:[e.jsxs("div",{className:"balance-operation-customer",children:[e.jsx("span",{children:o.customerName||"-"}),e.jsx("span",{children:o.customerNumber||"-"})]}),e.jsxs("div",{className:"balance-operation-grid",children:[e.jsx("span",{children:o.customerDetails||"-"}),e.jsx("span",{className:"balance-operation-cycle",children:o.invoiceNumber||"-"}),e.jsx("span",{className:"balance-operation-amount",children:se(o.invoiceValue)})]})]},`${o.id||o.invoiceNumber||"detail"}-${Z}`)):e.jsx("div",{className:"balance-operation-row",children:p?ne(p):"لا تفاصيل"}),e.jsxs("div",{className:"balance-operation-total",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:se(de(p))})]})]})]})}),e.jsx(Ge,{payOrInv:G,isOpen:Y,onClose:w,onSubmit:u})]})}export{Ze as default};
