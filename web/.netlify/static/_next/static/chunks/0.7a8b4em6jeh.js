(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,996014,e=>{"use strict";var t=e.i(554858);async function r(){let e=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/notebook/list"),{cache:"no-store"});if(!e.ok)throw Error(`Request failed: ${e.status}`);return(await e.json()).notebooks??[]}async function a(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/notebook/${e}`),{cache:"no-store"});if(!r.ok)throw Error(`Request failed: ${r.status}`);return await r.json()}async function o(e){let r=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/notebook/create"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e.name,description:e.description??"",color:e.color??"#6366F1",icon:e.icon??"book"})});if(!r.ok)throw Error(`Request failed: ${r.status}`);return(await r.json()).notebook}async function n(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/notebook/${e}`),{method:"DELETE"});if(!r.ok)throw Error(`Request failed: ${r.status}`)}async function i(e){if(!e.ok)throw Error(`Request failed: ${e.status}`);return e.json()}async function s(e={}){let r=new URLSearchParams;void 0!==e.category_id&&r.set("category_id",String(e.category_id)),void 0!==e.bookmarked&&r.set("bookmarked",String(e.bookmarked)),void 0!==e.is_correct&&r.set("is_correct",String(e.is_correct)),void 0!==e.limit&&r.set("limit",String(e.limit)),void 0!==e.offset&&r.set("offset",String(e.offset));let a=r.toString();return i(await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries${a?`?${a}`:""}`),{cache:"no-store"}))}async function l(e,r,a){let o=new URLSearchParams({session_id:e,question_id:r,missing_ok:"true"});a&&o.set("turn_id",a);let n=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries/lookup/by-question?${o}`));return 204===n.status||404===n.status?null:i(n)}async function d(e,r){let a=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries/${e}`),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});await i(a)}async function c(e){return i(await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/question-notebook/entries/upsert"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,options:e.options||{},explanation:e.explanation||"",difficulty:e.difficulty||""})}))}async function u(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries/${e}`),{method:"DELETE"});await i(r)}async function p(e,r){let a=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries/${e}/categories`),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category_id:r})});await i(a)}async function m(e,r){let a=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/entries/${e}/categories/${r}`),{method:"DELETE"});await i(a)}async function f(){return i(await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/question-notebook/categories"),{cache:"no-store"}))}async function h(e){return i(await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/question-notebook/categories"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e})}))}async function y(e,r){let a=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/categories/${e}`),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:r})});await i(a)}async function b(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/question-notebook/categories/${e}`),{method:"DELETE"});await i(r)}e.s(["addEntryToCategory",0,p,"createCategory",0,h,"createNotebook",0,o,"deleteCategory",0,b,"deleteNotebook",0,n,"deleteNotebookEntry",0,u,"getNotebook",0,a,"listCategories",0,f,"listNotebookEntries",0,s,"listNotebooks",0,r,"lookupNotebookEntry",0,l,"removeEntryFromCategory",0,m,"renameCategory",0,y,"updateNotebookEntry",0,d,"upsertNotebookEntry",0,c])},270902,e=>{"use strict";var t=e.i(843476),r=e.i(271645);let a='a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';e.s(["default",0,function({open:e,onClose:o,children:n,labelledBy:i,ariaLabel:s,zIndex:l=85,align:d="center",className:c,backdropClass:u="bg-[var(--overlay)]"}){let p=(0,r.useRef)(null),m=(0,r.useRef)(null);(0,r.useEffect)(()=>{e&&(m.current=document.activeElement??null)},[e]),(0,r.useEffect)(()=>{if(!e)return;let t=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=t}},[e]),(0,r.useEffect)(()=>{if(!e)return;let t=window.requestAnimationFrame(()=>{let e=p.current;if(!e)return;let t=e.querySelector("[data-autofocus]")??e.querySelector(a);t?.focus()});return()=>window.cancelAnimationFrame(t)},[e]),(0,r.useEffect)(()=>{if(e)return;let t=m.current;t&&document.contains(t)&&t.focus(),m.current=null},[e]);let f=(0,r.useCallback)(e=>{if("Escape"===e.key){e.stopPropagation(),o();return}if("Tab"!==e.key)return;let t=p.current;if(!t)return;let r=Array.from(t.querySelectorAll(a)).filter(e=>!e.hasAttribute("data-focus-skip"));if(0===r.length)return;let n=r[0],i=r[r.length-1],s=document.activeElement;e.shiftKey&&s===n?(e.preventDefault(),i.focus()):e.shiftKey||s!==i||(e.preventDefault(),n.focus())},[o]),h=(0,r.useCallback)(e=>{e.target===e.currentTarget&&o()},[o]);return e?(0,t.jsx)("div",{onMouseDown:h,className:`fixed inset-0 flex ${u} ${"center"===d?"items-center justify-center":"items-start"} ${c??""}`,style:{zIndex:l},children:(0,t.jsx)("div",{ref:p,role:"dialog","aria-modal":"true","aria-labelledby":i,"aria-label":i?void 0:s,onKeyDown:f,onMouseDown:e=>e.stopPropagation(),children:n})}):null}])},908821,e=>{"use strict";let t=(0,e.i(475254).default)("wand-sparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);e.s(["default",0,t])},138399,e=>{"use strict";let t=(0,e.i(475254).default)("braces",[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]]);e.s(["Braces",0,t],138399)},440160,e=>{"use strict";let t=(0,e.i(475254).default)("download",[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]);e.s(["Download",0,t],440160)},373375,e=>{"use strict";let t=(0,e.i(475254).default)("chevron-left",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);e.s(["ChevronLeft",0,t],373375)},178583,e=>{"use strict";let t=(0,e.i(475254).default)("file-text",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);e.s(["FileText",0,t],178583)},342531,e=>{"use strict";let t=(0,e.i(475254).default)("notebook-pen",[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"re6nr2"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"pqwjuv"}]]);e.s(["NotebookPen",0,t],342531)},531278,e=>{"use strict";let t=(0,e.i(475254).default)("loader-circle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);e.s(["Loader2",0,t],531278)},667585,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"BailoutToCSR",{enumerable:!0,get:function(){return o}});let a=e.r(132061);function o({reason:e,children:t}){if("u"<typeof window)throw Object.defineProperty(new a.BailoutToCSRError(e),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return t}},309885,(e,t,r)=>{"use strict";function a(e){return e.split("/").map(e=>encodeURIComponent(e)).join("/")}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"encodeURIPath",{enumerable:!0,get:function(){return a}})},652157,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"PreloadChunks",{enumerable:!0,get:function(){return l}});let a=e.r(843476),o=e.r(174080),n=e.r(563599),i=e.r(309885),s=e.r(543369);function l({moduleIds:e}){if("u">typeof window)return null;let t=n.workAsyncStorage.getStore();if(void 0===t)return null;let r=[];if(t.reactLoadableManifest&&e){let a=t.reactLoadableManifest;for(let t of e){if(!a[t])continue;let e=a[t].files;r.push(...e)}}if(0===r.length)return null;let d=(0,s.getAssetTokenQuery)();return(0,a.jsx)(a.Fragment,{children:r.map(e=>{let r=`${t.assetPrefix}/_next/${(0,i.encodeURIPath)(e)}${d}`;return e.endsWith(".css")?(0,a.jsx)("link",{precedence:"dynamic",href:r,rel:"stylesheet",as:"style",nonce:t.nonce},e):((0,o.preload)(r,{as:"script",fetchPriority:"low",nonce:t.nonce}),null)})})}},869093,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return d}});let a=e.r(843476),o=e.r(271645),n=e.r(667585),i=e.r(652157);function s(e){return{default:e&&"default"in e?e.default:e}}let l={loader:()=>Promise.resolve(s(()=>null)),loading:null,ssr:!0},d=function(e){let t={...l,...e},r=(0,o.lazy)(()=>t.loader().then(s)),d=t.loading;function c(e){let s=d?(0,a.jsx)(d,{isLoading:!0,pastDelay:!0,error:null}):null,l=!t.ssr||!!t.loading,c=l?o.Suspense:o.Fragment,u=t.ssr?(0,a.jsxs)(a.Fragment,{children:["u"<typeof window?(0,a.jsx)(i.PreloadChunks,{moduleIds:t.modules}):null,(0,a.jsx)(r,{...e})]}):(0,a.jsx)(n.BailoutToCSR,{reason:"next/dynamic",children:(0,a.jsx)(r,{...e})});return(0,a.jsx)(c,{...l?{fallback:s}:{},children:u})}return c.displayName="LoadableComponent",c}},770703,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return o}});let a=e.r(555682)._(e.r(869093));function o(e,t){let r={};"function"==typeof e&&(r.loader=e);let o={...r,...t};return(0,a.default)({...o,modules:o.loadableGenerated?.modules})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},463059,e=>{"use strict";let t=(0,e.i(475254).default)("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);e.s(["ChevronRight",0,t],463059)},640524,e=>{"use strict";let t=(0,e.i(475254).default)("workflow",[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]]);e.s(["Workflow",0,t],640524)},837647,e=>{"use strict";let t=(0,e.i(475254).default)("undo-2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);e.s(["Undo2",0,t],837647)},972520,e=>{"use strict";let t=(0,e.i(475254).default)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);e.s(["ArrowRight",0,t],972520)},997625,e=>{"use strict";let t=(0,e.i(475254).default)("code-xml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);e.s(["Code2",0,t],997625)},518597,e=>{"use strict";var t=e.i(554858),r=e.i(222368);let a="knowledge:",o=[".bmp",".gif",".jpeg",".jpg",".png",".tif",".tiff",".webp"],n=["image/bmp","image/gif","image/jpeg","image/png","image/tiff","image/webp"];async function i(e){return(0,r.withClientCache)(`${a}list`,async()=>{let e=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/knowledge/list"),{cache:"no-store"}),r=await e.json();return Array.isArray(r)?r:Array.isArray(r?.knowledge_bases)?r.knowledge_bases:[]},{force:e?.force})}async function s(e){return(0,r.withClientCache)(`${a}providers`,async()=>{let e=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/knowledge/rag-providers"),{cache:"no-store"}),r=await e.json();return Array.isArray(r?.providers)?r.providers:[]},{force:e?.force})}async function l(e){return(0,r.withClientCache)(`${a}upload-policy`,async()=>{var e;let r,a,i=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/knowledge/supported-file-types"),{cache:"no-store"});return e=await i.json(),r=Array.from(new Set([...Array.isArray(e?.extensions)?e.extensions:[],...o])).sort(),a=Array.from(new Set([..."string"==typeof e?.accept?e.accept.split(",").map(e=>e.trim()).filter(Boolean):[],...r,...n])).join(","),{extensions:r,accept:a,max_file_size_bytes:"number"==typeof e?.max_file_size_bytes?e.max_file_size_bytes:0x6400000,max_pdf_size_bytes:"number"==typeof e?.max_pdf_size_bytes?e.max_pdf_size_bytes:0x3200000}},{force:e?.force})}function d(){(0,r.invalidateClientCache)(a)}function c(e,t,r){return 404===t&&"not found"===e.trim().toLowerCase()?`${r} endpoint not found (404). The web UI may be newer than the backend API. If using Docker, pull and recreate the container, then retry.`:e}async function u(e,o){return(0,r.withClientCache)(`${a}files:${e}`,async()=>{let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/knowledge/${encodeURIComponent(e)}/files`),{cache:"no-store"});if(!r.ok)throw Error(c(await p(r,`Failed to list files (${r.status})`),r.status,"Knowledge file listing"));let a=await r.json();return Array.isArray(a?.files)?a.files:[]},{force:o?.force,ttlMs:15e3})}async function p(e,t){try{let t=await e.json();if(t?.detail)return String(t.detail)}catch{}return t}async function m(e){let r=new FormData;r.append("name",e.name),r.append("rag_provider",e.provider),e.files.forEach(e=>r.append("files",e));let a=await (0,t.apiFetch)((0,t.apiUrl)("/api/v1/knowledge/create"),{method:"POST",body:r});if(!a.ok)throw Error(await p(a,"Failed to create knowledge base"));return d(),await a.json()}async function f(e,r,a){let o=new FormData;r.forEach(e=>o.append("files",e)),a?.provider&&o.append("rag_provider",a.provider);let n=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/knowledge/${encodeURIComponent(e)}/upload`),{method:"POST",body:o});if(!n.ok)throw Error(await p(n,"Failed to upload files"));return d(),await n.json()}async function h(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/knowledge/default/${encodeURIComponent(e)}`),{method:"PUT"});if(!r.ok)throw Error(await p(r,"Failed to set default"));d()}async function y(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/knowledge/${encodeURIComponent(e)}/reindex`),{method:"POST"});if(!r.ok)throw Error(c(await p(r,`Re-index failed (${r.status})`),r.status,"Knowledge re-index"));return d(),await r.json()}async function b(e){let r=await (0,t.apiFetch)((0,t.apiUrl)(`/api/v1/knowledge/${encodeURIComponent(e)}`),{method:"DELETE"});if(!r.ok)throw Error(await p(r,`Delete failed (${r.status})`));d()}e.s(["createKnowledgeBase",0,m,"deleteKnowledgeBase",0,b,"getKnowledgeUploadPolicy",0,l,"invalidateKnowledgeCaches",0,d,"knowledgeBaseFilePath",0,function(e,t){return`/api/v1/knowledge/${encodeURIComponent(e)}/files/${t.split("/").map(encodeURIComponent).join("/")}`},"listKnowledgeBaseFiles",0,u,"listKnowledgeBases",0,i,"listRagProviders",0,s,"reindexKnowledgeBase",0,y,"setDefaultKnowledgeBase",0,h,"uploadKnowledgeBaseFiles",0,f])},473708,e=>{"use strict";let t=(0,e.i(475254).default)("image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);e.s(["Image",0,t],473708)},564123,172136,421872,e=>{"use strict";var t=e.i(554858);let r="/api/v1/co_writer";async function a(e){if(!e.ok){let t=await e.text().catch(()=>"");throw Error(`Request failed (${e.status}): ${t||e.statusText}`)}return e.json()}async function o(){let e=await (0,t.apiFetch)((0,t.apiUrl)(`${r}/documents`),{cache:"no-store"}),o=await a(e);return Array.isArray(o?.documents)?o.documents:[]}async function n(e){return a(await (0,t.apiFetch)((0,t.apiUrl)(`${r}/documents`),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:e?.title??null,content:e?.content??""})}))}async function i(e){return a(await (0,t.apiFetch)((0,t.apiUrl)(`${r}/documents/${encodeURIComponent(e)}`),{cache:"no-store"}))}async function s(e,o){return a(await (0,t.apiFetch)((0,t.apiUrl)(`${r}/documents/${encodeURIComponent(e)}`),{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:o.title??null,content:o.content??null})}))}async function l(e){let o=await (0,t.apiFetch)((0,t.apiUrl)(`${r}/documents/${encodeURIComponent(e)}`),{method:"DELETE"}),n=await a(o);return!!n?.deleted}e.s(["createCoWriterDocument",0,n,"deleteCoWriterDocument",0,l,"getCoWriterDocument",0,i,"listCoWriterDocuments",0,o,"updateCoWriterDocument",0,s],564123),e.s(["notifyCoWriterChanged",0,function(){let e=window;e&&e.dispatchEvent(new Event("co-writer:changed"))}],172136);let d=`# DeepTutor Co-Writer

> DeepTutor's built-in writing canvas for notes, reports, tutorials, and AI-assisted drafts.

### Features

- Support Standard Markdown / CommonMark / GFM for everyday writing
- Real-time preview for headings, tables, code, math, flowchart, and sequence diagrams
- AI editing workflows for rewrite, shorten, and expand
- HTML tag decoding for tags like <sub>, <sup>, <abbr>, and <mark>
- A practical starter draft for DeepTutor product docs and learning content

## Table of Contents

[TOCM]

[TOC]

#DeepTutor Mission
##DeepTutor Product Surface
###DeepTutor Learning Experience
####DeepTutor Co-Writer
#####DeepTutor Knowledge Layer
######DeepTutor Agent Runtime

#DeepTutor Docs [Project Overview](#deeptutor-mission "Jump to project overview")
##DeepTutor Authoring [Co-Writer Section](#deeptutor-co-writer "Jump to co-writer section")
###DeepTutor Research [Learning Note](#deeptutor-learning-note "Jump to learning note")

## Headers (Underline)

DeepTutor Learning Note
=============

DeepTutor Study Outline
-------------

### Characters

----

~~Deprecated behavior~~ <s>Legacy formatting path</s>
*Italic* _Italic_
**Emphasis** __Emphasis__
***Emphasis Italic*** ___Emphasis Italic___

Superscript: X<sub>2</sub>, Subscript: O<sup>2</sup>

**Abbreviation(link HTML abbr tag)**

The <abbr title="Large Language Model">LLM</abbr> layer powers DeepTutor while the <abbr title="Retrieval Augmented Generation">RAG</abbr> layer provides grounded knowledge support.

### Blockquotes

> DeepTutor helps students turn questions into structured understanding.
>
> "Learn deeply, write clearly.", [DeepTutor](#deeptutor-co-writer)

### Links

[DeepTutor Overview](#deeptutor-mission)

[DeepTutor Co-Writer](#deeptutor-co-writer "co-writer section")

[DeepTutor Runtime](#deeptutor-agent-runtime)

[Reference link][deeptutor-doc]

[deeptutor-doc]: #deeptutor-learning-note

### Code Blocks

#### Inline code

\`deeptutor chat --once "Summarize this section"\`

#### Code Blocks (Indented style)

    from deeptutor.runtime.orchestrator import ChatOrchestrator
    orchestrator = ChatOrchestrator()
    print("DeepTutor is ready.")

#### Python

\`\`\`python
from deeptutor.runtime.orchestrator import ChatOrchestrator
from deeptutor.core.context import UnifiedContext


async def run_demo() -> str:
    orchestrator = ChatOrchestrator()
    context = UnifiedContext(
        user_query="Explain Newton's second law",
        capability="chat",
    )
    result = await orchestrator.run(context)
    return result.get("response", "")
\`\`\`

#### JSON config

\`\`\`json
{
  "app_name": "DeepTutor",
  "default_capability": "chat",
  "enabled_tools": ["rag", "web_search", "code_execution", "reason"],
  "ui": {
    "co_writer_template": true
  }
}
\`\`\`

#### HTML code

\`\`\`html
<section class="deeptutor-card">
  <h1>DeepTutor</h1>
  <p>Write, revise, and organize learning content with AI.</p>
</section>
\`\`\`

### Images

![](/logo-ver2.png)

> DeepTutor brand mark used inside the co-writer template.

### Lists

- DeepTutor Chat
- DeepTutor Co-Writer
- DeepTutor Research

1. Draft a concept note
2. Ask AI to refine it
3. Export the polished markdown

### Tables

Feature       | Description
------------- | -------------
Co-Writer     | Draft and refine Markdown content
Chat          | Ask questions and iterate ideas
Research      | Build structured multi-step reports

| Capability    | Primary Use Case                     |
| ------------- | ------------------------------------ |
| \`chat\`       | General tutoring and guidance        |
| \`deep_solve\` | Structured problem solving           |
| \`deep_question\` | Question generation and validation |

### Markdown extras

- [x] Draft a DeepTutor product note
- [x] Add references and structure
- [ ] Polish the final explanation
  - [ ] Check headings
  - [ ] Check citations

### TeX (LaTeX)

$$ E=mc^2 $$

Inline $$E=mc^2$$ appears in physics notes, and Inline $$a^2+b^2=c^2$$ appears in geometry notes.

$$(sqrt{3x-1}+(1+x)^2)$$

$$ sin(alpha)^{	heta}=sum_{i=0}^{n}(x^i + cos(f))$$

### FlowChart

\`\`\`flow
st=>start: Student asks a question
op=>operation: DeepTutor analyzes intent
cond=>condition: Need deep workflow?
chat=>operation: Answer with chat capability
solve=>operation: Route to deep solve
e=>end: Return structured response

st->op->cond
cond(no)->chat
cond(yes)->solve
chat->e
solve->e
\`\`\`

### Sequence Diagram

\`\`\`seq
Student->DeepTutor: Ask for help
DeepTutor->KnowledgeBase: Load context
Note right of DeepTutor: Collect memory
and relevant knowledge
DeepTutor-->Student: Return guided response
Student->>DeepTutor: Request rewrite in co-writer
\`\`\`

### End
`;e.s(["CO_WRITER_SAMPLE_TEMPLATE",0,d],421872)},252890,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(643531),o=e.i(531278),n=e.i(686311),i=e.i(342531),s=e.i(283086);let l=(0,e.i(475254).default)("user",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);var d=e.i(37727);e.i(785269);var c=e.i(322831),u=e.i(270902),p=e.i(554858),m=e.i(996014);function f(e,t){let r=e.find(e=>"user"===e.role),a=r?.content.trim();return a?a.slice(0,80):t}e.s(["default",0,function({open:e,payload:h,messages:y,onClose:b,onSaved:g}){let{t:v}=(0,c.useTranslation)(),[x,w]=(0,r.useState)([]),[k,j]=(0,r.useState)([]),[C,_]=(0,r.useState)(""),[T,N]=(0,r.useState)(!1),[S,$]=(0,r.useState)(""),[E,D]=(0,r.useState)(!1),[M,U]=(0,r.useState)(!1),[F,A]=(0,r.useState)(""),[P,R]=(0,r.useState)(new Set),O=(0,r.useRef)(null),q=Array.isArray(y)&&y.length>0;(0,r.useEffect)(()=>{e?($(""),A(""),j([]),N(!1),q&&y?(R(new Set(y.map((e,t)=>t))),_(f(y,h?.title||""))):(R(new Set),_(h?.title||"")),U(!0),(async()=>{try{let e=await (0,m.listNotebooks)();w(e)}catch{w([])}finally{U(!1)}})()):O.current?.abort()},[e,h,y,q]);let L=(0,r.useMemo)(()=>q&&y?Array.from(P).sort((e,t)=>e-t).map(e=>y[e]).filter(e=>!!e):[],[q,y,P]);(0,r.useEffect)(()=>{e&&q&&!T&&_(f(L,h?.title||""))},[e,q,T,L,h?.title]);let I=(0,r.useMemo)(()=>q?L.map(e=>{let t="user"===e.role?"User":"assistant"===e.role?"Assistant":"System";return`## ${t}
${e.content}`}).join("\n\n"):h?.output||"",[q,L,h?.output]),z=(0,r.useMemo)(()=>q?L.filter(e=>"user"===e.role).map(e=>e.content).join("\n\n"):h?.userQuery||"",[q,L,h?.userQuery]),B=(0,r.useMemo)(()=>!!(h&&C.trim()&&k.length>0&&I.trim()&&(!q||L.length>0)),[h,C,k.length,I,q,L.length]),K=e=>{y&&R(new Set(function(e,t){if(0===e.length||t<=0)return[];let r=[];if(e.forEach((e,t)=>{"user"===e.role&&r.push(t)}),0===r.length)return e.map((e,t)=>t);let a=Math.max(0,r.length-t),o=r[a],n=[];for(let t=o;t<e.length;t+=1)n.push(t);return n}(y,e)))},W=async()=>{if(!h||!B)return;O.current?.abort();let e=new AbortController;O.current=e,D(!0),A(""),$("");let t={...h.metadata||{}};q&&y&&(t.message_count=L.length,t.total_message_count=y.length,t.selected_message_indexes=Array.from(P).sort((e,t)=>e-t));try{let r=await (0,p.apiFetch)((0,p.apiUrl)("/api/v1/notebook/add_record_with_summary"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({notebook_ids:k,record_type:h.recordType,title:C.trim(),user_query:z,output:I,metadata:t,kb_name:h.kbName||null}),signal:e.signal});if(!r.ok||!r.body)throw Error(v("Failed to save to notebook."));let a=r.body.getReader(),o=new TextDecoder,n="",i="";for(;;){let{done:e,value:t}=await a.read();if(e)break;let r=(n+=o.decode(t,{stream:!0})).lastIndexOf("\n\n");if(-1===r)continue;let s=n.slice(0,r+2);for(let e of(n=n.slice(r+2),function(e){let t=[],r=e.split("\n\n");for(let e=0;e<r.length-1;e+=1){let a=r[e].split("\n").map(e=>e.trim()).filter(Boolean).find(e=>e.startsWith("data:"));if(a)try{let e=JSON.parse(a.slice(5).trim());t.push({payload:e})}catch{continue}}return t}(s))){let t=String(e.payload.type||"");if("summary_chunk"===t){let t=String(e.payload.content||"");i+=t,$(i)}else if("error"===t)throw Error(String(e.payload.detail||v("Failed to save to notebook.")));else if("result"===t){let t=String(e.payload.summary||i);$(t),g?.({summary:t}),D(!1),b();return}}}throw Error(v("Notebook save stream ended unexpectedly."))}catch(t){if(e.signal.aborted)return;A(t instanceof Error?t.message:v("Failed to save to notebook.")),D(!1)}},H=e&&!!h,J=y?.length??0,G=P.size;return(0,t.jsx)(u.default,{open:H,onClose:b,labelledBy:"save-to-notebook-title",zIndex:80,className:"p-4 backdrop-blur-md",backdropClass:"bg-[var(--background)]/65",children:(0,t.jsxs)("div",{className:"surface-card flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[0_22px_70px_rgba(0,0,0,0.18)]",children:[(0,t.jsxs)("div",{className:"flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4",children:[(0,t.jsxs)("div",{className:"min-w-0",children:[(0,t.jsx)("div",{className:"mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]",children:v("Notebook Output")}),(0,t.jsx)("h2",{id:"save-to-notebook-title",className:"text-lg font-semibold text-[var(--foreground)]",children:v("Save to Notebook")}),(0,t.jsx)("p",{className:"mt-0.5 text-sm text-[var(--muted-foreground)]",children:q?v("Choose which messages to include, pick one or more notebooks, and a summary will be generated automatically."):v("Select one or more notebooks. A summary will be generated automatically.")})]}),(0,t.jsx)("button",{onClick:b,className:"rounded-lg p-2 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]","aria-label":v("Close"),children:(0,t.jsx)(d.X,{className:"h-4 w-4"})})]}),(0,t.jsxs)("div",{className:"flex-1 space-y-5 overflow-y-auto bg-[var(--background)]/40 px-5 py-5",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-2 block text-sm font-medium text-[var(--foreground)]",children:v("Title")}),(0,t.jsx)("input",{value:C,onChange:e=>{_(e.target.value),N(!0)},className:"w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)]/60 focus:ring-2 focus:ring-[var(--primary)]/15"})]}),q&&y&&(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{className:"mb-2 flex items-center justify-between gap-2",children:[(0,t.jsx)("label",{className:"block text-sm font-medium text-[var(--foreground)]",children:v("Messages to include")}),(0,t.jsx)("span",{className:"text-xs text-[var(--muted-foreground)]",children:v("{{selected}} of {{total}} selected",{selected:G,total:J})})]}),(0,t.jsxs)("div",{className:"mb-2 flex flex-wrap items-center gap-1.5",children:[(0,t.jsx)("button",{type:"button",onClick:()=>{y&&R(new Set(y.map((e,t)=>t)))},disabled:J>0&&G===J,className:"rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/40 hover:text-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-50",children:v("Select all")}),(0,t.jsx)("button",{type:"button",onClick:()=>{R(new Set)},disabled:0===G,className:"rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/40 hover:text-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-50",children:v("Clear")}),(0,t.jsx)("button",{type:"button",onClick:()=>K(1),className:"rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/40 hover:text-[var(--foreground)]",children:v("Last turn")}),(0,t.jsx)("button",{type:"button",onClick:()=>K(3),className:"rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/40 hover:text-[var(--foreground)]",children:v("Last 3 turns")})]}),(0,t.jsx)("div",{className:"max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card)] p-2",children:y.map((e,r)=>{var o;let i=P.has(r),d="user"===e.role?l:"assistant"===e.role?s.Sparkles:n.MessageSquare,c=e.content.replace(/\s+/g," ").trim(),u=0===c.length;return(0,t.jsxs)("button",{type:"button",onClick:()=>{R(e=>{let t=new Set(e);return t.has(r)?t.delete(r):t.add(r),t})},className:`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left transition ${i?"border-[var(--primary)]/40 bg-[var(--primary)]/8":"border-transparent hover:border-[var(--border)] hover:bg-[var(--muted)]/40"}`,children:[(0,t.jsx)("span",{className:`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-colors ${i?"border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]":"border-[var(--border)] text-transparent"}`,children:(0,t.jsx)(a.Check,{className:"h-3 w-3"})}),(0,t.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,t.jsxs)("div",{className:"mb-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]",children:[(0,t.jsx)(d,{className:"h-3 w-3"}),(0,t.jsx)("span",{children:v("user"===(o=e.role)?"User":"assistant"===o?"Assistant":"System")}),(0,t.jsx)("span",{className:"text-[var(--muted-foreground)]/60",children:"·"}),(0,t.jsxs)("span",{children:["#",r+1]})]}),(0,t.jsx)("p",{className:`line-clamp-2 text-xs leading-5 ${u?"italic text-[var(--muted-foreground)]/70":"text-[var(--foreground)]/85"}`,children:u?v("(empty message)"):c})]})]},r)})})]}),(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{className:"mb-2 flex items-center justify-between",children:[(0,t.jsx)("label",{className:"block text-sm font-medium text-[var(--foreground)]",children:v("Notebooks")}),k.length>0&&(0,t.jsxs)("span",{className:"text-xs text-[var(--muted-foreground)]",children:[k.length," ",v("selected")]})]}),(0,t.jsx)("div",{className:"max-h-64 space-y-2 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card)] p-2",children:M?(0,t.jsx)("div",{className:"flex items-center justify-center px-3 py-8",children:(0,t.jsx)(o.Loader2,{className:"h-4 w-4 animate-spin text-[var(--muted-foreground)]"})}):0===x.length?(0,t.jsxs)("div",{className:"flex flex-col items-center gap-2 px-3 py-6 text-center text-sm text-[var(--muted-foreground)]",children:[(0,t.jsx)(i.NotebookPen,{className:"h-5 w-5 text-[var(--muted-foreground)]/60"}),(0,t.jsx)("span",{children:v("No notebooks found.")}),(0,t.jsx)("span",{className:"text-[11px] text-[var(--muted-foreground)]/80",children:v("Create one from the Knowledge → Notebooks page.")})]}):x.map(e=>{let r=k.includes(e.id);return(0,t.jsxs)("button",{onClick:()=>{var t;return t=e.id,void j(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])},className:`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition ${r?"border-[var(--primary)]/40 bg-[var(--primary)]/8":"border-transparent hover:border-[var(--border)] hover:bg-[var(--muted)]/40"}`,children:[(0,t.jsx)("div",{className:"mt-1 h-3 w-3 shrink-0 rounded-full",style:{backgroundColor:e.color||"var(--primary)"}}),(0,t.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,t.jsx)("div",{className:"text-sm font-medium text-[var(--foreground)]",children:e.name}),(0,t.jsx)("span",{className:`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors ${r?"border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]":"border-[var(--border)] text-transparent"}`,style:{width:18,height:18},children:(0,t.jsx)(a.Check,{className:"h-3 w-3"})})]}),e.description&&(0,t.jsx)("p",{className:"mt-1 line-clamp-2 text-xs text-[var(--muted-foreground)]",children:e.description}),(0,t.jsxs)("div",{className:"mt-1 text-[11px] text-[var(--muted-foreground)]/85",children:[e.record_count??0," ",v("records")]})]})]},e.id)})})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"mb-2 text-sm font-medium text-[var(--foreground)]",children:v("Summary preview")}),(0,t.jsx)("div",{className:"min-h-24 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm leading-6 text-[var(--foreground)]/85",children:S||(0,t.jsx)("span",{className:"text-[var(--muted-foreground)]",children:v("The generated summary will appear here during saving.")})})]}),F&&(0,t.jsx)("div",{className:"rounded-xl border border-[var(--destructive)]/30 bg-[var(--destructive)]/8 px-4 py-3 text-sm text-[var(--destructive)]",children:F})]}),(0,t.jsxs)("div",{className:"flex items-center justify-end gap-2 border-t border-[var(--border)] bg-[var(--card)] px-5 py-4",children:[(0,t.jsx)("button",{onClick:b,className:"rounded-xl px-4 py-2 text-sm text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]",children:v("Cancel")}),(0,t.jsxs)("button",{onClick:W,disabled:!B||E,className:"btn-primary inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",children:[E&&(0,t.jsx)(o.Loader2,{className:"h-4 w-4 animate-spin"}),v("Save")]})]})]})})}],252890)},601742,e=>{e.v(t=>Promise.all(["static/chunks/02d_ud0g0e~0r.js","static/chunks/0lpkz.gejbk~s.js","static/chunks/0iw_rwau1u6v3.js"].map(t=>e.l(t))).then(()=>t(468366)))}]);