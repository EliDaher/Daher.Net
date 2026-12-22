import{o as we,r as n,j as e,ac as ne,G as ue,ae as ve,u as ke,a as Te,D as Se,B as De}from"./index-Bm-aimic.js";import{l as pe}from"./index-SSdXrjKn.js";import{b as Oe,c as Re}from"./balance-DThjq8cN.js";import{P as Ce}from"./plus-Ceb54i56.js";import{T as $e}from"./trash-2-CjlfXaLW.js";import{P as he}from"./printer-CAiGKQ_n.js";import{A as ze}from"./AddBalanceForm-XAgTgwh7.js";import{U as Ae}from"./UnitChargeFrom-BA5_xyTc.js";import"./label-DIfmXhDv.js";import"./select-D_SQL1Ag.js";import"./index-CrXq1-_Y.js";import"./index-D-gQMXHA.js";import"./refresh-cw-DJ5csd1k.js";import"./syriatelCashAccounts-DV0zNuRf.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=we("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);function Ee({loading:r,internetMatchingRows:a,internetOriginalRows:v,finalTable:R,setFinalTable:Q,searchText:G,work:X,setWork:A,internetTotal:F,setInternetTotal:E}){const[_,g]=n.useState([]),[M,q]=n.useState([]),[B,C]=n.useState(null),$=Date.now(),P=new Date($),[S,L]=n.useState(["1/26","2/26","3/26","4/26","5/26","6/26","7/26","8/26","9/26","10/26","11/26","12/26","1/27","2/27","3/27","4/27","5/27","6/27","7/27","8/27","9/27","10/27","11/27","12/27","1/28","2/28","3/28","4/28","5/28","6/28","7/28"]);n.useEffect(()=>{a.length>0?(g(a),q(v),A(!1)):(g([]),q([]),A(!1))},[a]);const D=(p,x,T)=>{ne.post("https://server-uvnz.onrender.com/update",{row:p,col:x,value:T}).then(V=>{}).catch(V=>{console.error("Error updating data:",V)})};return r?e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{})}):B?e.jsx("div",{className:"m-6 w-full text-red-500",children:B}):e.jsxs("div",{className:"shadow-md shadow-foreground/30 p-4 m-3 border rounded-xl bg-background",dir:"rtl",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h2",{className:"text-center font-bold text-gray-900 text-xl my-4",children:"فواتير الإنترنت"}),e.jsx("div",{children:e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-primary-400",children:["انترنت ",F]})})]}),e.jsx("div",{className:"w-full overflow-auto max-h-96 rounded-lg border border-gray-300",children:_.length>0?e.jsxs("table",{className:"w-full text-sm border-collapse",children:[e.jsx("thead",{className:"bg-gray-800 text-white text-center",children:e.jsxs("tr",{className:"max-h-2 leading-none border-xl border-primary-800",children:[e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"#"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[0px]",children:"رقم الهاتف"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[120px]",children:"اسم المشترك"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2 bg-gray-800 sticky right-[240px]",children:"الشركة"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"السرعة"}),e.jsx("th",{className:"border border-gray-600 px-1 py-2",children:"تاريخ التسديد"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[288px]",children:"الفاتورة الشهرية"}),e.jsx("th",{className:"border border-gray-600 px-4 py-2 bg-gray-800 sticky right-[400px]",children:"ملاحظات"}),S.map((p,x)=>e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"border border-gray-600 px-4 py-2",children:p}),e.jsx("th",{className:"border border-gray-600 px-4 py-2",children:p}),e.jsx("th",{className:"border border-gray-600 px-4 py-2"})]}))]})}),e.jsx("tbody",{children:_.map((p,x)=>{const T=Object.values(p);return e.jsx("tr",{className:`even:bg-gray-100 transition-all\r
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
                                        `,"data-key":x,children:Array.from({length:100},(H,i)=>e.jsx("td",{className:"border border-gray-300",children:e.jsxs("div",{className:"flex",children:[e.jsx("input",{type:"text",value:T[i]||"",onChange:K=>{const o=[..._];o[x]={...o[x],[Object.keys(p)[i]||`field_${i}`]:K.target.value},g(o)},className:"p-1 w-32 bg-transparent outline-none text-center"}),e.jsx("button",{onClick:K=>{var W,Y;const o=P.toLocaleDateString("en-US"),c=[..._];if(c[x][i]==o){const d=Object.keys(p)[i]||`field_${i}`,U=Object.keys(p)[i-1]||`field_${i-1}`;c[x]={...c[x],[U]:"",[d]:""},g(c),isNaN(T[i-1])||E(Number(F)-Number(T[i-1]));const N=(W=K.target.closest("tr"))==null?void 0:W.getAttribute("data-key");if(N!=null){const w=M[N];var b=i,m="";D(w,b,m),b=i-1,m="",D(w,b,m)}const f={customerName:p[2],customerNumber:p[1],customerDetails:p[3],invoiceNumber:S[i/3-3],invoiceValue:p[6]};Q(w=>w.filter(y=>!(y.customerName===f.customerName&&y.customerNumber===f.customerNumber&&y.customerDetails===f.customerDetails&&y.invoiceNumber===f.invoiceNumber&&y.invoiceValue===f.invoiceValue)))}else{const d=Object.keys(p)[i]||`field_${i}`,U=Object.keys(p)[i-1]||`field_${i-1}`,N=p[6];c[x]={...c[x],[U]:N,[d]:o},g(c),isNaN(T[i-1])||E(Number(F)+Number(N));const f=(Y=K.target.closest("tr"))==null?void 0:Y.getAttribute("data-key");if(f!=null){const y=M[f];var b=i,m=o;D(y,b,m),b=i-1,m=N,D(y,b,m)}const w={category:"internetTotal",customerName:p[2],customerNumber:p[1],customerDetails:p[3],invoiceNumber:S[i/3-3],invoiceValue:p[6]};Q([...R,w])}},className:`hover:bg-accent-600 w-4 ${Number(i+1)%3===1&&i>7?"bg-accent-400":"hidden"} ${p[i-1]?"bg-red-400 hover:bg-red-600":""}`,children:"+"})]})},i))},x)})})]}):e.jsx("p",{className:"text-center text-gray-500 py-4",children:"لم يتم العثور على أي فواتير."})})]})}function Me(r){const a=String(r||"").toLowerCase();return a.includes("ÙƒÙ‡Ø±Ø¨")||a.includes("كهرب")?"elecTotal":a.includes("Ù…ÙŠØ§")||a.includes("ميا")?"waterTotal":a.includes("Ø§Ø±Ø¶")||a.includes("ارضي")||a.includes("أرضي")?"phoneTotal":"otherTotal"}function Pe({loading:r,elecMatchingRows:a,elecOriginalRows:v,finalTable:R,setFinalTable:Q,searchText:G,work:X,setWork:A,elecTotal:F,phoneTotal:E,waterTotal:_,otherTotal:g,setElecTotal:M,setPhoneTotal:q,setWaterTotal:B,setOtherTotal:C}){const[$,P]=n.useState([]),[S,L]=n.useState([]),[D,p]=n.useState(null),x=Date.now(),T=new Date(x),[V,H]=n.useState(["1","1","1","1","1","1","1","1","1","1","1","1","1"]),i=(o,c,b)=>{ne.post("https://server-uvnz.onrender.com/updateElec",{row:o,col:c,value:b}).then(m=>{}).catch(m=>{console.error("Error updating data:",m)})};n.useEffect(()=>{a.length>0?(P(a),L(v),A(!1)):(P([]),L([]),A(!1))},[a]);const K=(o,c)=>{const b=Number(c);if(Number.isFinite(b)){if(o==="phoneTotal"){q(m=>Number(m)+b);return}if(o==="waterTotal"){B(m=>Number(m)+b);return}if(o==="otherTotal"){C(m=>Number(m)+b);return}M(m=>Number(m)+b)}};return r?e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{})}):D?e.jsx("div",{className:"m-6 w-full text-red-500",children:D}):e.jsxs("div",{className:"shadow-md shadow-foreground/30 p-4 m-3 border rounded-xl bg-background",dir:"rtl",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h2",{className:"text-right font-bold text-text-950 text-xl my-4 mr-2",children:"فواتير الخدمات الحكومية"}),e.jsxs("div",{className:"flex gap-5 items-right",children:[e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-gray-400",children:["أخرى ",g]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-orange-400",children:["ارضي ",E]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-yellow-400",children:["كهرباء ",F]}),e.jsxs("p",{className:"font-bold text-text-950 p-2 rounded-lg shadow shadow-blue-400",children:["مياه ",_]})]})]}),e.jsx("div",{className:"w-full overflow-auto max-h-96 rounded-lg border border-gray-300",children:$.length>0?e.jsxs("table",{className:"w-full text-sm border-collapse",children:[e.jsx("thead",{className:"bg-gray-800 text-white text-center",children:e.jsxs("tr",{className:"max-h-4 leading-none border-xl border-primary-800",children:[e.jsx("th",{className:"border border-gray-600 px-1 sticky right-[0px] z-20 top-0 bg-gray-800",children:"#"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[47px] z-20 top-0 bg-gray-800",children:"نوع الفاتورة"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[165px] z-20 top-0 bg-gray-800"}),e.jsx("th",{className:"border border-gray-600 px-2 sticky right-[292px] z-20 top-0 bg-gray-800",children:"الرقم"}),V.map(o=>e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"border border-gray-600 bg-primary-800"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"الدورة"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"قيمة الفاتورة"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"المبلغ المقبوض"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"تاريخ الدفع"}),e.jsx("th",{className:"border border-gray-600 px-2 py-2 ",children:"ملاحظات"})]}))]})}),e.jsx("tbody",{children:$.map((o,c)=>{const b=Object.values(o),m=Me(b[1]);return e.jsx("tr",{className:`transition-all duration-200 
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
                                        [&>*:nth-child(4)]:right-[292px]`,"data-key":c,children:Array.from({length:70},(Y,d)=>e.jsx("td",{className:"border border-gray-300",children:e.jsxs("div",{className:"flex",children:[e.jsx("input",{type:"text",value:b[d]||"",onChange:U=>{const N=[...$];if(N[c]){const f=Object.keys(o)[d]||`field_${d}`;N[c]={...N[c],[f]:U.target.value},P(N)}},className:"p-1 w-32 bg-transparent outline-none text-center"}),e.jsx("button",{onClick:U=>{var t,s;const N=T.toLocaleDateString("en-US"),f=[...$];if(f[c][d]==N){const u=Object.keys(o)[d]||`field_${d}`,h=Object.keys(o)[d-1]||`field_${d-1}`;f[c]={...f[c],[h]:"",[u]:""},P(f),K(m,-Number(b[d-1]));const O=(t=U.target.closest("tr"))==null?void 0:t.getAttribute("data-key");if(O!=null){const k=S[O];var w=d,y="";i(k,w,y),w=d-1,y="",i(k,w,y)}const j={customerName:o[2],customerNumber:o[3],customerDetails:o[1],invoiceNumber:o[d-3],invoiceValue:o[d-2]};Q(k=>k.filter(z=>!(z.customerName===j.customerName&&z.customerNumber===j.customerNumber&&z.customerDetails===j.customerDetails&&z.invoiceNumber===j.invoiceNumber&&z.invoiceValue===j.invoiceValue)))}else{const u=Object.keys(o)[d]||`field_${d}`,h=Object.keys(o)[d-1]||`field_${d-1}`,O=o[d-2];f[c]={...f[c],[h]:O,[u]:N},P(f),K(m,O);const j=(s=U.target.closest("tr"))==null?void 0:s.getAttribute("data-key");if(j!=null){const z=S[j];var w=d,y=N;i(z,w,y),w=d-1,y=O,i(z,w,y)}const k={category:m,customerName:o[2],customerNumber:o[3],customerDetails:o[1],invoiceNumber:o[d-3],invoiceValue:o[d-2]};Q([...R,k])}},className:`hover:bg-accent-600 w-4 ${d%6===2&&d>4?"bg-accent-500":"hidden"} ${o[d-1]?"bg-red-400 hover:bg-red-600":""}`,children:"+"})]})},d))},c)})})]}):e.jsx("p",{className:"text-center text-gray-500 py-4",children:"لم يتم العثور على أي فواتير."})})]})}function Ve({finalTable:r}){return e.jsx(e.Fragment,{children:r.length>0?e.jsx("div",{className:"mt-5 text-center",dir:"rtl",children:e.jsxs("table",{className:"w-full text-text-900 shadow shadow-primary-900",children:[e.jsx("thead",{className:"border border-primary-400",children:e.jsxs("tr",{className:"border border-primary-400",children:[e.jsx("th",{className:"w-10 px-2",children:"نوع الفاتورة"}),e.jsx("th",{className:"w-10 px-2",children:"الاسم"}),e.jsx("th",{className:"w-10 px-2",children:"الرقم"}),e.jsx("th",{className:"w-10 px-2",children:"الدورة"}),e.jsx("th",{className:"w-10 px-2",children:"المبلغ"})]})}),e.jsx("tbody",{className:"",children:r.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerDetails}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerName}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.customerNumber}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.invoiceNumber}),e.jsx("td",{className:"w-10 py-1 px-2 border-primary-500",children:a.invoiceValue})]}))})]})}):e.jsx(e.Fragment,{})})}const _e=[{label:"حسم 500",category:"internetTotal",value:-500,details:"Discount"},{label:"بخشيش 500",category:"phoneTotal",value:500,details:"زيادة"},{label:"باقة 5",category:"phoneTotal",value:3e3,details:"باقة 5"},{label:"باقة 10",category:"phoneTotal",value:5e3,details:"باقة 10"},{label:"باقة 20",category:"phoneTotal",value:7500,details:"باقة 20"},{label:"باقة 30",category:"phoneTotal",value:1e4,details:"باقة 30"},{label:"باقة 50",category:"phoneTotal",value:14e3,details:"باقة 50"},{label:"باقة 75",category:"phoneTotal",value:17e3,details:"باقة 75"},{label:"باقة 100",category:"phoneTotal",value:23e3,details:"باقة 100"},{label:"باقة 200",category:"phoneTotal",value:42e3,details:"باقة 200"}],I=[{value:"internetTotal",label:"إنترنت",color:"border-sky-200 bg-sky-50 text-sky-800"},{value:"elecTotal",label:"كهرباء",color:"border-amber-200 bg-amber-50 text-amber-800"},{value:"waterTotal",label:"مياه",color:"border-cyan-200 bg-cyan-50 text-cyan-800"},{value:"phoneTotal",label:"أرضي",color:"border-orange-200 bg-orange-50 text-orange-800"},{value:"otherTotal",label:"أخرى",color:"border-gray-200 bg-gray-50 text-gray-800"}],ie=_e,re={category:"",value:"",details:""},Be={internetTotal:0,elecTotal:0,waterTotal:0,phoneTotal:0,otherTotal:0};function J(r){return Number(r||0).toLocaleString("en-EG",{minimumFractionDigits:0})}function Le(r){return Number(r.internetTotal||0)+Number(r.elecTotal||0)+Number(r.waterTotal||0)+Number(r.phoneTotal||0)+Number(r.otherTotal||0)}function Ke(r){return I.some(a=>a.value===r)}function Ue(r){if(Ke(r.category))return r.category;const a=String(r.customerDetails||"").toLowerCase();return a.includes("ÙƒÙ‡Ø±Ø¨")||a.includes("كهرب")?"elecTotal":a.includes("Ù…ÙŠØ§")||a.includes("ميا")?"waterTotal":a.includes("Ø§Ø±Ø¶")||a.includes("ارضي")||a.includes("أرضي")?"phoneTotal":"otherTotal"}function Ge(r){const a=Ue(r);return a?{...r,category:a}:r}function qe({clearAllTables:r,finalTable:a,isOpen:v,onClose:R,onSubmit:Q,categoryTotals:G}){const X=n.useRef(null),A=n.useRef(null),F=n.useRef(!1),[E,_]=n.useState(null),[g,M]=n.useState(re),[q,B]=n.useState(""),[C,$]=n.useState([]),[P,S]=n.useState(""),[L,D]=n.useState(""),p=JSON.parse(localStorage.getItem("DaherUser")||"{}"),x=n.useMemo(()=>C.reduce((t,s)=>({...t,[s.category]:Number(t[s.category]||0)+Number(s.invoiceValue||0)}),Be),[C]),T=n.useMemo(()=>({internetTotal:Number(G.internetTotal||0)+x.internetTotal,elecTotal:Number(G.elecTotal||0)+x.elecTotal,waterTotal:Number(G.waterTotal||0)+x.waterTotal,phoneTotal:Number(G.phoneTotal||0)+x.phoneTotal,otherTotal:Number(G.otherTotal||0)+x.otherTotal}),[G,x]),V=Le(T),H=n.useMemo(()=>[...a,...C].map(Ge),[a,C]),i=n.useMemo(()=>{const t=new Map;return H.forEach((s,u)=>{const h=String(s.customerName||"-"),O=String(s.customerNumber||"-"),j=`${h}::${O}`,k=t.get(j);if(k){k.rows.push(s);return}t.set(j,{key:`${j}::${u}`,customerName:h,customerNumber:O,rows:[s]})}),Array.from(t.values())},[H]),K=Number(g.value),o=!!g.category&&!!g.details.trim()&&Number.isFinite(K)&&K!==0,c=E!==null,b=()=>{$([]),M(re),B(""),S(""),D("")},m=()=>{c||(F.current=!1,b(),R())},W=async t=>{var s,u;_(t),D("");try{(await Oe({amount:V,employee:p.username,details:H,categoryTotals:T})).success&&(b(),r(),Q(),R())}catch(h){D(((u=(s=h==null?void 0:h.response)==null?void 0:s.data)==null?void 0:u.message)||(h==null?void 0:h.message)||"تعذر حفظ الفاتورة")}finally{_(null),F.current=!1}},Y=async t=>{t.preventDefault(),await W("save")},d=pe.useReactToPrint({contentRef:A,pageStyle:`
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
`,onAfterPrint:()=>{F.current}}),U=()=>{c||(F.current=!0,d())},N=()=>{const t=new Date,s={year:"numeric",month:"2-digit",day:"2-digit",weekday:"long",hour:"2-digit",minute:"2-digit",second:"2-digit"};return t.toLocaleDateString("en-GB",s)},f=()=>{const t=Number(g.value),s=g.details.trim(),u=I.find(h=>h.value===g.category);if(!u||!s||!Number.isFinite(t)||t===0){S("اختر التصنيف وأدخل القيمة والتفاصيل");return}S(""),$(h=>[...h,{id:`${Date.now()}-${h.length}`,category:g.category,customerDetails:u.label,customerName:s,customerNumber:"يدوي",invoiceNumber:"-",invoiceValue:t}]),M(re)},w=t=>{const s=t.target.value;B(s);const u=ie[Number(s)],h=Number(u==null?void 0:u.value),O=String((u==null?void 0:u.details)||"").trim(),j=I.find(k=>k.value===(u==null?void 0:u.category));if(!u||!j||!O||!Number.isFinite(h)||h===0){S("اختر التصنيف وأدخل القيمة والتفاصيل"),B("");return}S(""),$(k=>[...k,{id:`${Date.now()}-${k.length}`,category:j.value,customerDetails:j.label,customerName:O,customerNumber:"يدوي",invoiceNumber:"-",invoiceValue:h}]),B("")},y=t=>{$(s=>s.filter(u=>u.id!==t))};return v?ue.createPortal(e.jsx("div",{className:"fixed inset-0 z-[100] flex bg-black/60 sm:items-center sm:justify-center sm:p-2",children:e.jsxs("div",{className:"flex h-[100svh] w-screen flex-col overflow-hidden bg-background shadow-2xl sm:h-[calc(100svh-1rem)] sm:w-[calc(100vw-1rem)] sm:rounded-lg sm:border lg:max-h-[calc(100svh-1rem)] lg:max-w-[1180px]",dir:"rtl",children:[e.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 border-b bg-muted/30 px-4 py-3 sm:px-5",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("h2",{className:"text-lg font-bold text-foreground sm:text-xl",children:"تأكيد الفواتير"}),e.jsx("p",{className:"hidden text-sm text-muted-foreground sm:block",children:"مراجعة الفاتورة وإضافة أي سطر يدوي قبل الحفظ"})]}),e.jsx("button",{"aria-label":"إغلاق",className:"inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background text-muted-foreground hover:bg-muted disabled:opacity-50",disabled:c,onClick:m,type:"button",children:e.jsx(ve,{className:"h-4 w-4"})})]}),e.jsxs("form",{className:"flex min-h-0 flex-1 flex-col overflow-hidden",onSubmit:Y,children:[e.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto p-2 sm:p-3 lg:p-4",children:e.jsxs("div",{className:"grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_360px]",children:[e.jsxs("div",{className:"order-2 min-w-0 bg-white lg:order-1",children:[e.jsxs("div",{ref:X,className:"mx-auto max-w-full rounded-md border bg-white p-3 text-gray-950 shadow-sm print:border-0 print:shadow-none sm:p-4 lg:max-w-3xl",children:[e.jsxs("div",{className:"header text-center font-bold",children:[e.jsx("span",{className:"block text-lg",children:"Daher.Net"}),e.jsx("span",{className:"block text-sm",children:N()})]}),e.jsx("div",{className:"mt-4 max-w-full overflow-x-auto text-right",children:H.length>0?e.jsxs("table",{className:"w-full min-w-[560px] border-collapse text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border bg-gray-100",children:[e.jsx("th",{className:"px-2 py-2",children:"نوع الفاتورة"}),e.jsx("th",{className:"px-2 py-2",children:"الاسم"}),e.jsx("th",{className:"px-2 py-2",children:"الرقم"}),e.jsx("th",{className:"px-2 py-2",children:"الدورة"}),e.jsx("th",{className:"px-2 py-2",children:"المبلغ"})]})}),e.jsx("tbody",{children:H.map((t,s)=>e.jsxs("tr",{className:"border-b",children:[e.jsx("td",{className:"px-2 py-2",children:t.customerDetails||"-"}),e.jsx("td",{className:"px-2 py-2",children:t.customerName||"-"}),e.jsx("td",{className:"px-2 py-2",children:t.customerNumber||"-"}),e.jsx("td",{className:"px-2 py-2",children:t.invoiceNumber||"-"}),e.jsx("td",{className:"px-2 py-2 font-bold",children:J(t.invoiceValue)})]},`${t.id||t.customerNumber||"row"}-${s}`))})]}):e.jsx("div",{className:"rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground",children:"لا توجد فواتير محددة"})}),e.jsxs("div",{className:"totalValue mt-4 flex items-center justify-between border-t pt-3",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:J(V)})]})]}),e.jsxs("div",{ref:A,className:"receipt-print fixed left-[-10000px] top-0 bg-white text-gray-950",dir:"rtl",children:[e.jsxs("div",{className:"receipt-header",children:[e.jsx("span",{children:"Daher.Net"}),e.jsx("span",{children:N()})]}),e.jsx("div",{className:"receipt-section",children:i.length>0?i.map(t=>e.jsxs("div",{className:"receipt-group",children:[e.jsxs("div",{className:"receipt-customer",children:[e.jsx("span",{children:t.customerName}),e.jsx("span",{className:"receipt-customer-number",children:t.customerNumber})]}),t.rows.map((s,u)=>e.jsxs("div",{className:"receipt-row",children:[e.jsx("span",{children:s.customerDetails||"-"}),e.jsx("span",{className:"receipt-cycle",children:s.invoiceNumber||"-"}),e.jsx("span",{className:"receipt-amount",children:J(s.invoiceValue)})]},`${s.id||s.invoiceNumber||"print-row"}-${u}`))]},t.key)):e.jsx("div",{className:"receipt-row text-center font-bold",children:"Ù„Ø§ ØªÙˆØ¬Ø¯ ÙÙˆØ§ØªÙŠØ± Ù…Ø­Ø¯Ø¯Ø©"})}),e.jsx("div",{className:"receipt-section receipt-category-totals",children:I.filter(t=>Number(T[t.value])!==0).map(t=>e.jsxs("div",{className:"receipt-total-line",children:[e.jsx("span",{children:t.label}),e.jsx("span",{children:J(T[t.value])})]},t.value))}),e.jsxs("div",{className:"receipt-total-line receipt-grand-total",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:J(V)})]})]})]}),e.jsx("aside",{className:"no-print order-1 min-w-0 rounded-md border bg-muted/20 p-3 lg:order-2 lg:p-4",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("section",{className:"rounded-md border bg-background p-3 sm:p-4",children:[e.jsx("p",{className:"text-sm font-semibold text-muted-foreground",children:"المجموع النهائي"}),e.jsx("p",{className:"mt-1 text-3xl font-extrabold text-primary",children:J(V)})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold",children:"الإجماليات حسب التصنيف"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:I.map(t=>e.jsxs("div",{className:`rounded-md border p-3 ${t.color}`,children:[e.jsx("p",{className:"text-xs font-semibold",children:t.label}),e.jsx("p",{className:"mt-1 text-lg font-extrabold",children:J(T[t.value])})]},t.value))})]}),e.jsxs("section",{className:"space-y-3 rounded-md border bg-background p-3 sm:p-4",children:[e.jsx("h3",{className:"text-sm font-bold",children:"إضافة سطر يدوي"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"اختصار جاهز"}),e.jsxs("select",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",value:q,onChange:w,children:[e.jsx("option",{value:"",children:"اختر اختصار للإضافة السريعة"}),ie.map((t,s)=>e.jsxs("option",{value:s,children:[t.label," - ",J(t.value)]},`${t.label}-${s}`))]})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"التصنيف"}),e.jsxs("select",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",value:g.category,onChange:t=>M(s=>({...s,category:t.target.value})),children:[e.jsx("option",{value:"",children:"اختر التصنيف"}),I.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))]})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"القيمة"}),e.jsx("input",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",onChange:t=>M(s=>({...s,value:t.target.value})),placeholder:"0",type:"number",value:g.value})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-xs font-medium text-muted-foreground",children:"التفاصيل"}),e.jsx("input",{className:"h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",onChange:t=>M(s=>({...s,details:t.target.value})),placeholder:"مثال: فرق فاتورة",type:"text",value:g.details})]}),P&&e.jsx("p",{className:"text-sm text-destructive",children:P}),e.jsxs("button",{className:"inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50",disabled:!o,onClick:f,type:"button",children:[e.jsx(Ce,{className:"h-4 w-4"}),"إضافة السطر"]})]})]}),C.length>0&&e.jsxs("section",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold",children:"الأسطر اليدوية"}),e.jsx("div",{className:"space-y-2",children:C.map(t=>e.jsxs("div",{className:"flex items-center gap-3 rounded-md border bg-background p-3",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"truncate text-sm font-bold",children:t.customerName}),e.jsxs("p",{className:"text-xs text-muted-foreground",children:[t.customerDetails," - ",J(t.invoiceValue)]})]}),e.jsx("button",{"aria-label":"حذف السطر",className:"inline-flex h-8 w-8 items-center justify-center rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90",onClick:()=>y(t.id),type:"button",children:e.jsx($e,{className:"h-4 w-4"})})]},t.id))})]}),L&&e.jsx("p",{className:"rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",children:L})]})})]})}),e.jsxs("div",{className:"no-print flex shrink-0 flex-wrap gap-2 border-t bg-background p-3 sm:p-4",children:[e.jsxs("button",{className:"inline-flex h-10 min-w-[8rem] flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60",disabled:c,type:"submit",children:[e.jsx(Fe,{className:"h-4 w-4"}),E==="save"?"جاري الحفظ...":"Save"]}),e.jsxs("button",{className:"inline-flex h-10 min-w-[8rem] flex-1 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-bold text-accent-foreground hover:bg-accent/90 disabled:opacity-60",disabled:c,onClick:U,type:"button",children:[e.jsx(he,{className:"h-4 w-4"}),E==="print"?"جاري الحفظ...":"Print"]}),e.jsx("button",{className:"inline-flex h-10 min-w-[6rem] flex-1 items-center justify-center rounded-md border px-4 text-sm font-bold hover:bg-muted disabled:opacity-60 sm:flex-none",disabled:c,onClick:m,type:"button",children:"Close"})]})]})]})}),document.body):null}const Qe=new Date().toISOString().split("T")[0];function ae(r){return Number(r||0).toLocaleString("en-EG",{minimumFractionDigits:0})}function xe(r){var v;const a=((v=r==null?void 0:r.invoiceData)==null?void 0:v.details)??(r==null?void 0:r.details)??[];return Array.isArray(a)?a:a&&typeof a=="object"?Object.values(a):[]}function ce(r){var a;return Number(((a=r==null?void 0:r.invoiceData)==null?void 0:a.amount)??(r==null?void 0:r.amount)??0)}function be(r){var a;return String(((a=r==null?void 0:r.invoiceData)==null?void 0:a.timestamp)??(r==null?void 0:r.timestamp)??(r==null?void 0:r.createdAt)??(r==null?void 0:r.date)??"-")}function de(r){const a=be(r),v=new Date(a);return Number.isNaN(v.getTime())?a:v.toLocaleString("en-GB")}function se(r){const a=xe(r);return a.length>0?a.map(v=>[v.customerName,v.customerNumber,v.invoiceNumber].filter(Boolean).join(" / ")).filter(Boolean).join("، "):typeof r.details=="string"&&r.details.trim()?r.details:"لا تفاصيل"}function me(r){const a=new Date(be(r)).getTime();return Number.isNaN(a)?0:a}function lt(){const[r,a]=n.useState(!1),v=ke(),[R,Q]=n.useState({PhNumber:""}),[G,X]=n.useState(!1),[A,F]=n.useState(0),[E,_]=n.useState(0),[g,M]=n.useState(0),[q,B]=n.useState(0),[C,$]=n.useState(0),[P,S]=n.useState(0),[L,D]=n.useState([]),[p,x]=n.useState(0),[T,V]=n.useState(0),[H,i]=n.useState(0),[K,o]=n.useState(0),c=JSON.parse(localStorage.getItem("DaherUser")),[b,m]=n.useState(!1),W=()=>m(!1),Y=()=>m(!0),d=()=>{W(),v.invalidateQueries({queryKey:["invoice-recent-balance-operations"]})},[U,N]=n.useState(!1),[f]=n.useState("pay"),w=()=>N(!1),[y,t]=n.useState(Qe),[s,u]=n.useState(null),h=n.useRef(null),O=()=>{w(),v.invalidateQueries({queryKey:["invoice-recent-balance-operations"]})},[j,k]=n.useState(!1),{data:z,isLoading:ge,isFetching:fe}=Te({queryKey:["invoice-recent-balance-operations",y],queryFn:()=>Re("all",y)}),ee=n.useMemo(()=>[...Array.isArray(z==null?void 0:z.data)?z.data:[]].sort((Z,je)=>me(je)-me(Z)),[z]),oe=xe(s),ye=pe.useReactToPrint({contentRef:h,pageStyle:`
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
`,onAfterPrint:()=>u(null)}),Ne=l=>{ue.flushSync(()=>{u(l)}),ye()},te=()=>{F(0),_(0),B(0),M(0),$(0),D([]),V([]),x([]),o([]),i([])},le=async()=>{if(R!=null&&R.PhNumber){k(!0);try{const l=await ne.post("https://server-uvnz.onrender.com/search",R);V(l.data.elecOriginalRows),x(l.data.elecMatchingRows),o(l.data.internetOriginalRows),i(l.data.internetMatchingRows)}catch(l){console.error(l)}finally{k(!1)}}};return n.useEffect(()=>{S(Number(A)+Number(E)+Number(g)+Number(q)+Number(C))},[A,E,g,q,C]),e.jsxs(e.Fragment,{children:[e.jsx(Se,{children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex-col w-full",children:[e.jsxs("div",{className:"sticky top-0 z-30 py-3 shadow bg-foreground/10 flex flex-wrap justify-center mt-4 select-none",children:[e.jsx(Ae,{isOpen:r,setIsOpen:a}),e.jsxs("div",{className:"flex shadow-[0px_0px_4px] shadow-accent-400 mr-5 rounded-lg text-text-950 mx-4",children:[e.jsx("button",{onClick:()=>{Y(),L.length>0},className:"text-center text-lg p-2 border-r rounded-l-lg border-text-950 bg-accent-200 hover:bg-accent-300 text-accent-foreground font-bold",children:"انهاء"}),e.jsx("div",{className:"text-center text-xl p-2 rounded-r-lg",children:P})]}),e.jsx("input",{type:"text",placeholder:"بحث برقم الهاتف",className:"p-2 rounded-l-lg w-60 text-center bg-background text-text-900 shadow-md outline-none border border-primary-500",value:R.PhNumber,onChange:l=>{Q({PhNumber:l.target.value})},onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),X(!0),le(),te())}}),e.jsx("button",{onClick:()=>{X(!0),le(),te()},className:"p-2 rounded-r-lg bg-primary-500 text-white font-bold",children:"بحث"})]}),e.jsxs("div",{className:"bg-foreground/5 p-1",children:[e.jsx(Ee,{loading:j,internetOriginalRows:K,internetMatchingRows:H,finalTable:L,setFinalTable:D,searchText:R,work:G,setWork:X,internetTotal:A,setInternetTotal:F}),e.jsx(Pe,{loading:j,elecOriginalRows:T,elecMatchingRows:p,finalTable:L,setFinalTable:D,searchText:R,work:G,setWork:X,elecTotal:E,setElecTotal:_,phoneTotal:g,setPhoneTotal:M,waterTotal:q,setWaterTotal:B,otherTotal:C,setOtherTotal:$})]}),e.jsx("div",{className:"w-80 m-auto rounded-lg px-6 py-3",children:e.jsx(Ve,{finalTable:L})}),e.jsx(qe,{setTotalInvoices:S,clearAllTables:te,TotalInvoices:P,finalTable:L,isOpen:b,onClose:W,onSubmit:d,categoryTotals:{internetTotal:A,elecTotal:E,waterTotal:q,phoneTotal:g,otherTotal:C}})]}),e.jsxs("section",{className:"rounded-lg border bg-background shadow-sm",dir:"rtl",children:[e.jsxs("div",{className:"flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-foreground",children:"آخر العمليات المضافة إلى الرصيد"}),e.jsxs("p",{className:"mt-1 text-sm text-muted-foreground",children:[y," -"," ",c.role==="admin"?ee.length:ee.filter(l=>l.employee===c.username).length," ","عملية"]})]}),e.jsxs("div",{className:"flex flex-col gap-2 sm:flex-row sm:items-center",children:[e.jsx("label",{className:"text-sm font-medium text-muted-foreground",htmlFor:"recentBalanceDate",children:"التاريخ"}),e.jsx("input",{className:"h-10 rounded-md border border-input bg-background px-3 py-2 text-sm",id:"recentBalanceDate",onChange:l=>t(l.target.value),type:"date",value:y})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-[760px] w-full text-sm text-foreground",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-foreground/10 text-right",children:[e.jsx("th",{className:"px-4 py-3",children:"#"}),e.jsx("th",{className:"px-4 py-3",children:"الموظف"}),e.jsx("th",{className:"px-4 py-3",children:"التفاصيل"}),e.jsx("th",{className:"px-4 py-3",children:"المبلغ"}),e.jsx("th",{className:"px-4 py-3",children:"التاريخ"}),e.jsx("th",{className:"px-4 py-3 text-center",children:"الطباعة"})]})}),e.jsx("tbody",{children:ge?e.jsx("tr",{children:e.jsx("td",{className:"px-4 py-8 text-center text-muted-foreground",colSpan:6,children:"جاري التحميل..."})}):ee.length>0?(c.role!=="admin"?ee.filter(l=>l.employee===c.username):ee).map((l,Z)=>e.jsxs("tr",{className:"border-t transition hover:bg-foreground/5",children:[e.jsx("td",{className:"px-4 py-3",children:Z+1}),e.jsx("td",{className:"px-4 py-3 font-medium",children:l.employee||"غير محدد"}),e.jsx("td",{className:"max-w-[420px] px-4 py-3",children:e.jsx("span",{className:"line-clamp-2",title:se(l),children:se(l)})}),e.jsx("td",{className:"px-4 py-3 font-bold text-primary",children:ae(ce(l))}),e.jsx("td",{className:"px-4 py-3 text-muted-foreground",children:de(l)}),e.jsx("td",{className:"px-4 py-3",children:e.jsx("div",{className:"flex justify-center",children:e.jsxs(De,{disabled:fe,onClick:()=>Ne(l),size:"sm",type:"button",variant:"outline",children:[e.jsx(he,{className:"h-4 w-4"}),"طباعة"]})})})]},l._id??l.id??Z)):e.jsx("tr",{children:e.jsx("td",{className:"px-4 py-8 text-center text-muted-foreground",colSpan:6,children:"لا توجد عمليات"})})})]})})]}),e.jsxs("div",{ref:h,className:"balance-operation-print fixed left-[-10000px] top-0 bg-white text-gray-950",dir:"rtl",children:[e.jsxs("div",{className:"balance-operation-header",children:[e.jsx("span",{children:"Daher.Net"}),e.jsx("span",{children:de(s)})]}),e.jsx("div",{className:"balance-operation-meta",children:e.jsxs("div",{children:[e.jsx("span",{children:"الموظف"}),e.jsx("span",{children:(s==null?void 0:s.employee)||"غير محدد"})]})}),oe.length>0?oe.map((l,Z)=>e.jsxs("div",{className:"balance-operation-row",children:[e.jsxs("div",{className:"balance-operation-customer",children:[e.jsx("span",{children:l.customerName||"-"}),e.jsx("span",{children:l.customerNumber||"-"})]}),e.jsxs("div",{className:"balance-operation-grid",children:[e.jsx("span",{children:l.customerDetails||"-"}),e.jsx("span",{className:"balance-operation-cycle",children:l.invoiceNumber||"-"}),e.jsx("span",{className:"balance-operation-amount",children:ae(l.invoiceValue)})]})]},`${l.id||l.invoiceNumber||"detail"}-${Z}`)):e.jsx("div",{className:"balance-operation-row",children:s?se(s):"لا تفاصيل"}),e.jsxs("div",{className:"balance-operation-total",children:[e.jsx("span",{children:"المجموع"}),e.jsx("span",{children:ae(ce(s))})]})]})]})}),e.jsx(ze,{payOrInv:f,isOpen:U,onClose:w,onSubmit:O})]})}export{lt as default};
