window.__ModuleLoader__.load({
  id: "dsh-session-cal",
  factory: function (require) {
"use strict";var __scModule=(()=>{var Vs=Object.create;var zt=Object.defineProperty;var Xs=Object.getOwnPropertyDescriptor;var Js=Object.getOwnPropertyNames;var Qs=Object.getPrototypeOf,Zs=Object.prototype.hasOwnProperty;var Ye=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Rs=(e,t)=>{for(var n in t)zt(e,n,{get:t[n],enumerable:!0})},Rn=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Js(t))!Zs.call(e,a)&&a!==n&&zt(e,a,{get:()=>t[a],enumerable:!(o=Xs(t,a))||o.enumerable});return e};var Ve=(e,t,n)=>(n=e!=null?Vs(Qs(e)):{},Rn(t||!e||!e.__esModule?zt(n,"default",{value:e,enumerable:!0}):n,e)),eo=e=>Rn(zt({},"__esModule",{value:!0}),e);var Lo={};Rs(Lo,{default:()=>Ao});var Z=Ve(Ye("react"),1);function Ht(e){let t=String(e||"").trim().toLowerCase();return t.startsWith("en")?"en":(t.startsWith("zh"),"zh")}var Kt=Object.freeze({zh:Object.freeze({teal:"\u677E\u7EFF",ochre:"\u6696\u8D6D",indigo:"\u9752\u9EDB",terracotta:"\u8D64\u9676",moss:"\u82D4\u7EFF",plum:"\u7EDB\u7D2B",umber:"\u8336\u8910",steel:"\u94C5\u84DD"}),en:Object.freeze({teal:"Teal",ochre:"Ochre",indigo:"Indigo",terracotta:"Terracotta",moss:"Moss",plum:"Plum",umber:"Umber",steel:"Steel"})}),Ee={zh:{pluginTitle:"\u4F1A\u8BDD\u65E5\u7A0B",settingsTitle:"\u4F1A\u8BDD\u65E5\u7A0B",today:"\u4ECA\u5929",prevPeriod:"\u4E0A\u4E00\u5468\u671F",nextPeriod:"\u4E0B\u4E00\u5468\u671F",prevMonth:"\u4E0A\u4E2A\u6708",nextMonth:"\u4E0B\u4E2A\u6708",expandSidebar:"\u5C55\u5F00\u65E5\u5386\u4FA7\u680F",collapseSidebar:"\u6536\u8D77\u65E5\u5386\u4FA7\u680F",netLabel:"\u51C0\u6295\u5165",netTooltipSimple:"\u51C0\u6295\u5165 {net}",netTooltipParallel:"\u51C0\u6295\u5165 {net} \xB7 \u7D2F\u8BA1 {raw} \xB7 \u5E76\u884C +{overlap}",syncingShort:"\u540C\u6B65\u4E2D\u2026",syncingProgress:"\u540C\u6B65\u4E2D {synced}/{total}",syncBannerFull:"\u6B63\u5728\u5EFA\u7ACB\u65E5\u7A0B\u7D22\u5F15\uFF08{synced}/{total}\uFF09\u2026 \u9996\u6B21\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\u53EF\u80FD\u9700\u6570\u79D2\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u5237\u65B0",syncBannerLoading:"\u6B63\u5728\u52A0\u8F7D\u65E5\u7A0B\u2026",spanDay:"\u65E5",span3Day:"\u4E09\u5929",spanWeek:"\u5468",searchPlaceholder:"\u641C\u7D22\u7528\u6237\u6D88\u606F\u3001\u6807\u9898\u6216\u5DE5\u4F5C\u533A\u2026",options:"\u9009\u9879",optionsGapTitle:"\u9759\u9ED8\u5206\u6BB5\u95F4\u9694",optionsDisplayTitle:"\u663E\u793A\u4E0E\u8FC7\u6EE4",optIncludeArchived:"\u663E\u793A\u5DF2\u5F52\u6863\u4F1A\u8BDD",optHideShortBlocks:"\u9690\u85CF\u6781\u77ED\u5BF9\u8BDD\uFF081\u8F6E\u22642\u5206\uFF09",optShowTurnBadge:"\u5361\u7247\u663E\u793A\u8F6E\u6570\u5FBD\u7AE0",optIncludeSidechat:"\u5305\u542B\u987A\u4FBF\u95EE\uFF08Sidechat\uFF09",optIncludeSubagent:"\u5305\u542B\u5B50\u667A\u80FD\u4F53",optIncludeInternal:"\u5305\u542B\u5185\u90E8 Agent \u5DE5\u4F5C\u533A",optShowNight:"\u663E\u793A 00:00\u201324:00 \u5168\u5929",manageHiddenWorkspaces:"\u7BA1\u7406\u9690\u85CF\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u8FC7\u6EE4\u2026",nightBanner:"\u5F53\u524D\u89C6\u56FE\u6709 {count} \u6761\u591C\u95F4\u8BB0\u5F55\uFF0800:00\u201308:00 \u6216 20:00\u201324:00\uFF09",expand24h:"\u5C55\u5F00 24 \u5C0F\u65F6\u89C6\u56FE",loadErrorPrefix:"\u65E5\u7A0B\u52A0\u8F7D\u5931\u8D25\uFF1A",retry:"\u91CD\u8BD5",unavailableTitle:"\u4F1A\u8BDD\u65E5\u7A0B\u6682\u4E0D\u53EF\u7528",unavailableDesc:"Host \u4F1A\u8BDD\u65E5\u7A0B\u670D\u52A1\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u3002",dockAgenda:"\u6E05\u5355",dockFilter:"\u7B5B\u9009",granularityToMessage:"\u5207\u6362\u4E3A\u9010\u6761\u7528\u6237\u6D88\u606F\u663E\u793A",granularityToBlock:"\u5207\u6362\u4E3A\u6309\u65F6\u95F4\u5757\u805A\u5408\u663E\u793A",granularityBlockBadge:"\u5757",granularityMsgBadge:"\u6761",agendaEmptyDay:"\u65E0\u8BB0\u5F55",agendaNoMatch:"\u65E0\u5339\u914D\u8BB0\u5F55",filterWorkspaces:"\u5DE5\u4F5C\u533A",filterShowAll:"\u5168\u90E8",filterActiveOnly:"\u672C\u671F",filterSort:"\u6392\u5E8F",sortUpdatedAt:"\u6309\u6700\u8FD1\u6D3B\u8DC3",sortCreatedAt:"\u6309\u521B\u5EFA\u65F6\u95F4",sortName:"\u6309\u540D\u79F0",selectAll:"\u5168\u9009",deselectAll:"\u5168\u4E0D\u9009",soloAction:"\u4EC5\u770B",noActiveWorkspaces:"\u5F53\u524D\u65F6\u95F4\u7A97\u53E3\u5185\u65E0\u6D3B\u8DC3\u5DE5\u4F5C\u533A",changeSwatchTitle:"\u5207\u6362\u5DE5\u4F5C\u533A\u989C\u8272",msgCountUnit:"{count}\u6761",msgCountScrollOn:"{count}\u6761 \u2195",turnCountUnit:"{count}\u8F6E",unlockCardScrollTitle:"\u70B9\u51FB\u5207\u6362\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5168\u90E8 {count} \u6761\u6D88\u606F",lockCardScrollTitle:"\u70B9\u51FB\u6536\u8D77\u5757\u5185\u6EDA\u52A8",moreMessagesTall:"+ \u5176\u4F59 {count} \u6761\u6D88\u606F",moreMessagesShortTitle:"\u70B9\u51FB\u5207\u6362\u5230\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5176\u4F59 {count} \u6761\u6D88\u606F",foldedWakeupTooltip:"\u542B {count} \u6B21\u540E\u53F0\u5524\u9192\u5DF2\u81EA\u52A8\u6298\u53E0",foldedWakeupBadge:"+{count} \u5524\u9192",scheduledCronTag:"\u5B9A\u65F6",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} \u5206\u652F",forkSharedTitle:"\u6B64\u6BB5\u5386\u53F2\u4E0E\u5176\u4ED6 {count} \u4E2A\u5206\u652F\u5171\u4EAB\uFF0C\u5DF2\u6309\u6D3B\u8DC3\u4E3B\u7EBF\u4F18\u5148\u5F52\u5C5E\u5230\u672C\u4F1A\u8BDD",liveBadge:"\u8FDB\u884C\u4E2D",archivedBadge:"\u5DF2\u5F52\u6863",sidechatBadge:"\u987A\u4FBF\u95EE",subagentBadge:"\u5B50\u667A\u80FD\u4F53",internalBadge:"\u5185\u90E8",popoverMessagesHeader:"\u65F6\u95F4\u5757\u5185\u7528\u6237\u6D88\u606F\uFF08{count}\uFF09",popoverFilesHeader:"\u6D89\u53CA\u6587\u4EF6\uFF08{count}\uFF09",popoverLoading:"\u6B63\u5728\u52A0\u8F7D\u6D88\u606F\u8BE6\u60C5\u2026",popoverLoadError:"\u52A0\u8F7D\u8BE6\u60C5\u5931\u8D25",popoverNoMessages:"\u8BE5\u65F6\u95F4\u5757\u6682\u65E0\u7528\u6237\u6D88\u606F\u6587\u672C",popoverOpenChat:"\u5728\u5BF9\u8BDD\u9875\u6253\u5F00",popoverArchive:"\u5F52\u6863\u4F1A\u8BDD",popoverUnarchive:"\u53D6\u6D88\u5F52\u6863",popoverDraggingHint:"\u6309\u4F4F\u9876\u680F\u53EF\u62D6\u52A8",fileOpenSidebarTitle:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8\uFF08\u82E5\u4E0D\u53EF\u7528\u5C06\u7528\u7CFB\u7EDF\u6253\u5F00\uFF09",fileOpenOsTitle:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileCopyPathTitle:"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",fileCopiedToast:"\u5DF2\u590D\u5236\u8DEF\u5F84",fileMenuPreview:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8",fileMenuOpenOs:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileMenuCopyPath:"\u590D\u5236\u5B8C\u6574\u8DEF\u5F84",settingsSubtitle:"\u88AB\u6392\u9664\u7684\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u5173\u952E\u8BCD\u4F1A\u8BDD\u4E0D\u4F1A\u51FA\u73B0\u5728\u65E5\u7A0B\u3001\u8FC7\u6EE4\u5217\u8868\u548C\u51C0\u6295\u5165\u7EDF\u8BA1\u4E2D\uFF1B\u672A\u5F52\u5C5E\u4EFB\u4F55\u5DE5\u4F5C\u533A\u7684\u6E38\u79BB/\u540E\u53F0\u4F1A\u8BDD\u5DF2\u81EA\u52A8\u6392\u9664\u3002",settingsKnownTitle:"\u5DF2\u77E5\u5DE5\u4F5C\u533A\uFF08\u52FE\u9009\u4EE5\u6C38\u4E45\u9690\u85CF\uFF09",settingsNoKnownWorkspaces:"\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u7684\u5DE5\u4F5C\u533A",settingsHiddenByPrefixTag:"\u5DF2\u88AB\u8DEF\u5F84\u89C4\u5219\u9690\u85CF",settingsPrefixTitle:"\u6309\u76EE\u5F55\u8DEF\u5F84\u524D\u7F00\u6C38\u4E45\u9690\u85CF",settingsPrefixDesc:"\u5339\u914D\u8BE5\u76EE\u5F55\u53CA\u5176\u5168\u90E8\u5B50\u76EE\u5F55\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u4E0E\u659C\u6760\u65B9\u5411\uFF09\u3002",settingsPrefixPlaceholder:"\u4F8B\u5982\uFF1AD:\\scratch \u6216 /tmp/demos",settingsAddPrefix:"\u6DFB\u52A0\u89C4\u5219",settingsRemovePrefix:"\u79FB\u9664",settingsNoPrefixes:"\u6682\u65E0\u81EA\u5B9A\u4E49\u8DEF\u5F84\u524D\u7F00\u89C4\u5219",settingsKeywordTitle:"\u6309\u4F1A\u8BDD\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4",settingsKeywordDesc:"\u4F1A\u8BDD\u6807\u9898\u6216\u9996\u6761\u6D88\u606F\u5305\u542B\u4EFB\u4E00\u5173\u952E\u8BCD\u65F6\u6C38\u4E45\u9690\u85CF\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\uFF09\u3002",settingsKeywordPlaceholder:"\u4F8B\u5982\uFF1A\u6458\u8981\u5668\u3001\u6D4B\u8BD5\u3001\u9762\u5305\u673A",settingsAddKeyword:"\u6DFB\u52A0\u5173\u952E\u8BCD",settingsNoKeywords:"\u6682\u65E0\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4\u89C4\u5219",settingsInternalTitle:"\u5185\u90E8\u5DE5\u4F5C\u533A\u8FC7\u6EE4",settingsInternalToggle:"\u9ED8\u8BA4\u9690\u85CF\u63D2\u4EF6\u5185\u90E8\u5DE5\u4F5C\u533A\uFF08internal-workspace/* \u7B49\uFF09",settingsCacheTitle:"\u672C\u5730 SQLite \u6D3E\u751F\u7D22\u5F15\u7F13\u5B58",settingsCacheMeta:"\u5DF2\u7D22\u5F15 {sessions} \u4E2A\u4F1A\u8BDD \xB7 {turns} \u6761\u8F6E\u6B21 \xB7 {size}",settingsRebuildCache:"\u91CD\u5EFA\u7D22\u5F15\u7F13\u5B58",settingsRebuildingCache:"\u6B63\u5728\u91CD\u5EFA\u2026",settingsRebuildDone:"\u7F13\u5B58\u5DF2\u6E05\u7A7A\uFF0C\u5C06\u5728\u4E0B\u6B21\u67E5\u770B\u65E5\u7A0B\u65F6\u81EA\u52A8\u91CD\u5EFA\u3002",settingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",settingsClose:"\u5173\u95ED",modalCloseAria:"\u5173\u95ED\u8BBE\u7F6E\u7A97\u53E3",unitHour:"h",unitMin:"m",weekdayShort:["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],weekdayFull:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"]},en:{pluginTitle:"Session Calendar",settingsTitle:"Session Calendar",today:"Today",prevPeriod:"Previous period",nextPeriod:"Next period",prevMonth:"Previous month",nextMonth:"Next month",expandSidebar:"Expand calendar sidebar",collapseSidebar:"Collapse calendar sidebar",netLabel:"Net",netTooltipSimple:"Net duration {net}",netTooltipParallel:"Net {net} \xB7 Raw {raw} \xB7 Parallel +{overlap}",syncingShort:"Syncing\u2026",syncingProgress:"Syncing {synced}/{total}",syncBannerFull:"Indexing sessions ({synced}/{total})\u2026 Initial scan may take a few seconds and refreshes automatically.",syncBannerLoading:"Loading schedule\u2026",spanDay:"Day",span3Day:"3 Days",spanWeek:"Week",searchPlaceholder:"Search messages, titles, workspaces\u2026",options:"Options",optionsGapTitle:"Silent Gap Clustering",optionsDisplayTitle:"Display & Filters",optIncludeArchived:"Show archived sessions",optHideShortBlocks:"Hide short chats (1 turn \u22642m)",optShowTurnBadge:"Show turn count badge",optIncludeSidechat:"Include Sidechat",optIncludeSubagent:"Include subagents",optIncludeInternal:"Include internal agent workspaces",optShowNight:"Show full 00:00\u201324:00 day",manageHiddenWorkspaces:"Manage hidden workspaces & title filters\u2026",nightBanner:"{count} night item(s) outside 08:00\u201320:00 in this view",expand24h:"Show 24-hour view",loadErrorPrefix:"Failed to load schedule: ",retry:"Retry",unavailableTitle:"Session Calendar Unavailable",unavailableDesc:"The Host schedule service is not ready yet. Please retry shortly.",dockAgenda:"Agenda",dockFilter:"Filter",granularityToMessage:"Switch to per-message Agenda",granularityToBlock:"Switch to per-block Agenda",granularityBlockBadge:"Blk",granularityMsgBadge:"Msg",agendaEmptyDay:"No records",agendaNoMatch:"No matches",filterWorkspaces:"Workspaces",filterShowAll:"All",filterActiveOnly:"Active",filterSort:"Sort",sortUpdatedAt:"Recently active",sortCreatedAt:"Created time",sortName:"Name",selectAll:"All",deselectAll:"None",soloAction:"Only",noActiveWorkspaces:"No active workspaces in this window",changeSwatchTitle:"Pick workspace color",msgCountUnit:"{count}",msgCountScrollOn:"{count} \u2195",turnCountUnit:"{count}t",unlockCardScrollTitle:"Scroll inside card to view all {count} messages",lockCardScrollTitle:"Collapse in-card scroll",moreMessagesTall:"+ {count} more messages",moreMessagesShortTitle:"Click to scroll through {count} more messages",foldedWakeupTooltip:"{count} background wakeup(s) folded",foldedWakeupBadge:"+{count} auto",scheduledCronTag:"Cron",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} fork",forkSharedTitle:"Shared with {count} other fork(s); assigned to active mainline",liveBadge:"Live",archivedBadge:"Archived",sidechatBadge:"Sidechat",subagentBadge:"Subagent",internalBadge:"Internal",popoverMessagesHeader:"User messages in block ({count})",popoverFilesHeader:"Touched files ({count})",popoverLoading:"Loading details\u2026",popoverLoadError:"Failed to load details",popoverNoMessages:"No user prompt text in this time block",popoverOpenChat:"Open in Chat",popoverArchive:"Archive",popoverUnarchive:"Unarchive",popoverDraggingHint:"Drag header to move",fileOpenSidebarTitle:"Preview in session right sidebar (falls back to OS open)",fileOpenOsTitle:"Open with default system app",fileCopyPathTitle:"Copy file path",fileCopiedToast:"Copied path",fileMenuPreview:"Preview in right sidebar",fileMenuOpenOs:"Open in OS",fileMenuCopyPath:"Copy full path",settingsSubtitle:"Excluded workspaces and title-keyword matches never appear in the calendar, filters, or net duration. Detached non-workspace sessions are automatically excluded.",settingsKnownTitle:"Known Workspaces (check to permanently hide)",settingsNoKnownWorkspaces:"No registered workspaces detected yet",settingsHiddenByPrefixTag:"Hidden by path prefix",settingsPrefixTitle:"Hide by Directory Path Prefix",settingsPrefixDesc:"Matches the directory and all subdirectories (case- and slash-insensitive).",settingsPrefixPlaceholder:"e.g. D:\\scratch or /tmp/demos",settingsAddPrefix:"Add Rule",settingsRemovePrefix:"Remove",settingsNoPrefixes:"No custom path prefix rules",settingsKeywordTitle:"Filter by Session Title Keyword",settingsKeywordDesc:"Permanently hides sessions whose title or opening prompt contains any keyword (case-insensitive).",settingsKeywordPlaceholder:"e.g. summarizer, smoke test, scratch",settingsAddKeyword:"Add Keyword",settingsNoKeywords:"No title keyword rules",settingsInternalTitle:"Internal Workspace Filtering",settingsInternalToggle:"Hide plugin internal workspaces by default (internal-workspace/*)",settingsCacheTitle:"Local SQLite Derived Index Cache",settingsCacheMeta:"{sessions} sessions \xB7 {turns} turns \xB7 {size}",settingsRebuildCache:"Rebuild Index Cache",settingsRebuildingCache:"Rebuilding\u2026",settingsRebuildDone:"Index cache cleared. It will rebuild automatically on next schedule load.",settingsSaved:"Settings saved",settingsClose:"Close",modalCloseAria:"Close settings modal",unitHour:"h",unitMin:"m",weekdayShort:["S","M","T","W","T","F","S"],weekdayFull:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}};function pe(e){let t=Ee[e]||Ee.zh;return function(o,a){let u=String(t[o]??Ee.zh[o]??o);return a?u.replace(/\{(\w+)\}/g,(l,c)=>a[c]!=null?String(a[c]):`{${c}}`):u}}function es(e){let t=Math.max(0,Number(e)||0);return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}var to="/api/session-cal/rpc";function ts(e=to){return async function(n,o={}){let a=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,payload:o})}),u=null;try{u=await a.json()}catch{u=null}if(!a.ok){let l=u&&typeof u=="object"&&typeof u.error=="string"?String(u.error):`HTTP ${a.status}`;throw new Error(l)}return u}}function bt(e,t){if(!e||typeof e.get!="function")return null;try{return e.get(t)||null}catch{return null}}function vt(e,t){let n=String(e||"").trim();if(!n)return"";if(/^[a-zA-Z]:[\\/]/.test(n)||n.startsWith("\\\\")||n.startsWith("/"))return n;let o=String(t||"").trim().replace(/[\\/]+$/,"");if(!o)return n;let a=o.includes("\\")?"\\":"/",u=n.replace(/^\.[\\/]/,"").replace(/[\\/]+/g,a);return`${o}${a}${u}`}function no(e,t,n){let o=String(e||"").trim(),a=String(t||"").trim().replace(/\\/g,"/").replace(/^\.\//,""),u=String(n||"").trim().replace(/\\/g,"/").replace(/\/+$/,"");if(u){let c=a.toLowerCase(),f=u.toLowerCase();c===f?a="":c.startsWith(`${f}/`)&&(a=a.slice(u.length+1))}let l=a.split("/").filter(c=>c.length>0).map(c=>encodeURIComponent(c)).join("/");return`dsh-resource://file/session/${encodeURIComponent(o)}/${l}`}function _t(e,t){let n=String(t||"").trim();if(!n)return!1;let o=bt(e,"uiWorkspace");if(!o||typeof o.openSession!="function")return!1;try{return o.openSession(n),!0}catch{return!1}}function pn(e){if(typeof e=="string")return e.trim();if(e&&typeof e=="object"){let t=e;return String(t.sessionId||t.id||"").trim()}return""}function so(e,t,n=4e3){return!e||typeof e.getSnapshot!="function"?new Promise(o=>setTimeout(()=>o(!0),120)):pn(e.getSnapshot())===t?Promise.resolve(!0):typeof e.subscribe!="function"?new Promise(o=>setTimeout(()=>o(!0),180)):new Promise(o=>{let a=!1,u,l=f=>{if(!a){if(a=!0,clearTimeout(c),typeof u=="function")try{u()}catch{}o(f)}},c=setTimeout(()=>{l(pn(e.getSnapshot?.())===t)},n);try{u=e.subscribe(()=>{pn(e.getSnapshot?.())===t&&l(!0)})}catch{l(!1)}})}async function ns(e,t){let n=String(t.sessionId||"").trim(),o=vt(t.filePath,t.workspacePath),a=bt(e,"sidebarRight");if(n&&a&&typeof a.openResource=="function"&&_t(e,n)&&await so(a.mounted,n,t.waitTimeoutMs??4e3))try{let c=no(n,t.filePath,t.workspacePath);return await Promise.resolve(a.openResource(c)),{ok:!0,via:"sidebarRight"}}catch{}if(o&&typeof t.fallbackOpenPath=="function")try{return await t.fallbackOpenPath(o),{ok:!0,via:"hostOpenPath"}}catch{return{ok:!1,via:"none"}}return{ok:!1,via:"none"}}var r=Ve(Ye("react"),1);var $o=Object.freeze({"runtime-context":!0,"repeat-tool-reminder":!0,"goal-continuation":!0,"background-command-completed":!0,"team-member-completed":!0,"session-compaction":!0,"system-reminder":!0}),Fo=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0}),zo=Object.freeze({"agent-message":!0,cron:!0,schedule:!0,webhook:!0}),Ho=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0,"agent-message":!0}),Ko=Object.freeze({cron:!0,schedule:!0,webhook:!0});var He=Object.freeze(["teal","ochre","indigo","terracotta","moss","plum","umber","steel"]);var Go=Object.freeze([15,30,60]),Me=64,qt=42;var oo=6e4;function ss(e){let t=String(e||"").trim().toLowerCase(),n=2166136261;for(let a=0;a<t.length;a+=1)n^=t.charCodeAt(a),n=Math.imul(n,16777619);let o=(n>>>0)%He.length;return He[o]}function ro(e){return typeof e=="number"&&Number.isFinite(e)?Math.max(-840,Math.min(840,Math.round(e))):new Date().getTimezoneOffset()}function xt(e,t){let n=ro(t),o=new Date(e-n*oo),a=o.getUTCFullYear(),u=String(o.getUTCMonth()+1).padStart(2,"0"),l=String(o.getUTCDate()).padStart(2,"0");return`${a}-${u}-${l}`}function Xe(e){let t=Array.isArray(e)?e:[];if(t.length===0)return{netMinutes:0,rawMinutes:0,overlapMinutes:0};let n=new Map,o=0;for(let u of t){if(!u||!u.date)continue;let l=Math.max(0,Math.min(1440,Number(u.startMin)||0)),c=Math.max(l+1,Math.min(1440,Number(u.endMin)||l+1));o+=c-l;let f=n.get(u.date);f||(f=[],n.set(u.date,f)),f.push([l,c])}let a=0;for(let u of n.values()){u.sort((f,h)=>f[0]-h[0]||f[1]-h[1]);let l=u[0][0],c=u[0][1];for(let f=1;f<u.length;f+=1){let[h,S]=u[f];h<=c?S>c&&(c=S):(a+=c-l,l=h,c=S)}a+=c-l}return{netMinutes:Math.round(a),rawMinutes:Math.round(o),overlapMinutes:Math.max(0,Math.round(o-a))}}function gn(e,t={}){let n=Array.isArray(e)?e.slice():[];if(n.length===0)return[];let o=t.pxPerHour||Me,u=(t.minBlockPx||qt)/o*60,l=b=>Math.max(b.endMin,b.startMin+u);n.sort((b,p)=>b.startMin-p.startMin||l(p)-l(b)||b.id.localeCompare(p.id));let c=[],f=[n[0]],h=l(n[0]);for(let b=1;b<n.length;b+=1){let p=n[b];if(p.startMin<h){f.push(p);let X=l(p);X>h&&(h=X)}else c.push(f),f=[p],h=l(p)}c.push(f);let S=[];for(let b of c){let p=[],X=[];for(let E of b){let I=-1;for(let D=0;D<p.length;D+=1)if(p[D]<=E.startMin){I=D;break}I===-1?(I=p.length,p.push(l(E))):p[I]=l(E),X.push({block:E,col:I})}let G=Math.max(1,p.length);for(let E of X)S.push({...E.block,col:E.col,totalCols:G})}return S}var os=Object.freeze(He.map(e=>Object.freeze({key:e,cssVar:`--sc-ws-${e}`,bgVar:`--sc-ws-${e}-bg`})));function rs(e,t="zh"){return Kt[t]&&Kt[t][e]||Kt.zh[e]||e}function De(e,t){let n=String(e&&e.id||"");if(n&&t&&Object.prototype.hasOwnProperty.call(t,n)){let o=t[n];if(He.includes(o))return o}return e&&e.defaultSwatch&&He.includes(e.defaultSwatch)?e.defaultSwatch:ss(String(e&&(e.path||e.id)||""))}function be(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!t){let n=new Date;return new Date(n.getFullYear(),n.getMonth(),n.getDate())}return new Date(Number(t[1]),Number(t[2])-1,Number(t[3]))}function yt(e){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${o}`}function Je(e,t){let n=be(e);return n.setDate(n.getDate()+Math.trunc(Number(t)||0)),yt(n)}function fn(e,t){let n=be(e),o=be(t),a=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),u=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate());return Math.round((a-u)/864e5)}function io(e){let t=be(e),n=t.getDay(),o=n===0?-6:1-n;return t.setDate(t.getDate()+o),yt(t)}function Qe(e,t){let n=fn(e,t),o=Math.ceil(n/3);return Je(t,o*3)}function hn(e,t,n){let o=e||n||xt(Date.now());if(t==="day")return[o];if(t==="week"){let l=io(o);return Array.from({length:7},(c,f)=>Je(l,f))}let u=Qe(o,n||o);return[Je(u,-2),Je(u,-1),u]}function mn(e,t){let o=new Date(e,t,1).getDay(),a=o===0?6:o-1,u=new Date(e,t,1-a),l=[];for(let c=0;c<42;c+=1){let f=new Date(u.getFullYear(),u.getMonth(),u.getDate()+c),h=f.getDay();l.push({iso:yt(f),day:f.getDate(),inMonth:f.getMonth()===t&&f.getFullYear()===e,isWeekend:h===0||h===6})}return l}function bn(e,t,n=[]){let o=new Date(e,t,1),a=new Date(e,t+1,0),u=new Date(o.getFullYear(),o.getMonth(),o.getDate()-21),l=new Date(a.getFullYear(),a.getMonth(),a.getDate()+35),c=yt(u),f=yt(l);for(let b of n)b&&(b<c&&(c=b),b>f&&(f=b));let h=Math.min(180,Math.max(1,fn(f,c)+1)),S=[];for(let b=0;b<h;b+=1)S.push(Je(c,b));return S}function is(e,t,n){let o=bn(t,n,e),a=mn(t,n),u=o[0]||e[0]||xt(Date.now()),l=o[o.length-1]||e[e.length-1]||u,c=a[0].iso,f=a[a.length-1].iso,h=b=>be(b).getTime(),S=b=>{let p=be(b);return new Date(p.getFullYear(),p.getMonth(),p.getDate()+1).getTime()-1};return{rangeStartMs:h(u),rangeEndMs:S(l),monthStartMs:h(c),monthEndMs:S(f),tzOffsetMin:new Date().getTimezoneOffset()}}function at(e,t){let n=String(t||"").trim().toLowerCase();return n?`${e.userPreview||""}
${e.replyPreview||""}`.toLowerCase().includes(n):!0}function ao(e,t){let n=String(t||"").trim().toLowerCase();if(!n||`${e.title||""}
${e.sessionTitle||""}
${e.workspaceName||""}
${e.snippet||""}`.toLowerCase().includes(n))return!0;if(Array.isArray(e.messages)){for(let a of e.messages)if(at(a,n))return!0}return!1}function wt(e,t={}){let n=Array.isArray(e)?e:[],o=Array.isArray(t.visibleDates)?new Set(t.visibleDates):null,a=t.ignoreWorkspaceVisibility?null:t.visibleWorkspaces||null,u=t.includeArchived!==!1,l=t.hideShortBlocks===!0,c=String(t.query||"").trim();return n.filter(f=>!(!f||o&&!o.has(f.date)||!u&&f.archived||l&&!f.isLive&&(f.turnCount||0)<=1&&(f.durationMin||0)<=2||a&&f.workspaceId&&a[f.workspaceId]===!1||c&&!ao(f,c)))}function as(e,t={}){let n=wt(e,{...t,ignoreWorkspaceVisibility:!0}),o=new Set;for(let a of n)a.workspaceId&&o.add(a.workspaceId);return o}function cs(e,t="updatedAt",n="desc"){let o=Array.isArray(e)?e.slice():[],a=n==="asc"?1:-1;return o.sort((u,l)=>{if(t==="name"){let c=String(u.name||"").localeCompare(String(l.name||""),void 0,{sensitivity:"base"});if(c!==0)return c*a}else if(t==="createdAt"){let c=(Number(u.createdAt)||0)-(Number(l.createdAt)||0);if(c!==0)return c*a}else{let c=(Number(u.updatedAt)||0)-(Number(l.updatedAt)||0);if(c!==0)return c*a}return String(u.id||"").localeCompare(String(l.id||""))}),o}var co=392,lo=300,uo=420,Ie=10,Ke=12;function ls(e,t,n){let o=Number(t.left)||0,a=Number(t.top)||0,u=Math.max(320,Number(t.width)||(Number(t.right)||1e3)-o),l=Math.max(260,Number(t.height)||(Number(t.bottom)||680)-a),c=(Number(e.left)||o)-o,f=e.right!=null?Number(e.right)-o:c+(Number(e.width)||160),h=(Number(e.top)||a)-a,S=e.bottom!=null?Number(e.bottom)-a:h+(Number(e.height)||44),b=(h+S)/2,p=Math.min(co,u-Ke*2),X=Math.max(220,Math.min(540,l-Ke*2)),G=Math.min(uo,X),E=u-f-Ke,I=c-Ke,D="right",P=p,K=f+Ie;if(E>=p+Ie)D="right",P=p,K=f+Ie;else if(I>=p+Ie)D="left",P=p,K=c-P-Ie;else if(Math.max(E,I)>=lo+Ie)E>=I?(D="right",P=Math.min(p,Math.floor(E-Ie)),K=f+Ie):(D="left",P=Math.min(p,Math.floor(I-Ie)),K=c-P-Ie);else{D="center",P=p;let R=typeof n=="number"&&Number.isFinite(n)?n-o:u/2;K=Math.max(Ke,Math.min(u-P-Ke,R-P/2))}let A=b-G*.36;A=Math.max(Ke,Math.min(l-G-Ke,A));let B=Math.max(22,Math.min(G-22,b-A));return{left:Math.round(K),top:Math.round(A),width:Math.round(P),placement:D,caretTop:Math.round(B),maxHeight:Math.round(X)}}function vn(e,t,n){let o=Number(n.left)||0,a=Number(n.top)||0,u=Math.max(300,Number(n.width)||1e3),l=Math.max(240,Number(n.height)||680),c=290,f=98,h=e-o,S=t-a,b=h+14;b+c>u-10&&(b=Math.max(10,h-c-14));let p=S+14;return p+f>l-10&&(p=Math.max(10,S-f-12)),{left:Math.round(b),top:Math.round(p)}}function ie(e){let t=Math.max(0,Math.min(1440,Math.round(Number(e)||0))),n=Math.floor(t/60),o=t%60;return`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function Pe(e,t="zh"){let n=Math.max(0,Math.round(Number(e)||0));if(n===0)return"0m";let o=Math.floor(n/60),a=n%60;return o===0?`${a}m`:a===0?`${o}h`:`${o}h ${a}m`}function it(e,t="zh"){let n=be(e);return(Ee[t]||Ee.zh).weekdayFull[n.getDay()]||""}function ds(e,t="zh"){if(!Array.isArray(e)||e.length===0)return"";let n=be(e[0]),o=be(e[e.length-1]),a=n.getFullYear(),u=n.getMonth()+1,l=n.getDate(),c=o.getFullYear(),f=o.getMonth()+1,h=o.getDate();if(t==="en"){let S=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return e.length===1?`${S[u-1]} ${l}, ${a}`:a===c&&u===f?`${S[u-1]} ${l}\u2013${h}, ${a}`:a===c?`${S[u-1]} ${l} \u2013 ${S[f-1]} ${h}, ${a}`:`${S[u-1]} ${l}, ${a} \u2013 ${S[f-1]} ${h}, ${c}`}return e.length===1?`${a}\u5E74${u}\u6708${l}\u65E5`:a===c&&u===f?`${a}\u5E74${u}\u6708${l}\u65E5\u2013${h}\u65E5`:a===c?`${a}\u5E74${u}\u6708${l}\u65E5\u2013${f}\u6708${h}\u65E5`:`${a}\u5E74${u}\u6708${l}\u65E5\u2013${c}\u5E74${f}\u6708${h}\u65E5`}function us(e,t,n="zh"){return n==="en"?{month:["January","February","March","April","May","June","July","August","September","October","November","December"][t]||"",year:String(e)}:{month:`${t+1}\u6708`,year:`${e}\u5E74`}}function ps(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));return t?`${Number(t[2])}/${Number(t[3])}`:String(e||"")}function gs(e,t,n="zh"){let o=fn(e,t);return n==="en"?o===0?"Today":o===-1?"Yesterday":o===1?"Tomorrow":it(e,"en"):o===0?"\u4ECA\u5929":o===-1?"\u6628\u5929":o===1?"\u660E\u5929":it(e,"zh")}var m=Ve(Ye("react"),1);function $(e,t=14){let n={width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{display:"block",flex:"0 0 auto"}};switch(e){case"calendar":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"2.5"}),m.default.createElement("path",{d:"M3 9.5H21M8 2.8V6M16 2.8V6"}),m.default.createElement("path",{d:"M7.5 13.5H11.5M7.5 17H14.5"}));case"sidebar":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),m.default.createElement("path",{d:"M9 4V20"}));case"prev":return m.default.createElement("svg",{...n},m.default.createElement("polyline",{points:"15 18 9 12 15 6"}));case"next":return m.default.createElement("svg",{...n},m.default.createElement("polyline",{points:"9 18 15 12 9 6"}));case"search":return m.default.createElement("svg",{...n},m.default.createElement("circle",{cx:"11",cy:"11",r:"7"}),m.default.createElement("line",{x1:"20.5",y1:"20.5",x2:"16.2",y2:"16.2"}));case"sliders":return m.default.createElement("svg",{...n},m.default.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),m.default.createElement("line",{x1:"4",y1:"12",x2:"20",y2:"12"}),m.default.createElement("line",{x1:"4",y1:"18",x2:"20",y2:"18"}),m.default.createElement("circle",{cx:"9",cy:"6",r:"2",fill:"currentColor",stroke:"none"}),m.default.createElement("circle",{cx:"15",cy:"12",r:"2",fill:"currentColor",stroke:"none"}),m.default.createElement("circle",{cx:"10",cy:"18",r:"2",fill:"currentColor",stroke:"none"}));case"list":return m.default.createElement("svg",{...n},m.default.createElement("line",{x1:"8",y1:"6",x2:"20",y2:"6"}),m.default.createElement("line",{x1:"8",y1:"12",x2:"20",y2:"12"}),m.default.createElement("line",{x1:"8",y1:"18",x2:"20",y2:"18"}),m.default.createElement("circle",{cx:"4.5",cy:"6",r:"1.2",fill:"currentColor",stroke:"none"}),m.default.createElement("circle",{cx:"4.5",cy:"12",r:"1.2",fill:"currentColor",stroke:"none"}),m.default.createElement("circle",{cx:"4.5",cy:"18",r:"1.2",fill:"currentColor",stroke:"none"}));case"filter":return m.default.createElement("svg",{...n},m.default.createElement("polygon",{points:"3 5 21 5 14 13.5 14 19 10 21 10 13.5 3 5"}));case"check":return m.default.createElement("svg",{...n,strokeWidth:2.6},m.default.createElement("polyline",{points:"20 6 9 17 4 12"}));case"sort":return m.default.createElement("svg",{...n},m.default.createElement("path",{d:"M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"}));case"external":return m.default.createElement("svg",{...n},m.default.createElement("path",{d:"M14 4h6v6M10 14L20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"}));case"archive":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),m.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),m.default.createElement("path",{d:"M10 13h4"}));case"unarchive":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),m.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),m.default.createElement("path",{d:"M12 16.5v-5M9.5 14L12 11.5 14.5 14"}));case"file":return m.default.createElement("svg",{...n},m.default.createElement("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),m.default.createElement("polyline",{points:"14 3 14 8 19 8"}));case"copy":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),m.default.createElement("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}));case"settings":return m.default.createElement("svg",{...n},m.default.createElement("circle",{cx:"12",cy:"12",r:"3"}),m.default.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"}));case"refresh":return m.default.createElement("svg",{...n},m.default.createElement("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),m.default.createElement("polyline",{points:"21 3 21 9 15 9"}));case"clock":return m.default.createElement("svg",{...n},m.default.createElement("circle",{cx:"12",cy:"12",r:"9"}),m.default.createElement("polyline",{points:"12 7 12 12 15.5 14"}));case"blocks":return m.default.createElement("svg",{...n},m.default.createElement("rect",{x:"4",y:"4",width:"16",height:"6.5",rx:"1.2"}),m.default.createElement("rect",{x:"4",y:"13.5",width:"16",height:"6.5",rx:"1.2"}));case"messages":return m.default.createElement("svg",{...n},m.default.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),m.default.createElement("line",{x1:"4",y1:"10",x2:"16",y2:"10"}),m.default.createElement("line",{x1:"4",y1:"14",x2:"20",y2:"14"}),m.default.createElement("line",{x1:"4",y1:"18",x2:"14",y2:"18"}));case"close":return m.default.createElement("svg",{...n},m.default.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),m.default.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"}));case"plus":return m.default.createElement("svg",{...n},m.default.createElement("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),m.default.createElement("line",{x1:"5",y1:"12",x2:"19",y2:"12"}));case"trash":return m.default.createElement("svg",{...n},m.default.createElement("polyline",{points:"3 6 5 6 21 6"}),m.default.createElement("path",{d:"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20L5 6"}));default:return null}}function Ut(e,t,n,o=""){let a=m.default.useRef(""),u=m.default.useRef(""),l=m.default.useRef(!1);(typeof window<"u"?m.default.useLayoutEffect:m.default.useEffect)(()=>{let f=e.current,h=t.current;if(!f||!h)return;let S=f.querySelector("button.on");if(!S){h.style.opacity="0";return}let b=S.offsetLeft,p=S.offsetWidth;if(p<=0)return;let X=l.current&&a.current!==n&&u.current===o;if(a.current=n,u.current=o,l.current=!0,X)h.style.transform=`translate3d(${b}px, 0, 0)`,h.style.width=`${p}px`,h.style.opacity="1";else{let G=h.style.transition;h.style.transition="none",h.style.transform=`translate3d(${b}px, 0, 0)`,h.style.width=`${p}px`,h.style.opacity="1",h.offsetWidth,h.style.transition=G}},[n,o])}function jt(e,t){if(!t||!t.dir||!t.seq)return"";let n=t.seq%2===0?"a":"b";return`${e}-${t.dir}-${n}`}function fs(e){let t=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(String(e||""));if(t)return .2126*Number(t[1])+.7152*Number(t[2])+.0722*Number(t[3]);let n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e||"").trim());if(n){let o=n[1];o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let a=parseInt(o.slice(0,2),16),u=parseInt(o.slice(2,4),16),l=parseInt(o.slice(4,6),16);return .2126*a+.7152*u+.0722*l}return null}function hs(e){if(typeof document>"u"||typeof window>"u")return"dark";let t=document.documentElement,n=document.body,o=(t.getAttribute("data-theme")||t.getAttribute("data-color-mode")||n?.getAttribute("data-theme")||"").toLowerCase();if(o.includes("light"))return"light";if(o.includes("dark"))return"dark";try{let a=e||n||t,l=window.getComputedStyle(a).getPropertyValue("--dsw-alias-bg-base").trim(),c=fs(l);if(c!==null)return c>=145?"light":"dark";let f=n?window.getComputedStyle(n).backgroundColor:"",h=fs(f);if(h!==null&&f!=="rgba(0, 0, 0, 0)")return h>=145?"light":"dark"}catch{}return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function Gt(e){let[t,n]=m.default.useState(()=>hs(e?.current));return m.default.useEffect(()=>{if(typeof window>"u"||typeof document>"u")return;let o=()=>{let l=hs(e?.current);n(c=>c===l?c:l)};o();let a=typeof MutationObserver=="function"?new MutationObserver(o):null;a&&(a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme","data-color-mode"]}),document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]}));let u=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: light)"):null;return u&&typeof u.addEventListener=="function"&&u.addEventListener("change",o),()=>{a&&a.disconnect(),u&&typeof u.removeEventListener=="function"&&u.removeEventListener("change",o)}},[]),t}var O=Ve(Ye("react"),1);function ms(e){let{block:t,locale:n,displayStart:o,displayEnd:a,topPx:u,heightPx:l,leftPct:c,colW:f,barCss:h,bgCss:S,isSelected:b,isSibling:p,selectedMsgIndex:X,showTurnBadge:G,isScrollOpen:E,trimmedQuery:I}=e,D=O.default.useMemo(()=>pe(n),[n]),P=t.messages||[],K=P.length>=2,A=["sc-ev"];b&&A.push("is-selected"),p&&A.push("is-sibling"),t.isLive&&A.push("is-live");let B={top:`${u}px`,height:`${l}px`,left:`calc(${c}% + 0.5px)`,width:`calc(${f}% - 1px)`,"--sc-ev-bar":h,"--sc-ev-bg":S},R={...t,startMin:o,endMin:a};if(!K)return O.default.createElement("div",{className:A.join(" "),style:B,onClick:N=>{N.stopPropagation(),e.onOpenBlockDetail(R,N,null,1)},onMouseEnter:()=>{t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseLeave:()=>{t.partTotal>1&&e.onLeaveGroup(t.groupKey)}},O.default.createElement("div",{className:"sc-ev-top"},O.default.createElement("div",{className:"sc-ev-meta"},t.isLive?O.default.createElement("span",{className:"sc-live-dot"}):null,O.default.createElement("span",{className:"sc-ev-time"},ie(o),O.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",ie(a))),O.default.createElement("span",{className:"sc-ev-ws",style:{color:h}},t.workspaceName)),O.default.createElement("div",{className:"sc-ev-badges"},t.partTotal>1?O.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal):null,G?O.default.createElement("span",{className:"sc-ev-pill"},D("turnCountUnit",{count:t.turnCount})):null)),O.default.createElement("div",{className:"sc-ev-title"},t.title),l>=64&&t.snippet?O.default.createElement("div",{className:"sc-ev-snippet"},t.snippet):null);let le=Math.max(0,l-22),ne=Math.max(1,Math.floor(le/19)),re=ne===1,v=(N,Y=0)=>{let _=b&&X===N.index,Q=!!(I&&at(N,I)),ge=["sc-msg-row"];_&&ge.push("is-active"),Q&&ge.push("is-match");let Ae=N.isScheduled?N.triggerKind==="webhook"?D("scheduledWebhookTag"):D("scheduledCronTag"):"";return O.default.createElement("div",{key:`${t.id}-m-${N.index}`,className:ge.join(" "),onMouseEnter:ee=>{e.onEnterMsgTooltip(t,N,ee),t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseMove:e.onMoveMsgTooltip,onMouseLeave:()=>{e.onClearMsgTooltip(),t.partTotal>1&&e.onLeaveGroup(t.groupKey)},onClick:ee=>{ee.stopPropagation(),e.onClearMsgTooltip();let ve=ee.currentTarget.closest(".sc-ev"),Te=ve?ve.getBoundingClientRect():ee.currentTarget.getBoundingClientRect(),x=ee.currentTarget.getBoundingClientRect();e.onOpenBlockDetail(R,ee,{left:Te.left,right:Te.right,top:x.top,bottom:x.bottom},N.index)}},O.default.createElement("span",{className:"sc-msg-time"},ie(N.startMin)),Ae?O.default.createElement("span",{className:"sc-msg-sched-tag"},Ae):null,O.default.createElement("span",{className:"sc-msg-text"},N.userPreview||t.title),Y>0?O.default.createElement("button",{type:"button",className:"sc-msg-inline-more",title:D("moreMessagesShortTitle",{count:Y}),onMouseEnter:ee=>{ee.stopPropagation(),e.onClearMsgTooltip()},onClick:ee=>{ee.stopPropagation(),e.onUnlockCardScroll(t.id)}},"+",Y):null)},k=[];if(E)k=P.map(N=>v(N,0));else if(re)k=[v(P[0],P.length-1)];else{let N=P.length>ne,Y=N?Math.max(1,ne-1):P.length;if(k=P.slice(0,Y).map(_=>v(_,0)),N){let _=P.length-Y;k.push(O.default.createElement("button",{key:`${t.id}-more`,type:"button",className:"sc-msg-more",title:D("unlockCardScrollTitle",{count:P.length}),onClick:Q=>{Q.stopPropagation(),e.onUnlockCardScroll(t.id)}},D("moreMessagesTall",{count:_})))}}return O.default.createElement("div",{className:A.join(" "),style:B,onClick:N=>{N.stopPropagation(),e.onOpenBlockDetail(R,N,null,1)}},O.default.createElement("div",{className:"sc-ev-top"},O.default.createElement("div",{className:"sc-ev-meta"},t.isLive?O.default.createElement("span",{className:"sc-live-dot"}):null,O.default.createElement("span",{className:"sc-ev-time"},ie(o),O.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",ie(a))),O.default.createElement("span",{className:"sc-ev-ws",style:{color:h}},t.workspaceName)),O.default.createElement("div",{className:"sc-ev-badges"},t.partTotal>1?O.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal):null,G?O.default.createElement("span",{className:"sc-ev-pill"},D("turnCountUnit",{count:t.turnCount})):null,O.default.createElement("button",{type:"button",className:`sc-ev-pill sc-ev-count-pill${E?" is-scroll-on":""}`,title:E?D("lockCardScrollTitle"):D("unlockCardScrollTitle",{count:P.length}),onClick:N=>{N.stopPropagation(),e.onToggleCardScroll(t.id)}},E?D("msgCountScrollOn",{count:P.length}):D("msgCountUnit",{count:P.length})))),O.default.createElement("div",{className:`sc-msg-list${E?" is-scroll":""}`,onScroll:e.onClearMsgTooltip},k))}var C=Ve(Ye("react"),1);function po(e){let t=String(e||"").split(/[\\/]/);return t[t.length-1]||e}function go(e){if(!e||e<=0)return"";let t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}function bs(e){let{locale:t,block:n,pos:o,dragged:a,highlightMsgIndex:u,detail:l,detailLoading:c,detailError:f,wsColorMap:h,popRef:S}=e,b=C.default.useMemo(()=>pe(t),[t]),p=C.default.useRef(null),[X,G]=C.default.useState(""),[E,I]=C.default.useState(null);if(C.default.useEffect(()=>{if(!n||u<=0)return;let v=p.current;if(!v)return;let k=v.querySelector(`[data-sc-turn-idx="${u}"]`);k&&typeof k.scrollIntoView=="function"&&k.scrollIntoView({block:"nearest",behavior:"smooth"})},[n?.id,u,l?.turns?.length]),C.default.useEffect(()=>{I(null)},[n?.id]),C.default.useEffect(()=>{if(!E)return;let v=()=>I(null),k=N=>{N.key==="Escape"&&(N.preventDefault(),N.stopImmediatePropagation(),I(null))};return window.addEventListener("pointerdown",v),window.addEventListener("keydown",k,!0),()=>{window.removeEventListener("pointerdown",v),window.removeEventListener("keydown",k,!0)}},[E]),!n||!o)return null;let P=`var(--sc-ws-${De({id:n.workspaceId,path:n.workspacePath},h)})`,K=l?.session?l.session.archived:n.archived,A=n.startMin,B=n.endMin,R=l?.turns&&l.turns.length>0?l.turns:(n.messages||[]).map(v=>({index:v.index,turn:v.turn,endTurn:v.endTurn,turnSpan:v.turnSpan,seq:v.seq,startSeq:v.startSeq,endSeq:v.endSeq,ts:v.startTs,endTs:v.endTs,triggerKind:v.triggerKind,isScheduled:v.isScheduled,isFallback:v.isFallback,userText:v.userPreview,replyPreview:v.replyPreview,files:v.files,fileCount:v.fileCount,foldedCount:v.foldedCount,foldedKinds:v.foldedKinds,isInFlight:v.isInFlight})),le=l?.files&&l.files.length>0?l.files:n.files||[],ne=v=>{let k=vt(v,n.workspacePath);typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(k).catch(()=>{}),G(v),setTimeout(()=>{G(N=>N===v?"":N)},1500)},re=["sc-pop"];return!a&&o.placement==="right"&&re.push("is-right"),!a&&o.placement==="left"&&re.push("is-left"),C.default.createElement("div",{ref:S,className:re.join(" "),style:{left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,maxHeight:`${o.maxHeight}px`,"--sc-pop-bar":P},onClick:v=>v.stopPropagation()},!a&&(o.placement==="right"||o.placement==="left")?C.default.createElement("span",{className:"sc-pop-caret",style:{top:`${o.caretTop}px`},"aria-hidden":"true"}):null,C.default.createElement("div",{className:"sc-pop-head",title:b("popoverDraggingHint"),onPointerDown:e.onStartDrag},C.default.createElement("div",{className:"sc-pop-head-top"},C.default.createElement("div",{className:"sc-pop-ws-pill"},C.default.createElement("span",{className:"sc-pop-ws-dot"}),C.default.createElement("span",null,n.workspaceName)),C.default.createElement("div",{className:"sc-pop-badges"},n.isLive?C.default.createElement("span",{className:"sc-badge is-live"},b("liveBadge")):null,K?C.default.createElement("span",{className:"sc-badge"},b("archivedBadge")):null,n.isSidechat?C.default.createElement("span",{className:"sc-badge"},b("sidechatBadge")):null,n.isSubagent?C.default.createElement("span",{className:"sc-badge"},b("subagentBadge")):null,n.isInternal?C.default.createElement("span",{className:"sc-badge"},b("internalBadge")):null,n.sharedForkCount>0?C.default.createElement("span",{className:"sc-badge is-warn",title:b("forkSharedTitle",{count:n.sharedForkCount})},b("forkSharedBadge",{count:n.sharedForkCount})):null)),C.default.createElement("div",{className:"sc-pop-title"},n.sessionTitle||n.title),C.default.createElement("div",{className:"sc-pop-meta"},n.date," ",it(n.date,t)," \xB7 ",ie(A),"\u2013",ie(B)," (",Pe(n.durationMin,t),") \xB7"," ",b("turnCountUnit",{count:n.turnCount}))),C.default.createElement("div",{ref:p,className:"sc-pop-body"},C.default.createElement("div",null,C.default.createElement("div",{className:"sc-pop-sec-label"},b("popoverMessagesHeader",{count:R.length})),c&&R.length===0?C.default.createElement("div",{className:"sc-settings-desc"},b("popoverLoading")):f&&R.length===0?C.default.createElement("div",{className:"sc-err-bar"},f):R.length===0?C.default.createElement("div",{className:"sc-settings-desc"},b("popoverNoMessages")):C.default.createElement("div",{className:"sc-pop-turns"},R.map(v=>{let k=u>0&&v.index===u,N=v.isScheduled?v.triggerKind==="webhook"?b("scheduledWebhookTag"):b("scheduledCronTag"):"";return C.default.createElement("div",{key:`${v.index}-${v.seq}`,"data-sc-turn-idx":v.index,className:`sc-pop-turn${k?" is-highlighted":""}`},C.default.createElement("div",{className:"sc-pop-turn-head"},C.default.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},C.default.createElement("span",{className:"sc-pop-turn-idx"},"#",v.index),C.default.createElement("span",null,go(v.ts)),N?C.default.createElement("span",{className:"sc-msg-sched-tag"},N):null),v.foldedCount>0?C.default.createElement("span",{className:"sc-badge",title:b("foldedWakeupTooltip",{count:v.foldedCount})},b("foldedWakeupBadge",{count:v.foldedCount})):null),C.default.createElement("div",{className:"sc-pop-turn-user"},v.userText||n.sessionTitle),v.replyPreview?C.default.createElement("div",{className:"sc-pop-turn-reply"},v.replyPreview):null)}))),le.length>0?C.default.createElement("div",null,C.default.createElement("div",{className:"sc-pop-sec-label"},b("popoverFilesHeader",{count:le.length})),C.default.createElement("div",{className:"sc-file-chips"},le.map(v=>{let k=X===v;return C.default.createElement("div",{key:v,className:"sc-file-chip",onContextMenu:N=>{N.preventDefault(),N.stopPropagation();let Y=typeof window<"u"?window.innerWidth:1280,_=typeof window<"u"?window.innerHeight:800,Q=Math.max(8,Math.min(Y-204,N.clientX)),ge=Math.max(8,Math.min(_-132,N.clientY));I({file:v,x:Q,y:ge})}},C.default.createElement("button",{type:"button",className:"sc-file-chip-main",title:`${v}
${b("fileOpenSidebarTitle")}`,onClick:()=>e.onPreviewFile(n,v)},$("file",12),C.default.createElement("span",null,po(v))),C.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:b("fileOpenOsTitle"),"aria-label":b("fileOpenOsTitle"),onClick:()=>e.onOpenFileOs(n,v)},$("external",11)),C.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:b(k?"fileCopiedToast":"fileCopyPathTitle"),"aria-label":b("fileCopyPathTitle"),onClick:()=>ne(v)},$(k?"check":"copy",11)))}))):null),C.default.createElement("div",{className:"sc-pop-foot"},C.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:()=>e.onOpenChat(n)},$("external",13),C.default.createElement("span",null,b("popoverOpenChat"))),C.default.createElement("button",{type:"button",className:"sc-btn",onClick:()=>K?e.onUnarchiveSession(n.sessionId):e.onArchiveSession(n.sessionId)},$(K?"unarchive":"archive",13),C.default.createElement("span",null,b(K?"popoverUnarchive":"popoverArchive")))),E?C.default.createElement("div",{className:"sc-ctx-menu",style:{left:`${E.x}px`,top:`${E.y}px`},onPointerDown:v=>v.stopPropagation(),onClick:v=>v.stopPropagation()},C.default.createElement("button",{type:"button",onClick:()=>{let v=E.file;I(null),e.onPreviewFile(n,v)}},$("file",13),C.default.createElement("span",null,b("fileMenuPreview"))),C.default.createElement("button",{type:"button",onClick:()=>{let v=E.file;I(null),e.onOpenFileOs(n,v)}},$("external",13),C.default.createElement("span",null,b("fileMenuOpenOs"))),C.default.createElement("button",{type:"button",onClick:()=>{let v=E.file;I(null),ne(v)}},$("copy",13),C.default.createElement("span",null,b("fileMenuCopyPath")))):null)}var y=Ve(Ye("react"),1);function vs(e){let{locale:t,collapsed:n,miniYear:o,miniMonth:a,miniAnim:u,onMiniAnimEnd:l,todayIso:c,focusedDate:f,visibleDates:h,monthPips:S,agendaDates:b,agendaBlocksByDate:p,selectedBlockId:X,selectedMsgIndex:G,query:E,workspaces:I,activeWorkspaceIds:D,wsDurationById:P,visibleWorkspaces:K,scheduleUi:A,sortOpen:B,swatchOpenFor:R,swatchAnchorTop:le,agendaScrollRef:ne,dockSegRef:re,dockThumbRef:v}=e,k=y.default.useMemo(()=>pe(t),[t]),N=y.default.useMemo(()=>new Map(I.map(g=>[g.id,g])),[I]),Y=A.wsColorMap||{},_=A.sideTab||"agenda",Q=A.agendaGranularity||"block",ge=y.default.useMemo(()=>mn(o,a),[o,a]),Ae=us(o,a,t),ee=y.default.useMemo(()=>new Set(h),[h]),ve=h[0]||"",Te=h[h.length-1]||"",x=(Ee[t]||Ee.zh).weekdayShort,q=[x[1],x[2],x[3],x[4],x[5],x[6],x[0]],Ze=jt("sc-slide",u),se=E.trim(),xe=(g,F,fe=!1)=>{let he=N.get(g.workspaceId)||{id:g.workspaceId,path:g.workspacePath},de=`var(--sc-ws-${De(he,Y)})`,U=!!F,ye=U?`${g.id}#${F.index}`:g.id,j=U?g.id===X&&G===F.index:g.id===X,oe=U?!!F.isInFlight:!!g.isLive,ue=U?ie(F.startMin):`${ie(g.startMin)}\u2013${ie(g.endMin)}`,ct=U&&F.userPreview||g.title,we=U&&F.isScheduled?F.triggerKind==="webhook"?k("scheduledWebhookTag"):k("scheduledCronTag"):"";return y.default.createElement("button",{key:ye,type:"button",className:`sc-agenda-item${j?" is-selected":""}${fe?" is-match":""}`,style:{"--sc-ag-bar":de},"data-sc-agenda-id":g.id,onClick:te=>{te.stopPropagation(),e.onSelectAgendaBlock(g,te,U?F.index:0)}},y.default.createElement("div",{className:"sc-agenda-item-top"},y.default.createElement("span",{className:"sc-agenda-item-left"},y.default.createElement("span",{className:"sc-agenda-item-time"},oe?y.default.createElement("span",{className:"sc-live-dot"}):null,ue),!U&&g.messageCount>1?y.default.createElement("span",{className:"sc-agenda-count-tag"},k("msgCountUnit",{count:g.messageCount})):null,we?y.default.createElement("span",{className:"sc-agenda-trigger-tag"},we):null),y.default.createElement("span",{className:"sc-agenda-item-ws",style:{color:de}},g.workspaceName)),y.default.createElement("div",{className:"sc-agenda-item-title"},ct))},Tt=A.wsShowAll?I:I.filter(g=>D.has(g.id)),Be=cs(Tt,A.wsSortKey,A.wsSortDir),Ct=Be.length>0&&Be.every(g=>K[g.id]!==!1),_e=R&&N.get(R)||null,Nt=_e?De(_e,Y):"teal";return y.default.createElement("aside",{className:`sc-side${n?" is-collapsed":""}`},y.default.createElement("div",{className:"sc-side-inner"},y.default.createElement("div",{className:"sc-mini"},y.default.createElement("div",{className:"sc-mini-head"},y.default.createElement("div",{className:"sc-mini-title"},y.default.createElement("span",null,Ae.month),y.default.createElement("span",{className:"sc-mini-year"},Ae.year)),y.default.createElement("div",{className:"sc-mini-nav"},y.default.createElement("button",{type:"button",title:k("prevMonth"),"aria-label":k("prevMonth"),onClick:g=>{g.stopPropagation(),e.onMiniPrev()}},$("prev",13)),y.default.createElement("button",{type:"button",title:k("nextMonth"),"aria-label":k("nextMonth"),onClick:g=>{g.stopPropagation(),e.onMiniNext()}},$("next",13)))),y.default.createElement("div",{className:"sc-mini-dow"},q.map((g,F)=>y.default.createElement("span",{key:F,className:F>=5?"is-wknd":""},g))),y.default.createElement("div",{className:`sc-mini-grid${Ze?` ${Ze}`:""}`,onAnimationEnd:g=>{g.target===g.currentTarget&&l()}},ge.map(g=>{let F=ee.has(g.iso),fe=g.iso===ve,he=g.iso===Te,me=g.iso===c,de=g.iso===f,U=["sc-mini-cell"];g.inMonth||U.push("is-out"),F&&U.push("in-range"),fe&&U.push("range-start"),he&&U.push("range-end"),me&&U.push("is-today"),de&&U.push("is-focused");let ye=(S[g.iso]||[]).slice(0,3);return y.default.createElement("button",{key:g.iso,type:"button",className:U.join(" "),onClick:j=>{j.stopPropagation(),e.onSelectMiniDate(g.iso)}},y.default.createElement("span",{className:"sc-mini-day"},g.day),y.default.createElement("span",{className:"sc-mini-pips"},ye.map(j=>{let oe=N.get(j.workspaceId),ue=De(oe||{id:j.workspaceId,defaultSwatch:j.swatch},Y);return y.default.createElement("span",{key:j.workspaceId,className:"sc-mini-pip",style:{background:`var(--sc-ws-${ue})`}})})))}))),y.default.createElement("div",{className:"sc-side-body"},_==="agenda"?y.default.createElement("div",{ref:ne,className:"sc-agenda-scroll",onScroll:e.onAgendaScroll},b.map(g=>{let F=p.get(g)||[],fe=Xe(F),he=g===c,me=g===f,de=["sc-agenda-day"];he&&de.push("is-today"),me&&de.push("is-focused");let U=[];if(Q==="message"){let ye=[];for(let j of F){let oe=j.messages&&j.messages.length>0?j.messages:[],ue=se?oe.filter(we=>at(we,se)):oe,ct=ue.length>0?ue:oe;for(let we of ct)ye.push({block:j,msg:we,isMatch:!!(se&&at(we,se))})}ye.sort((j,oe)=>j.msg.startMin-oe.msg.startMin||j.msg.seq-oe.msg.seq||j.msg.index-oe.msg.index),U=ye.map(j=>xe(j.block,j.msg,j.isMatch))}else U=F.map(ye=>xe(ye));return y.default.createElement("div",{key:g,className:de.join(" "),"data-sc-date":g},y.default.createElement("div",{className:"sc-agenda-head"},y.default.createElement("div",{className:"sc-agenda-title"},y.default.createElement("span",{className:"sc-agenda-main"},gs(g,c,t)),y.default.createElement("span",{className:"sc-agenda-sub"},ps(g))),y.default.createElement("span",{className:"sc-agenda-dur"},fe.netMinutes>0?Pe(fe.netMinutes,t):"\u2014")),U.length>0?U:y.default.createElement("div",{className:"sc-agenda-empty"},k(se?"agendaNoMatch":"agendaEmptyDay")))})):y.default.createElement("div",{className:"sc-filter-pane",onClick:g=>g.stopPropagation()},y.default.createElement("div",{className:"sc-sec"},y.default.createElement("div",{className:"sc-sec-head"},y.default.createElement("button",{type:"button",className:"sc-sec-toggle",onClick:e.onToggleWsSection},y.default.createElement("span",{className:`sc-sec-chev${A.wsSectionCollapsed?" is-closed":""}`},"\u25BE"),y.default.createElement("span",null,k("filterWorkspaces")," (",Be.length,")")),y.default.createElement("div",{className:"sc-sec-actions"},y.default.createElement("button",{type:"button",className:`sc-micro-btn${A.wsShowAll?" on":""}`,onClick:e.onToggleWsShowAll},A.wsShowAll?k("filterShowAll"):k("filterActiveOnly")),y.default.createElement("button",{type:"button",className:`sc-micro-btn${B?" on":""}`,title:k("filterSort"),onClick:e.onToggleSortOpen},$("sort",11)),y.default.createElement("button",{type:"button",className:"sc-link-btn",onClick:()=>e.onToggleAllWorkspaces(!Ct,Be)},k(Ct?"deselectAll":"selectAll")),B?y.default.createElement("div",{className:"sc-sort-menu",onClick:g=>g.stopPropagation()},[{key:"updatedAt",label:k("sortUpdatedAt")},{key:"createdAt",label:k("sortCreatedAt")},{key:"name",label:k("sortName")}].map(g=>{let F=A.wsSortKey===g.key;return y.default.createElement("button",{key:g.key,type:"button",className:F?"on":"",onClick:()=>e.onSelectSort(g.key)},y.default.createElement("span",null,g.label),F?y.default.createElement("span",null,A.wsSortDir==="asc"?"\u2191":"\u2193"):null)})):null)),A.wsSectionCollapsed?null:y.default.createElement("div",{className:"sc-ws-scroll"},Be.length===0?y.default.createElement("div",{className:"sc-ws-empty"},k("noActiveWorkspaces")):Be.map(g=>{let F=K[g.id]!==!1,fe=De(g,Y),he=P.get(g.id)||0;return y.default.createElement("div",{key:g.id,className:`sc-ws-row${F?"":" is-unchecked"}`,onClick:()=>e.onToggleWorkspace(g.id)},y.default.createElement("span",{className:`sc-check${F?" is-checked":""}`,style:{"--sc-chk":`var(--sc-ws-${fe})`}},F?$("check",9):null),y.default.createElement("button",{type:"button",className:"sc-swatch-dot",style:{background:`var(--sc-ws-${fe})`},title:k("changeSwatchTitle"),onClick:me=>{me.stopPropagation(),e.onToggleSwatchFor(g.id,me)}}),y.default.createElement("span",{className:"sc-ws-name",title:g.path||g.name},g.name),y.default.createElement("span",{className:"sc-ws-dur"},he>0?Pe(he,t):""),y.default.createElement("button",{type:"button",className:"sc-ws-solo",onClick:me=>{me.stopPropagation(),e.onSoloWorkspace(g)}},k("soloAction")))})))),y.default.createElement("div",{className:"sc-dock-wrap"},y.default.createElement("div",{ref:re,className:"sc-dock",onClick:g=>g.stopPropagation()},y.default.createElement("span",{ref:v,className:"sc-seg-thumb","aria-hidden":"true"}),y.default.createElement("button",{type:"button",className:_==="agenda"?"on":"","data-sc-side-tab":"agenda",onClick:()=>e.onSetSideTab("agenda")},$("list",12),y.default.createElement("span",null,k("dockAgenda"))),y.default.createElement("button",{type:"button",className:_==="filter"?"on":"","data-sc-side-tab":"filter",onClick:()=>e.onSetSideTab("filter")},$("filter",12),y.default.createElement("span",null,k("dockFilter")))),_==="agenda"?y.default.createElement("button",{type:"button",className:`sc-gran-btn${Q==="message"?" is-msg":""}`,title:k(Q==="block"?"granularityToMessage":"granularityToBlock"),"aria-label":k(Q==="block"?"granularityToMessage":"granularityToBlock"),onClick:g=>{g.stopPropagation(),e.onToggleAgendaGranularity()}},k(Q==="message"?"granularityMsgBadge":"granularityBlockBadge")):null)),_e?y.default.createElement("div",{className:"sc-swatch-pop",style:{top:`${Math.max(12,Math.round(le))}px`,left:"26px"},onClick:g=>g.stopPropagation()},y.default.createElement("div",{className:"sc-swatch-grid"},os.map(g=>y.default.createElement("button",{key:g.key,type:"button",className:`sc-swatch-opt${g.key===Nt?" on":""}`,style:{background:`var(${g.cssVar})`},title:rs(g.key,t),onClick:()=>e.onPickWorkspaceSwatch(_e.id,g.key)},g.key===Nt?$("check",10):null)))):null))}var w=Ve(Ye("react"),1);function Yt(e){let{rpc:t,locale:n,onSettingsChanged:o}=e,a=Gt(),u=e.theme||a,l=w.default.useMemo(()=>pe(n),[n]),[c,f]=w.default.useState(!0),[h,S]=w.default.useState(!1),[b,p]=w.default.useState(!1),[X,G]=w.default.useState(""),[E,I]=w.default.useState(""),[D,P]=w.default.useState(""),[K,A]=w.default.useState(""),[B,R]=w.default.useState({hiddenWorkspaceIds:[],hiddenPathPrefixes:[],hiddenTitleKeywords:[],hideInternalByDefault:!0}),[le,ne]=w.default.useState([]),[re,v]=w.default.useState(null),k=w.default.useRef(!0),N=w.default.useRef(!1);w.default.useEffect(()=>(k.current=!0,()=>{k.current=!1}),[]);let Y=w.default.useCallback(()=>{f(!0),I(""),t("settingsGet",{}).then(x=>{k.current&&(f(!1),x&&x.ok?(R(x.settings),ne(Array.isArray(x.knownWorkspaces)?x.knownWorkspaces:[]),v(x.cacheStats||null)):I(x?.error||"Failed to load settings"))}).catch(x=>{k.current&&(f(!1),I(String(x?.message||x)))})},[t]);w.default.useEffect(()=>{Y()},[Y]);let _=x=>{N.current||(N.current=!0,S(!0),I(""),G(""),R(x),t("settingsSave",{settings:x}).then(q=>{N.current=!1,k.current&&(S(!1),q&&q.ok?(R(q.settings),ne(Array.isArray(q.knownWorkspaces)?q.knownWorkspaces:[]),v(q.cacheStats||null),G(l("settingsSaved")),o&&o()):I(q?.error||"Failed to save settings"))}).catch(q=>{N.current=!1,k.current&&(S(!1),I(String(q?.message||q)))}))},Q=x=>{if(N.current)return;let q=new Set(B.hiddenWorkspaceIds);q.has(x)?q.delete(x):q.add(x),_({...B,hiddenWorkspaceIds:Array.from(q)})},ge=()=>{if(N.current)return;let x=D.trim();x&&(P(""),_({...B,hiddenPathPrefixes:[...B.hiddenPathPrefixes,x]}))},Ae=x=>{N.current||_({...B,hiddenPathPrefixes:B.hiddenPathPrefixes.filter(q=>q!==x)})},ee=()=>{if(N.current)return;let x=K.trim();x&&(A(""),_({...B,hiddenTitleKeywords:[...B.hiddenTitleKeywords||[],x]}))},ve=x=>{N.current||_({...B,hiddenTitleKeywords:(B.hiddenTitleKeywords||[]).filter(q=>q!==x)})},Te=()=>{p(!0),I(""),G(""),t("cacheReset",{}).then(x=>{k.current&&(p(!1),x&&x.ok?(x.cacheStats&&v(x.cacheStats),G(l("settingsRebuildDone")),o&&o()):I(x?.error||"Cache reset failed"))}).catch(x=>{k.current&&(p(!1),I(String(x?.message||x)))})};return w.default.createElement("div",{className:"sc-settings-root","data-sc-theme":u},w.default.createElement("p",{className:"sc-settings-desc"},l("settingsSubtitle")),E?w.default.createElement("div",{className:"sc-err-bar"},E):null,X?w.default.createElement("div",{className:"sc-settings-status"},X):null,w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsKnownTitle")),c?w.default.createElement("div",{className:"sc-settings-desc"},l("syncBannerLoading")):le.length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoKnownWorkspaces")):w.default.createElement("div",{className:"sc-settings-ws-list"},le.map(x=>{let q=B.hiddenWorkspaceIds.includes(x.id);return w.default.createElement("label",{key:x.id,className:"sc-settings-ws-item"},w.default.createElement("input",{type:"checkbox",checked:q,disabled:h,onChange:()=>Q(x.id)}),w.default.createElement("div",{className:"sc-settings-ws-info"},w.default.createElement("div",{className:"sc-settings-ws-name"},w.default.createElement("span",null,x.name),x.isInternal?w.default.createElement("span",{className:"sc-badge"},l("internalBadge")):null,x.hiddenByPrefix?w.default.createElement("span",{className:"sc-badge is-warn"},l("settingsHiddenByPrefixTag")):null),x.path?w.default.createElement("div",{className:"sc-settings-ws-path"},x.path):null))}))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsPrefixTitle")),w.default.createElement("div",{className:"sc-settings-desc"},l("settingsPrefixDesc")),w.default.createElement("div",{className:"sc-prefix-form"},w.default.createElement("input",{type:"text",className:"sc-input",placeholder:l("settingsPrefixPlaceholder"),value:D,onChange:x=>P(x.target.value),onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),ge())}}),w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:h||!D.trim(),onClick:ge},$("plus",13),w.default.createElement("span",null,l("settingsAddPrefix")))),B.hiddenPathPrefixes.length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoPrefixes")):w.default.createElement("div",{className:"sc-prefix-list"},B.hiddenPathPrefixes.map(x=>w.default.createElement("div",{key:x,className:"sc-prefix-row"},w.default.createElement("span",null,x),w.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:h,onClick:()=>Ae(x)},$("trash",11),w.default.createElement("span",null,l("settingsRemovePrefix"))))))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsKeywordTitle")),w.default.createElement("div",{className:"sc-settings-desc"},l("settingsKeywordDesc")),w.default.createElement("div",{className:"sc-prefix-form"},w.default.createElement("input",{type:"text",className:"sc-input",placeholder:l("settingsKeywordPlaceholder"),value:K,onChange:x=>A(x.target.value),onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),ee())}}),w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:h||!K.trim(),onClick:ee},$("plus",13),w.default.createElement("span",null,l("settingsAddKeyword")))),(B.hiddenTitleKeywords||[]).length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoKeywords")):w.default.createElement("div",{className:"sc-prefix-list"},(B.hiddenTitleKeywords||[]).map(x=>w.default.createElement("div",{key:x,className:"sc-prefix-row"},w.default.createElement("span",null,x),w.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:h,onClick:()=>ve(x)},$("trash",11),w.default.createElement("span",null,l("settingsRemovePrefix"))))))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsInternalTitle")),w.default.createElement("label",{className:"sc-opts-check"},w.default.createElement("span",null,l("settingsInternalToggle")),w.default.createElement("input",{type:"checkbox",checked:B.hideInternalByDefault,disabled:h,onChange:()=>_({...B,hideInternalByDefault:!B.hideInternalByDefault})}))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsCacheTitle")),w.default.createElement("div",{className:"sc-settings-desc"},re?l("settingsCacheMeta",{sessions:re.sessionCount,turns:re.turnCount,size:es(re.dbBytes)}):"\u2014"),re?.dbPath?w.default.createElement("div",{className:"sc-settings-ws-path"},re.dbPath):null,w.default.createElement("div",null,w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-danger",disabled:b,onClick:Te},$("refresh",13),w.default.createElement("span",null,l(b?"settingsRebuildingCache":"settingsRebuildCache"))))))}var xs="dsh.session-cal.ui.v1",fo=200,ho=200,xn=Object.freeze({span:"3day",gapMinutes:30,showNight:!1,includeArchived:!0,hideShortBlocks:!1,showTurnBadge:!1,includeSidechat:!1,includeSubagent:!1,includeInternal:null,sideCollapsed:null,sideTab:"agenda",agendaGranularity:"block",wsSectionCollapsed:!1,wsSortKey:"updatedAt",wsSortDir:"desc",wsShowAll:!1,wsColorMap:Object.freeze({}),hiddenWorkspaceIds:Object.freeze([])});function mo(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let o of e){if(t.length>=ho)break;let a=String(o||"").trim();!a||n.has(a)||(n.add(a),t.push(a))}return t}function bo(e){let t={};if(!e||typeof e!="object"||Array.isArray(e))return t;let n=e,o=0;for(let a of Object.keys(n)){if(o>=fo)break;let u=String(a||"").trim();if(!u)continue;let l=String(n[a]||"").trim().toLowerCase();He.includes(l)&&(t[u]=l,o+=1)}return t}function St(e){let t=e&&typeof e=="object"&&!Array.isArray(e)?e:{},n=Math.floor(Number(t.gapMinutes)||0),o=t.span==="day"||t.span==="week"||t.span==="3day"?t.span:"3day",a=n===15||n===60?n:30,u=t.sideTab==="filter"?"filter":"agenda",l=t.agendaGranularity==="message"?"message":"block",c=t.wsSortKey==="createdAt"||t.wsSortKey==="name"||t.wsSortKey==="updatedAt"?t.wsSortKey:"updatedAt",f=t.wsSortDir==="asc"?"asc":"desc";return{span:o,gapMinutes:a,showNight:t.showNight===!0,includeArchived:t.includeArchived!==!1,hideShortBlocks:t.hideShortBlocks===!0,showTurnBadge:t.showTurnBadge===!0,includeSidechat:t.includeSidechat===!0,includeSubagent:t.includeSubagent===!0,includeInternal:typeof t.includeInternal=="boolean"?t.includeInternal:null,sideCollapsed:typeof t.sideCollapsed=="boolean"?t.sideCollapsed:null,sideTab:u,agendaGranularity:l,wsSectionCollapsed:t.wsSectionCollapsed===!0,wsSortKey:c,wsSortDir:f,wsShowAll:t.wsShowAll===!0,wsColorMap:bo(t.wsColorMap),hiddenWorkspaceIds:mo(t.hiddenWorkspaceIds)}}function ys(e){if(!e||typeof e.getItem!="function")return St(xn);try{let t=e.getItem(xs);return St(t?JSON.parse(t):xn)}catch{return St(xn)}}function ws(e,t){let n=St(t);if(!e||typeof e.setItem!="function")return n;try{e.setItem(xs,JSON.stringify(n))}catch{}return n}var vo=480,xo=1200,yo=15e3,Ss=150,wo=1200,So=40,ko=500,Mo=1500,To=380,Co=760;function No(){let e=-new Date().getTimezoneOffset(),t=e>=0?"+":"-",n=Math.floor(Math.abs(e)/60);return`GMT${t}${n}`}function kt(e){let t=/^(\d{4})-(\d{2})-\d{2}$/.exec(String(e||""));if(!t){let n=new Date;return{year:n.getFullYear(),month0:n.getMonth()}}return{year:Number(t[1]),month0:Number(t[2])-1}}function ks(e){let{ctx:t,rpc:n,locale:o,externalRefreshSeq:a=0,onSettingsChanged:u}=e,l=e.now||Date.now,c=r.default.useMemo(()=>pe(o),[o]),f=r.default.useRef(null),h=Gt(f),S=xt(l()),b=kt(S),[p,X]=r.default.useState(()=>ys(typeof window<"u"?window.localStorage:null)),[G,E]=r.default.useState(S),[I,D]=r.default.useState(S),[P,K]=r.default.useState(b.year),[A,B]=r.default.useState(b.month0),[R,le]=r.default.useState(""),[ne,re]=r.default.useState(""),[v,k]=r.default.useState(!1),[N,Y]=r.default.useState(!1),[_,Q]=r.default.useState(""),[ge,Ae]=r.default.useState(260),[ee,ve]=r.default.useState(!1),[Te,x]=r.default.useState(""),[q,Ze]=r.default.useState({}),[se,xe]=r.default.useState(null),[Tt,Be]=r.default.useState(0),[Ct,_e]=r.default.useState({dir:"",seq:0}),[Nt,g]=r.default.useState({dir:"",seq:0}),[F,fe]=r.default.useState(""),[he,me]=r.default.useState(0),[de,U]=r.default.useState(null),[ye,j]=r.default.useState(!1),[oe,ue]=r.default.useState({blockId:"",data:null,loading:!1,error:""}),[ct,we]=r.default.useState(0),[te,yn]=r.default.useState({ok:!0,available:!0,partial:!1,syncedCount:0,totalCandidates:0,revision:0,workspaces:[],blocks:[],monthPips:{}}),[wn,Jt]=r.default.useState(!1),[Qt,lt]=r.default.useState(""),dt=r.default.useRef(null),Sn=r.default.useRef(null),Zt=r.default.useRef(null),kn=r.default.useRef(null),Mn=r.default.useRef(null),Tn=r.default.useRef(null),Cn=r.default.useRef(null),Nn=r.default.useRef(null),In=r.default.useRef(null),Pn=r.default.useRef(null),It=r.default.useRef({left:0,top:0}),An=r.default.useRef(null),Re=r.default.useRef(0),ut=r.default.useRef(!1),pt=r.default.useRef(0),Rt=r.default.useRef(null),en=r.default.useRef(!1),et=r.default.useRef({id:"",msgIndex:0,ts:0}),tn=r.default.useRef(void 0),Ln=r.default.useRef(0),En=r.default.useRef(0),qe=r.default.useRef({iso:S,subOffset:0,guardMs:240}),Se=r.default.useRef({iso:S,subOffset:0,monthKey:`${b.year}-${b.month0}`,settleOnNextLayout:!1}),Dn=r.default.useRef(""),Bn=r.default.useRef(0),Ue=r.default.useRef(null),Ce=r.default.useRef(null),ae=r.default.useCallback(s=>{X(i=>ws(typeof window<"u"?window.localStorage:null,{...i,...s}))},[]),gt=()=>dt.current&&typeof dt.current.getBoundingClientRect=="function"?dt.current.getBoundingClientRect():{left:0,top:0,width:1e3,height:680},H=r.default.useMemo(()=>hn(G,p.span,S),[G,p.span,S]),Wn=H.join(","),Le=r.default.useMemo(()=>is(H,P,A),[Wn,P,A]),Cs=`${Le.rangeStartMs}:${Le.rangeEndMs}:${Le.monthStartMs}:${Le.monthEndMs}:${Le.tzOffsetMin}`,On=r.default.useRef(Le);On.current=Le;let nn=r.default.useRef({visibleStartMs:Le.rangeStartMs,visibleEndMs:Le.rangeEndMs});if(H.length>0){let s=be(H[0]),i=be(H[H.length-1]);nn.current={visibleStartMs:s.getTime(),visibleEndMs:new Date(i.getFullYear(),i.getMonth(),i.getDate()+1).getTime()-1}}let sn=r.default.useMemo(()=>{let s={};for(let i of p.hiddenWorkspaceIds)i&&(s[i]=!1);return s},[p.hiddenWorkspaceIds]),tt=p.sideCollapsed===null?Tt>0&&Tt<Co:p.sideCollapsed===!0;Ut(kn,Mn,p.span,o),Ut(Tn,Cn,p.sideTab,`${tt?"c":"o"}:${o}`),Ut(Nn,In,String(p.gapMinutes),`${v?"open":"closed"}:${o}`);let nt=s=>{s&&_e(i=>({dir:s,seq:i.seq+1}))},Pt=s=>{s&&g(i=>({dir:s,seq:i.seq+1}))},We=r.default.useCallback(()=>{pt.current+=1,fe(""),me(0),Rt.current=null,U(null),j(!1),xe(null),ue({blockId:"",data:null,loading:!1,error:""}),et.current={id:"",msgIndex:0,ts:0}},[]);r.default.useEffect(()=>{Ze(s=>Object.keys(s).length>0?{}:s),xe(null)},[Wn,p.span]),r.default.useEffect(()=>()=>{Ue.current&&Ue.current(),Ce.current&&clearTimeout(Ce.current)},[]),r.default.useEffect(()=>{let s=dt.current;if(!s||typeof window>"u")return;let i=()=>{let d=Math.round(s.clientWidth||0);d>0&&Be(T=>T===d?T:d)};if(i(),typeof ResizeObserver=="function"){let d=new ResizeObserver(i);return d.observe(s),()=>d.disconnect()}return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),r.default.useEffect(()=>{let s=!1,i=0,d=-1,T=On.current,W=!0,L=()=>{if(s)return;Ce.current&&(clearTimeout(Ce.current),Ce.current=null);let z=Re.current+1;Re.current=z,ut.current=!0;let J=W?ko:Mo;W=!1,Jt(!0),n("schedule",{rangeStartMs:T.rangeStartMs,rangeEndMs:T.rangeEndMs,monthStartMs:T.monthStartMs,monthEndMs:T.monthEndMs,visibleStartMs:nn.current.visibleStartMs,visibleEndMs:nn.current.visibleEndMs,tzOffsetMin:T.tzOffsetMin,gapMinutes:p.gapMinutes,includeArchived:p.includeArchived,hideShortBlocks:p.hideShortBlocks,includeSidechat:p.includeSidechat,includeSubagent:p.includeSubagent,includeInternal:p.includeInternal,budgetMs:J}).then(M=>{if(z===Re.current&&(ut.current=!1),!(s||z!==Re.current)&&(Jt(!1),lt(""),M&&typeof M=="object")){M.partial!==!0&&Se.current&&(Se.current={...Se.current,settleOnNextLayout:!0}),typeof M.hideInternalByDefault=="boolean"&&tn.current!==void 0&&tn.current!==M.hideInternalByDefault&&ae({includeInternal:null}),typeof M.hideInternalByDefault=="boolean"&&(tn.current=M.hideInternalByDefault),yn(M);let ce=Number(M.syncedCount)||0;if(M.partial===!0&&i<So){let $e=Ss;ce>d?(d=ce,i=0):(i+=1,$e=Math.min(wo,Ss*(i+1))),Ce.current=setTimeout(()=>{Ce.current=null,L()},$e)}}}).catch(M=>{z===Re.current&&(ut.current=!1),!s&&z===Re.current&&(Jt(!1),lt(String(M?.message||M||"Load failed").slice(0,160)))})};L();let V=setInterval(()=>{typeof document<"u"&&document.hidden||ut.current||L()},yo);return()=>{s=!0,ut.current=!1,Ce.current&&(clearTimeout(Ce.current),Ce.current=null),clearInterval(V)}},[n,Cs,p.gapMinutes,p.includeArchived,p.hideShortBlocks,p.includeSidechat,p.includeSubagent,p.includeInternal,a,ct]),r.default.useEffect(()=>{let s=i=>{if(i.key==="Escape"){if(ee){ve(!1);return}if(v||N||_){k(!1),Y(!1),Q("");return}F&&We()}};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[ee,v,N,_,F,We]);let At=(s,i={})=>{let d=Zt.current;if(!d)return!1;let T=d.querySelector(`[data-sc-date="${s}"]`);return T?(Ln.current=l()+(i.guardMs??240),d.scrollTop=Math.max(0,T.offsetTop+Math.max(0,Number(i.subOffset)||0)),!0):!1},on=(s,i={})=>{let d=i.subOffset??0,T=i.guardMs??240;if(qe.current={iso:s,subOffset:d,guardMs:T},i.willChangeMonth){let W=kt(s);Se.current={iso:s,subOffset:d,monthKey:`${W.year}-${W.month0}`,settleOnNextLayout:!1}}else Se.current=null;!i.willChangeMonth&&At(s,{subOffset:d,guardMs:T})&&(qe.current=null)},$n=s=>{let i=P*12+A+s,d=Math.floor(i/12),T=(i%12+12)%12,W=b.year===d&&b.month0===T?S:`${d}-${String(T+1).padStart(2,"0")}-01`;qe.current={iso:W,subOffset:0,guardMs:250},Se.current={iso:W,subOffset:0,monthKey:`${d}-${T}`,settleOnNextLayout:!1},Pt(s>0?"next":"prev"),K(d),B(T)},Fn=(s,i={})=>{if(We(),H.includes(s))i.fadeIfSameWindow&&nt("fade");else{let V=H[H.length-1]||"";nt(s>V?"next":"prev")}D(s),E(p.span==="3day"?Qe(s,S):s);let d=kt(s),T=P*12+A,W=d.year*12+d.month0,L=W!==T;L&&Pt(W>T?"next":"prev"),K(d.year),B(d.month0),i.syncAgenda!==!1&&on(s,{willChangeMonth:L})},zn=s=>{let i=p.span==="day"?s:p.span==="week"?s*7:s*3,d=Je(G,i),T=p.span==="3day"?Qe(d,S):d,W=hn(T,p.span,S),L=s>0?W[0]:W[W.length-1];We(),nt(s>0?"next":"prev"),E(T),D(L);let V=kt(L),z=P*12+A,J=V.year*12+V.month0,M=J!==z;M&&Pt(J>z?"next":"prev"),K(V.year),B(V.month0),on(L,{willChangeMonth:M})},ke=Array.isArray(te.blocks)?te.blocks:[],Lt=Array.isArray(te.workspaces)?te.workspaces:[],Ns=r.default.useMemo(()=>new Map(Lt.map(s=>[s.id,s])),[Lt]),Oe=r.default.useMemo(()=>({visibleDates:H,visibleWorkspaces:sn,includeArchived:p.includeArchived,hideShortBlocks:p.hideShortBlocks,query:ne}),[H,sn,p.includeArchived,p.hideShortBlocks,ne]),Is=r.default.useMemo(()=>as(ke,Oe),[ke,Oe]),Et=r.default.useMemo(()=>wt(ke,Oe),[ke,Oe]),Dt=r.default.useMemo(()=>Xe(Et),[Et]),Ps=r.default.useMemo(()=>{let s=new Map;for(let d of wt(ke,{...Oe,ignoreWorkspaceVisibility:!0})){let T=s.get(d.workspaceId)||[];T.push(d),s.set(d.workspaceId,T)}let i=new Map;for(let[d,T]of s.entries())i.set(d,Xe(T).netMinutes);return i},[ke,Oe]),st=r.default.useMemo(()=>bn(P,A,H),[P,A,H]),As=`${st[0]||""}:${st[st.length-1]||""}`,je=r.default.useMemo(()=>wt(ke,{...Oe,visibleDates:st}),[ke,Oe,st]),Ls=r.default.useMemo(()=>{let s=new Map;for(let i of je){let d=s.get(i.date)||[];d.push(i),s.set(i.date,d)}for(let i of s.values())i.sort((d,T)=>d.startMin-T.startMin||d.endMin-T.endMin);return s},[je]),rn=`${As}|${te.revision}|${je.length}|${p.agendaGranularity}`;(typeof window<"u"?r.default.useLayoutEffect:r.default.useEffect)(()=>{if(p.sideTab!=="agenda")return;let s=Dn.current;Dn.current=rn;let i=qe.current;if(i&&i.iso&&At(i.iso,i)){qe.current=null;return}let d=Se.current;d&&d.iso&&d.monthKey===`${P}-${A}`&&s!==rn&&At(d.iso,{subOffset:d.subOffset,guardMs:120})&&d.settleOnNextLayout&&(Se.current=null)},[rn,p.sideTab,P,A]);let Hn=r.default.useRef("");r.default.useEffect(()=>{let s=ne.trim();if(s&&s!==Hn.current&&je.length>0){let i=je[je.length-1];i?.date&&on(i.date,{willChangeMonth:!1})}Hn.current=s},[ne,je]);let Bt=Rt.current,ft=F&&(ke.find(s=>s.id===F)||Bt&&ke.find(s=>s.sessionId===Bt.sessionId&&s.endSeq>=Bt.startSeq&&s.startSeq<=Bt.endSeq))||null,ot=ft?ft.id:"",Kn=(s,i,d=null,T=0)=>{if(!s)return;let W=l();if(et.current.id===s.id&&et.current.msgIndex===T&&W-et.current.ts<To){et.current={id:"",msgIndex:0,ts:0},_t(t,s.sessionId);return}et.current={id:s.id,msgIndex:T,ts:W};let L=gt(),V=d||(i&&i.currentTarget&&typeof i.currentTarget.getBoundingClientRect=="function"?i.currentTarget.getBoundingClientRect():{left:L.left+120,right:L.left+320,top:L.top+120,bottom:L.top+180}),z=ls(V,L,d?null:i&&typeof i.clientX=="number"?i.clientX:null);Rt.current={sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq},fe(s.id),me(T),U(z),j(!1),xe(null);let J=pt.current+1;pt.current=J,ue({blockId:s.id,data:null,loading:!0,error:""}),n("scheduleDetail",{sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq}).then(M=>{J===pt.current&&(M&&M.ok?ue({blockId:s.id,data:M,loading:!1,error:""}):ue({blockId:s.id,data:null,loading:!1,error:M?.error||c("popoverLoadError")}))}).catch(M=>{J===pt.current&&ue({blockId:s.id,data:null,loading:!1,error:String(M?.message||M)})})},Es=s=>{if(s.button!==0||!de)return;let i=s.target;if(i&&i.closest("button, input, a"))return;Ue.current&&Ue.current();let d=s.clientX,T=s.clientY,W=de.left,L=de.top,V=W,z=L,J=!1,M=gt(),ce=Number(M.width)||1e3,$e=Number(M.height)||680,Ge=ze=>{let $t=ze.clientX-d,Ft=ze.clientY-T;!J&&(Math.abs($t)>3||Math.abs(Ft)>3)&&(J=!0,j(!0)),V=Math.round(Math.max(8,Math.min(ce-120,W+$t))),z=Math.round(Math.max(8,Math.min($e-80,L+Ft)));let mt=An.current;mt&&(mt.style.left=`${V}px`,mt.style.top=`${z}px`)},ht=()=>{window.removeEventListener("pointermove",Ge),window.removeEventListener("pointerup",Fe),window.removeEventListener("pointercancel",Fe),window.removeEventListener("blur",Fe),Ue.current===ht&&(Ue.current=null)},Fe=()=>{J&&(Bn.current=l()+260,U(ze=>ze&&{...ze,left:V,top:z})),ht()};Ue.current=ht,window.addEventListener("pointermove",Ge),window.addEventListener("pointerup",Fe),window.addEventListener("pointercancel",Fe),window.addEventListener("blur",Fe)},Ds=s=>{if(l()<Ln.current)return;Se.current=null;let i=s.currentTarget||Zt.current;if(!i)return;let d=i.querySelectorAll("[data-sc-date]"),T=i.scrollTop,W=T+4,L="",V=null;for(let M=0;M<d.length;M+=1){let ce=d[M];if(ce.offsetTop<=W)L=ce.getAttribute("data-sc-date")||"",V=ce;else break}if(!L)return;let z=kt(L),J=z.year!==P||z.month0!==A;if(!(L===I&&!J)){if(ot&&We(),L!==I&&D(L),!H.includes(L)){let M=H[H.length-1]||"";nt(L>M?"next":"prev"),E(p.span==="3day"?Qe(L,S):L)}if(J){let M=V?Math.max(0,T-V.offsetTop):0;qe.current={iso:L,subOffset:M,guardMs:140},Se.current={iso:L,subOffset:M,monthKey:`${z.year}-${z.month0}`,settleOnNextLayout:!1},Pt(z.year*12+z.month0>P*12+A?"next":"prev"),K(z.year),B(z.month0)}}},Bs=()=>{se&&xe(null),!(l()<En.current)&&ot&&We()},Ws=(s,i,d)=>{let T=vn(d.clientX,d.clientY,gt());It.current=T,xe({block:s,msg:i,left:T.left,top:T.top})},Os=s=>{let i=vn(s.clientX,s.clientY,gt());It.current=i;let d=Pn.current;d&&(d.style.left=`${i.left}px`,d.style.top=`${i.top}px`)},$s=s=>{xe(null),Ze(i=>{let d={...i};return d[s]?delete d[s]:d[s]=!0,d})},Fs=s=>{xe(null),Ze(i=>i[s]?i:{...i,[s]:!0})},an=(s,i)=>{ue(d=>d.data&&d.data.session&&d.data.session.id===s?{...d,data:{...d.data,session:{...d.data.session,archived:i}}}:d),yn(d=>({...d,blocks:d.blocks.map(T=>T.sessionId===s?{...T,archived:i}:T)}))},_n=(s,i)=>{an(s,i),n(i?"sessionArchive":"sessionUnarchive",{sessionId:s}).then(d=>{d&&d.ok===!1&&(an(s,!i),lt(String(d.error||"Archive action failed").slice(0,160)))}).catch(d=>{an(s,!i),lt(String(d?.message||d||"Archive action failed").slice(0,160))}).finally(()=>we(d=>d+1))},zs=s=>_n(s,!0),Hs=s=>_n(s,!1),Ks=(s,i)=>{let d=vt(i,s.workspacePath);n("openPath",{path:d,sessionId:s.sessionId}).catch(()=>{})},_s=(s,i)=>{ns(t,{sessionId:s.sessionId,filePath:i,workspacePath:s.workspacePath,fallbackOpenPath:d=>n("openPath",{path:d,sessionId:s.sessionId})}).catch(()=>{})};if(te.available===!1)return r.default.createElement("div",{ref:f,className:"sc-root","data-sc-theme":h},r.default.createElement("div",{className:"sc-unavailable"},r.default.createElement("div",{className:"sc-unavailable-card"},r.default.createElement("div",{className:"sc-unavailable-title"},c("unavailableTitle")),r.default.createElement("div",{className:"sc-unavailable-desc"},c("unavailableDesc")))));let qn=Et.filter(s=>s.startMin<vo||s.endMin>xo),qs=!p.showNight&&qn.length>0,Ne=p.showNight?0:8,rt=p.showNight?24:20,Un=(rt-Ne)*Me,cn=Pe(Dt.netMinutes,o),Us=Dt.overlapMinutes>0?c("netTooltipParallel",{net:cn,raw:Pe(Dt.rawMinutes,o),overlap:Pe(Dt.overlapMinutes,o)}):c("netTooltipSimple",{net:cn}),jn=new Date(l()),Wt=jn.getHours()*60+jn.getMinutes(),ln=H.includes(S)&&Wt>=Ne*60&&Wt<=rt*60,dn=(Wt-Ne*60)/60*Me,Gn=`54px repeat(${H.length}, minmax(0, 1fr))`,Ot=new Map;for(let s of H)Ot.set(s,[]);for(let s of Et){let i=Ot.get(s.date);i&&i.push(s)}let Yn=[],Vn=[];for(let s=Ne;s<=rt;s+=1){let i=(s-Ne)*Me,d=ln&&Math.abs(i-dn)<13;Yn.push(r.default.createElement("div",{key:`h-${s}`,className:"sc-hour-lbl",style:d?{top:`${i}px`,opacity:.16}:{top:`${i}px`}},String(s).padStart(2,"0"),":00")),s<rt&&Vn.push(r.default.createElement("div",{key:`half-${s}`,className:"sc-half-line",style:{top:`${10+i+Me/2}px`}}))}let js=ne.trim(),Xn=jt("sc-slide",Ct),Jn=p.includeInternal!==null?p.includeInternal:te.hideInternalByDefault===!1,un=oe.blockId!==""&&(oe.blockId===ot||!!(ft&&oe.data?.session?.id===ft.sessionId));return r.default.createElement("div",{ref:f,className:"sc-root","data-sc-theme":h},r.default.createElement("div",{ref:dt,className:"sc-stage",onClick:()=>{l()<Bn.current||(v&&k(!1),N&&Y(!1),_&&Q(""),ot&&We())}},r.default.createElement(vs,{locale:o,collapsed:tt,miniYear:P,miniMonth:A,miniAnim:Nt,onMiniAnimEnd:()=>g({dir:"",seq:0}),todayIso:S,focusedDate:I,visibleDates:H,monthPips:te.monthPips||{},agendaDates:st,agendaBlocksByDate:Ls,selectedBlockId:ot,selectedMsgIndex:he,query:ne,workspaces:Lt,activeWorkspaceIds:Is,wsDurationById:Ps,visibleWorkspaces:sn,scheduleUi:p,sortOpen:N,swatchOpenFor:_,swatchAnchorTop:ge,agendaScrollRef:Zt,dockSegRef:Tn,dockThumbRef:Cn,onMiniPrev:()=>$n(-1),onMiniNext:()=>$n(1),onSelectMiniDate:s=>Fn(s,{syncAgenda:!0}),onAgendaScroll:Ds,onSelectAgendaBlock:(s,i,d=0)=>{if(Se.current=null,D(s.date),!H.includes(s.date)){let L=H[H.length-1]||"";nt(s.date>L?"next":"prev"),E(p.span==="3day"?Qe(s.date,S):s.date)}let T=Sn.current;if(T){let L=(Math.max(Ne*60,s.startMin)-Ne*60)/60*Me;En.current=l()+450,T.scrollTop=Math.max(0,L-80)}let W=i.currentTarget.getBoundingClientRect();Kn(s,i,W,d)},onSetSideTab:s=>{s==="agenda"&&(qe.current={iso:I,subOffset:0,guardMs:240}),ae({sideTab:s})},onToggleAgendaGranularity:()=>ae({agendaGranularity:p.agendaGranularity==="message"?"block":"message"}),onToggleWsSection:()=>ae({wsSectionCollapsed:!p.wsSectionCollapsed}),onToggleSortOpen:()=>{Q(""),k(!1),Y(s=>!s)},onSelectSort:s=>{p.wsSortKey===s?ae({wsSortDir:p.wsSortDir==="asc"?"desc":"asc"}):ae({wsSortKey:s,wsSortDir:s==="name"?"asc":"desc"}),Y(!1)},onToggleWsShowAll:()=>ae({wsShowAll:!p.wsShowAll}),onToggleAllWorkspaces:(s,i)=>{let d=new Set(p.hiddenWorkspaceIds);for(let T of i)s?d.delete(T.id):d.add(T.id);ae({hiddenWorkspaceIds:Array.from(d)})},onToggleWorkspace:s=>{let i=new Set(p.hiddenWorkspaceIds);i.has(s)?i.delete(s):i.add(s),ae({hiddenWorkspaceIds:Array.from(i)})},onSoloWorkspace:s=>{let i=new Set(p.hiddenWorkspaceIds);for(let d of Lt)d.id===s.id?i.delete(d.id):i.add(d.id);ae({hiddenWorkspaceIds:Array.from(i)})},onToggleSwatchFor:(s,i)=>{if(Y(!1),k(!1),_===s){Q("");return}let d=i.currentTarget.getBoundingClientRect(),T=gt(),W=d.bottom-T.top+4;Ae(Math.max(12,Math.min(Math.max(40,(Number(T.height)||680)-96),W))),Q(s)},onPickWorkspaceSwatch:(s,i)=>{ae({wsColorMap:{...p.wsColorMap,[s]:i}}),Q("")}}),r.default.createElement("div",{className:"sc-main"},r.default.createElement("div",{className:"sc-bar"},r.default.createElement("div",{className:"sc-bar-left"},r.default.createElement("button",{type:"button",className:`sc-icon-btn${tt?"":" on"}`,title:c(tt?"expandSidebar":"collapseSidebar"),"aria-label":c(tt?"expandSidebar":"collapseSidebar"),onClick:s=>{s.stopPropagation(),ae({sideCollapsed:!tt})}},$("sidebar",14)),r.default.createElement("div",{className:"sc-nav-capsule"},r.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:c("prevPeriod"),"aria-label":c("prevPeriod"),onClick:s=>{s.stopPropagation(),zn(-1)}},$("prev",13)),r.default.createElement("button",{type:"button",onClick:s=>{s.stopPropagation(),Fn(S,{syncAgenda:!0,fadeIfSameWindow:!0})}},c("today")),r.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:c("nextPeriod"),"aria-label":c("nextPeriod"),onClick:s=>{s.stopPropagation(),zn(1)}},$("next",13))),r.default.createElement("div",{className:"sc-range-title"},ds(H,o)),r.default.createElement("div",{className:"sc-net-stat",title:Us},r.default.createElement("span",{className:"sc-net-lbl"},c("netLabel")),r.default.createElement("strong",null,cn)),te.partial||wn?r.default.createElement("span",{className:"sc-sync-pill"},te.partial?c("syncingProgress",{synced:te.syncedCount,total:te.totalCandidates}):c("syncingShort")):null),r.default.createElement("div",{className:"sc-bar-center"},r.default.createElement("div",{ref:kn,className:"sc-seg",onClick:s=>s.stopPropagation()},r.default.createElement("span",{ref:Mn,className:"sc-seg-thumb","aria-hidden":"true"}),[{key:"day",label:c("spanDay")},{key:"3day",label:c("span3Day")},{key:"week",label:c("spanWeek")}].map(s=>r.default.createElement("button",{key:s.key,type:"button",className:p.span===s.key?"on":"",onClick:()=>{We(),s.key!==p.span&&nt("fade"),E(s.key==="3day"?Qe(I,S):I),ae({span:s.key})}},s.label)))),r.default.createElement("div",{className:"sc-bar-right"},r.default.createElement("div",{className:"sc-search-wrap",onClick:s=>s.stopPropagation()},$("search",12),r.default.createElement("input",{type:"search",className:"sc-search",placeholder:c("searchPlaceholder"),value:R,onCompositionStart:()=>{en.current=!0},onCompositionEnd:s=>{en.current=!1;let i=s.currentTarget.value;le(i),re(i)},onChange:s=>{let i=s.currentTarget.value;le(i),en.current||re(i)}})),r.default.createElement("div",{className:"sc-pop-anchor"},r.default.createElement("button",{type:"button",className:`sc-icon-btn${v?" on":""}`,title:c("options"),"aria-label":c("options"),onClick:s=>{s.stopPropagation(),Y(!1),Q(""),k(i=>!i)}},$("sliders",13)),v?r.default.createElement("div",{className:"sc-opts-pop",onClick:s=>s.stopPropagation()},r.default.createElement("div",null,r.default.createElement("div",{className:"sc-opts-title"},c("optionsGapTitle")),r.default.createElement("div",{ref:Nn,className:"sc-seg compact"},r.default.createElement("span",{ref:In,className:"sc-seg-thumb","aria-hidden":"true"}),[15,30,60].map(s=>r.default.createElement("button",{key:s,type:"button",className:p.gapMinutes===s?"on":"",onClick:()=>ae({gapMinutes:s})},s,"m")))),r.default.createElement("div",null,r.default.createElement("div",{className:"sc-opts-title"},c("optionsDisplayTitle")),[{key:"includeArchived",label:c("optIncludeArchived")},{key:"hideShortBlocks",label:c("optHideShortBlocks")},{key:"showTurnBadge",label:c("optShowTurnBadge")},{key:"includeSidechat",label:c("optIncludeSidechat")},{key:"includeSubagent",label:c("optIncludeSubagent")},{key:"includeInternal",label:c("optIncludeInternal")},{key:"showNight",label:c("optShowNight")}].map(s=>{let i=s.key==="includeInternal"?Jn:!!p[s.key];return r.default.createElement("label",{key:s.key,className:"sc-opts-check"},r.default.createElement("span",null,s.label),r.default.createElement("input",{type:"checkbox",checked:i,onChange:()=>ae(s.key==="includeInternal"?{includeInternal:!Jn}:{[s.key]:!p[s.key]})}))})),r.default.createElement("div",{className:"sc-opts-divider"}),r.default.createElement("button",{type:"button",className:"sc-opts-settings-btn",onClick:()=>{k(!1),ve(!0)}},$("settings",13),r.default.createElement("span",null,c("manageHiddenWorkspaces")))):null))),Qt?r.default.createElement("div",{className:"sc-err-bar",role:"alert"},r.default.createElement("span",null,c("loadErrorPrefix"),Qt),r.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:()=>{lt(""),we(s=>s+1)}},c("retry"))):null,!Qt&&ke.length===0&&(wn||te.partial)?r.default.createElement("div",{className:"sc-banner"},r.default.createElement("span",null,te.partial&&te.totalCandidates>0?c("syncBannerFull",{synced:te.syncedCount,total:te.totalCandidates}):c("syncBannerLoading"))):null,qs?r.default.createElement("div",{className:"sc-banner"},r.default.createElement("span",null,c("nightBanner",{count:qn.length})),r.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:s=>{s.stopPropagation(),ae({showNight:!0})}},c("expand24h"))):null,r.default.createElement("div",{ref:Sn,className:"sc-cal-scroll",onScroll:Bs},r.default.createElement("div",{className:"sc-col-headers",style:{gridTemplateColumns:Gn}},r.default.createElement("div",{className:"sc-gutter-head"},No()),H.map(s=>{let i=Ot.get(s)||[],d=Xe(i),T=Number(s.slice(8,10)),W=it(s,o),L=new Date(`${s}T00:00:00`).getDay(),V=L===0||L===6,z=s===S,J=s===I,M=Math.min(100,Math.round(d.netMinutes/480*100)),ce=["sc-day-head"];return V&&ce.push("is-weekend"),z&&ce.push("is-today"),J&&ce.push("is-focused"),r.default.createElement("div",{key:s,className:ce.join(" "),onClick:$e=>{$e.stopPropagation(),D(s),At(s)}},r.default.createElement("div",{className:"sc-day-head-inner"},r.default.createElement("div",{className:"sc-day-left"},r.default.createElement("span",{className:"sc-day-wd"},W),r.default.createElement("span",{className:"sc-day-num"},T)),r.default.createElement("div",{className:"sc-day-right"},r.default.createElement("span",{className:"sc-day-dur"},d.netMinutes>0?Pe(d.netMinutes,o):"\u2014"),r.default.createElement("div",{className:"sc-day-bar-track"},r.default.createElement("div",{className:"sc-day-bar-fill",style:{width:`${M}%`}})))))})),r.default.createElement("div",{className:`sc-grid-body${Xn?` ${Xn}`:""}`,style:{gridTemplateColumns:Gn},onAnimationEnd:s=>{s.target===s.currentTarget&&_e({dir:"",seq:0})}},Vn,r.default.createElement("div",{className:"sc-gutter",style:{height:`${Un}px`}},Yn,ln?r.default.createElement("div",{className:"sc-now-lbl",style:{top:`${dn}px`}},ie(Wt)):null),H.map(s=>{let i=new Map,d=(Ot.get(s)||[]).filter(M=>M.endMin>Ne*60&&M.startMin<rt*60).map(M=>(i.set(M.id,{startMin:M.startMin,endMin:M.endMin}),{...M,startMin:Math.max(Ne*60,M.startMin),endMin:Math.min(rt*60,M.endMin)})),T=gn(d),W=new Date(`${s}T00:00:00`).getDay(),L=W===0||W===6,V=s===S,z=s===I,J=["sc-day-col"];return L&&J.push("is-weekend"),V&&J.push("is-today"),z&&J.push("is-focused"),r.default.createElement("div",{key:s,className:J.join(" "),style:{height:`${Un}px`,backgroundSize:`100% ${Me}px`}},V&&ln?r.default.createElement("div",{className:"sc-now-line",style:{top:`${dn}px`}}):null,T.map(M=>{let ce=100/Math.max(1,M.totalCols),$e=M.col*ce,Ge=i.get(M.id),ht=Ge?Ge.startMin:M.startMin,Fe=Ge?Ge.endMin:M.endMin,ze=(M.startMin-Ne*60)/60*Me,$t=(M.endMin-M.startMin)/60*Me,Ft=Math.max(qt,Math.round($t-2)),mt=Ns.get(M.workspaceId)||{id:M.workspaceId,path:M.workspacePath},Qn=De(mt,p.wsColorMap),Zn=M.id===ot,Gs=!!(Te&&M.groupKey===Te&&!Zn);return r.default.createElement(ms,{key:M.id,block:M,locale:o,displayStart:ht,displayEnd:Fe,topPx:ze,heightPx:Ft,leftPct:$e,colW:ce,barCss:`var(--sc-ws-${Qn})`,bgCss:`var(--sc-ws-${Qn}-bg)`,isSelected:Zn,isSibling:Gs,selectedMsgIndex:he,showTurnBadge:p.showTurnBadge,isScrollOpen:!!q[M.id],trimmedQuery:js,onOpenBlockDetail:Kn,onHoverGroup:x,onLeaveGroup:Ys=>{Te===Ys&&x("")},onToggleCardScroll:$s,onUnlockCardScroll:Fs,onEnterMsgTooltip:Ws,onMoveMsgTooltip:Os,onClearMsgTooltip:()=>xe(null)})}))})))),r.default.createElement(bs,{locale:o,block:ft,pos:de,dragged:ye,highlightMsgIndex:he,detail:un?oe.data:null,detailLoading:un&&oe.loading,detailError:un?oe.error:"",wsColorMap:p.wsColorMap,popRef:An,onStartDrag:Es,onOpenChat:s=>_t(t,s.sessionId),onArchiveSession:zs,onUnarchiveSession:Hs,onPreviewFile:_s,onOpenFileOs:Ks}),se?r.default.createElement("div",{ref:Pn,className:"sc-hover-tip",role:"tooltip",style:{left:`${It.current.left}px`,top:`${It.current.top}px`}},r.default.createElement("div",{className:"sc-hover-tip-meta"},"#",se.msg.index," \xB7 ",ie(se.msg.startMin),"\u2013",ie(se.msg.endMin)," \xB7 ",se.block.workspaceName,se.msg.foldedCount>0?` \xB7 ${c("foldedWakeupBadge",{count:se.msg.foldedCount})}`:""),r.default.createElement("div",{className:"sc-hover-tip-title"},se.msg.userPreview||se.block.title),se.msg.replyPreview?r.default.createElement("div",{className:"sc-hover-tip-snip"},se.msg.replyPreview):null):null,ee?r.default.createElement("div",{className:"sc-modal-backdrop",onClick:s=>{s.stopPropagation(),ve(!1)}},r.default.createElement("div",{className:"sc-modal-card",onClick:s=>s.stopPropagation()},r.default.createElement("div",{className:"sc-modal-head"},r.default.createElement("div",{className:"sc-modal-title"},c("settingsTitle")),r.default.createElement("button",{type:"button",className:"sc-icon-btn","aria-label":c("modalCloseAria"),onClick:()=>ve(!1)},$("close",14))),r.default.createElement("div",{className:"sc-modal-body"},r.default.createElement(Yt,{rpc:n,locale:o,theme:h,onSettingsChanged:()=>{we(s=>s+1),u&&u()}})))):null))}var Vt="dsh-session-cal-styles",Ms=`
.sc-root,
.sc-root *,
.sc-root *::before,
.sc-root *::after,
.sc-settings-root,
.sc-settings-root *,
.sc-settings-root *::before,
.sc-settings-root *::after {
  box-sizing: border-box;
  corner-shape: round !important;
}

.sc-root button,
.sc-root input,
.sc-root select,
.sc-settings-root button,
.sc-settings-root input {
  font-family: inherit;
  color: inherit;
}

/* \u2500\u2500 Root Theme Tokens (Dark default aligned with DSH) \u2500\u2500 */
.sc-root,
.sc-settings-root {
  --sc-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  --sc-font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  --sc-font-mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --sc-bg-base: var(--dsw-alias-bg-base, #16171a);
  --sc-bg-side: var(--dsw-alias-bg-layer-1, #1c1e22);
  --sc-bg-elev: var(--dsw-alias-card-fill, #22252b);
  --sc-bg-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06));
  --sc-bg-subtle: rgba(255, 255, 255, 0.045);
  --sc-bg-weekend: rgba(255, 255, 255, 0.018);
  --sc-bg-today-col: rgba(10, 132, 255, 0.045);
  --sc-bg-focus-col: rgba(10, 132, 255, 0.032);

  --sc-ink-1: var(--dsw-alias-label-primary, #f1f3f6);
  --sc-ink-2: var(--dsw-alias-label-secondary, #b2b8c2);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #7c838f);
  --sc-ink-muted: var(--dsw-alias-label-caption, #666c77);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.1));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.065));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.16));

  --sc-accent: #0a84ff;
  --sc-accent-hover: #2492ff;
  --sc-accent-soft: rgba(10, 132, 255, 0.18);
  --sc-accent-bd: rgba(10, 132, 255, 0.44);
  --sc-red: #ff5b4d;
  --sc-ok: #30d158;
  --sc-warn: #ff9f0a;

  --sc-seg-bg: rgba(255, 255, 255, 0.075);
  --sc-seg-thumb: rgba(255, 255, 255, 0.16);
  --sc-seg-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  --sc-pop-bg: #202329;
  --sc-pop-shadow: 0 18px 46px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(255, 255, 255, 0.09);
  --sc-tip-bg: #1d2026;
  --sc-sb-thumb: rgba(255, 255, 255, 0.18);
  --sc-sb-thumb-hover: rgba(255, 255, 255, 0.32);

  /* 8-Color Low-Saturation Mineral Workspace Palette (Dark) */
  --sc-ws-teal: #5da89a;
  --sc-ws-teal-bg: rgba(93, 168, 154, 0.19);
  --sc-ws-ochre: #d49c54;
  --sc-ws-ochre-bg: rgba(212, 156, 84, 0.19);
  --sc-ws-indigo: #7c92e6;
  --sc-ws-indigo-bg: rgba(124, 146, 230, 0.2);
  --sc-ws-terracotta: #d47b66;
  --sc-ws-terracotta-bg: rgba(212, 123, 102, 0.2);
  --sc-ws-moss: #84b36d;
  --sc-ws-moss-bg: rgba(132, 179, 109, 0.19);
  --sc-ws-plum: #b482cc;
  --sc-ws-plum-bg: rgba(180, 130, 204, 0.2);
  --sc-ws-umber: #b38e72;
  --sc-ws-umber-bg: rgba(179, 142, 114, 0.2);
  --sc-ws-steel: #7ba3c4;
  --sc-ws-steel-bg: rgba(123, 163, 196, 0.2);

  font-family: var(--sc-font);
  color: var(--sc-ink-1);
  -webkit-font-smoothing: antialiased;
}

/* \u2500\u2500 Native Light Theme Override \u2500\u2500 */
.sc-root[data-sc-theme="light"],
.sc-settings-root[data-sc-theme="light"] {
  --sc-bg-base: var(--dsw-alias-bg-base, #ffffff);
  --sc-bg-side: var(--dsw-alias-bg-layer-1, #f5f6fa);
  --sc-bg-elev: var(--dsw-alias-card-fill, #ffffff);
  --sc-bg-hover: rgba(15, 23, 42, 0.055);
  --sc-bg-subtle: rgba(15, 23, 42, 0.04);
  --sc-bg-weekend: rgba(15, 23, 42, 0.022);
  --sc-bg-today-col: rgba(0, 122, 255, 0.04);
  --sc-bg-focus-col: rgba(0, 122, 255, 0.026);

  --sc-ink-1: var(--dsw-alias-label-primary, #1c1c1e);
  --sc-ink-2: var(--dsw-alias-label-secondary, #48484e);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #6e6e73);
  --sc-ink-muted: var(--dsw-alias-label-caption, #86868b);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(15, 23, 42, 0.12));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(15, 23, 42, 0.075));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(15, 23, 42, 0.18));

  --sc-accent: #007aff;
  --sc-accent-hover: #0066d6;
  --sc-accent-soft: rgba(0, 122, 255, 0.12);
  --sc-accent-bd: rgba(0, 122, 255, 0.36);
  --sc-red: #e5483d;
  --sc-ok: #1f8a3e;
  --sc-warn: #c76f00;

  --sc-seg-bg: rgba(15, 23, 42, 0.065);
  --sc-seg-thumb: #ffffff;
  --sc-seg-thumb-shadow: 0 1px 3px rgba(15, 23, 42, 0.14), 0 0 0 0.5px rgba(15, 23, 42, 0.08);
  --sc-pop-bg: #ffffff;
  --sc-pop-shadow: 0 16px 42px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.1);
  --sc-tip-bg: #ffffff;
  --sc-sb-thumb: rgba(15, 23, 42, 0.2);
  --sc-sb-thumb-hover: rgba(15, 23, 42, 0.36);

  /* 8-Color Mineral Palette tuned for crisp contrast on Light canvas */
  --sc-ws-teal: #2d7d70;
  --sc-ws-teal-bg: rgba(45, 125, 112, 0.12);
  --sc-ws-ochre: #a86c1c;
  --sc-ws-ochre-bg: rgba(168, 108, 28, 0.12);
  --sc-ws-indigo: #465cc2;
  --sc-ws-indigo-bg: rgba(70, 92, 194, 0.12);
  --sc-ws-terracotta: #b54d38;
  --sc-ws-terracotta-bg: rgba(181, 77, 56, 0.12);
  --sc-ws-moss: #4d8038;
  --sc-ws-moss-bg: rgba(77, 128, 56, 0.12);
  --sc-ws-plum: #824d9e;
  --sc-ws-plum-bg: rgba(130, 77, 158, 0.12);
  --sc-ws-umber: #855e42;
  --sc-ws-umber-bg: rgba(133, 94, 66, 0.12);
  --sc-ws-steel: #3f6f96;
  --sc-ws-steel-bg: rgba(63, 111, 150, 0.12);
}

.sc-root {
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
  background: var(--sc-bg-base);
}

.sc-stage {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
  background: var(--sc-bg-base);
}

/* Custom thin scrollbars */
.sc-root ::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
.sc-root ::-webkit-scrollbar-track {
  background: transparent;
}
.sc-root ::-webkit-scrollbar-thumb {
  background: var(--sc-sb-thumb);
  border-radius: 99px;
}
.sc-root ::-webkit-scrollbar-thumb:hover {
  background: var(--sc-sb-thumb-hover);
}

/* \u2500\u2500 Collapsible Fantastical Sidebar \u2500\u2500 */
.sc-side {
  width: 266px;
  flex: 0 0 266px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--sc-bg-side);
  border-right: 1px solid var(--sc-bd-1);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1), flex-basis 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
  position: relative;
  overflow: hidden;
}
.sc-side.is-collapsed {
  width: 0;
  flex-basis: 0;
  border-right-color: transparent;
}
.sc-side-inner {
  width: 266px;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* \u2500\u2500 Mini-Month Calendar \u2500\u2500 */
.sc-mini {
  flex: 0 0 auto;
  padding: 10px 10px 2px;
  user-select: none;
}
.sc-mini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.sc-mini-title {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-family: var(--sc-font-display);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.sc-mini-year {
  color: var(--sc-red);
  font-weight: 600;
}
.sc-mini-nav {
  display: flex;
  gap: 2px;
}
.sc-mini-nav button {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.sc-mini-nav button:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-mini-dow {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 4px;
}
.sc-mini-dow span {
  text-align: center;
  font-size: 10px;
  font-weight: 600;
  color: var(--sc-ink-3);
}
.sc-mini-dow span.is-wknd {
  color: var(--sc-ink-muted);
}
.sc-mini-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 2px;
}
.sc-mini-cell {
  position: relative;
  height: 30px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  color: var(--sc-ink-1);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.sc-mini-cell.is-out {
  color: var(--sc-ink-muted);
  opacity: 0.55;
}
.sc-mini-cell.in-range::before {
  content: "";
  position: absolute;
  inset: 2px 0;
  background: var(--sc-accent-soft);
  z-index: 0;
}
.sc-mini-cell.range-start::before {
  border-top-left-radius: 99px;
  border-bottom-left-radius: 99px;
  left: 3px;
}
.sc-mini-cell.range-end::before {
  border-top-right-radius: 99px;
  border-bottom-right-radius: 99px;
  right: 3px;
}
.sc-mini-day {
  position: relative;
  z-index: 1;
  width: 21px;
  height: 21px;
  border-radius: 99px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  line-height: 1;
}
.sc-mini-cell:hover .sc-mini-day {
  background: var(--sc-bg-hover);
}
.sc-mini-cell.is-today .sc-mini-day {
  color: var(--sc-red);
  font-weight: 700;
}
.sc-mini-cell.is-focused .sc-mini-day {
  background: var(--sc-accent);
  color: #ffffff;
  font-weight: 700;
}
.sc-mini-cell.is-today.is-focused .sc-mini-day {
  background: var(--sc-red);
  color: #ffffff;
}
.sc-mini-pips {
  position: relative;
  z-index: 1;
  height: 4px;
  display: flex;
  align-items: center;
  gap: 2px;
}
.sc-mini-pip {
  width: 3.5px;
  height: 3.5px;
  border-radius: 99px;
}

/* \u2500\u2500 Sidebar Body (Agenda + Filter + Floating Bottom Dock) \u2500\u2500 */
.sc-side-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.sc-agenda-scroll {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 0 0 60px;
  scroll-behavior: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.sc-agenda-scroll::-webkit-scrollbar {
  display: none;
}
.sc-agenda-scroll > * {
  flex: 0 0 auto;
}
.sc-agenda-day {
  display: flex;
  flex-direction: column;
  margin-bottom: 6px;
}
.sc-agenda-head {
  position: sticky;
  top: 0;
  z-index: 3;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 10px 4px;
  margin-bottom: 2px;
  border-radius: 0;
  background: var(--sc-bg-side);
  box-shadow: 0 -2px 0 var(--sc-bg-side);
  font-size: 11px;
  border-bottom: 1px solid var(--sc-bd-2);
}
.sc-agenda-title {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
}
.sc-agenda-main {
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-agenda-day.is-today .sc-agenda-main {
  color: var(--sc-accent);
}
.sc-agenda-sub {
  font-size: 10.5px;
  font-weight: 400;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-agenda-dur {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-agenda-empty {
  padding: 4px 10px 5px 17px;
  font-size: 10.5px;
  color: var(--sc-ink-3);
  opacity: 0.65;
}
.sc-agenda-item {
  position: relative;
  width: 100%;
  border: none;
  background: transparent;
  padding: 4.5px 10px 4.5px 17px;
  margin: 0;
  border-radius: 0;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1px;
  transition: background-color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-agenda-item::before {
  content: "";
  position: absolute;
  left: 8px;
  top: 5px;
  bottom: 5px;
  width: 2.5px;
  border-radius: 1.5px;
  background: var(--sc-ag-bar, var(--sc-ink-3));
}
.sc-agenda-item:hover {
  background: var(--sc-bg-hover);
}
.sc-agenda-item:active {
  transform: scale(0.99);
}
.sc-agenda-item.is-selected {
  background: var(--sc-accent-soft);
}
.sc-agenda-item.is-match {
  background: rgba(255, 196, 0, 0.16);
}
.sc-root[data-sc-theme="light"] .sc-agenda-item.is-match {
  background: rgba(255, 180, 0, 0.18);
}
.sc-agenda-item-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10px;
  line-height: 1.35;
  color: var(--sc-ink-3);
}
.sc-agenda-item-left {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.sc-agenda-item-time {
  font-family: var(--sc-font-mono);
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
}
.sc-agenda-count-tag {
  font-family: var(--sc-font-mono);
  font-size: 9px;
  font-weight: 600;
  padding: 0 4px;
  height: 14px;
  line-height: 14px;
  border-radius: 999px;
  background: rgba(128, 128, 144, 0.2);
  color: var(--sc-ink-2);
  flex: 0 0 auto;
}
.sc-root[data-sc-theme="light"] .sc-agenda-count-tag {
  background: rgba(15, 23, 42, 0.08);
}
.sc-agenda-trigger-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 0 4px;
  height: 14px;
  line-height: 14px;
  border-radius: 4px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  flex: 0 0 auto;
}
.sc-agenda-item-ws {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 110px;
  text-align: right;
}
.sc-agenda-item-title {
  width: 100%;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--sc-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.35;
}

/* \u2500\u2500 Filter Pane (Workspaces Only) \u2500\u2500 */
.sc-filter-pane {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 10px 64px;
  gap: 6px;
  overflow: hidden;
}
.sc-sec {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.sc-sec-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px 2px 6px;
}
.sc-sec-toggle {
  border: none;
  background: transparent;
  padding: 2px 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sc-ink-2);
  cursor: pointer;
}
.sc-sec-chev {
  display: inline-block;
  transition: transform 140ms ease;
}
.sc-sec-chev.is-closed {
  transform: rotate(-90deg);
}
.sc-sec-actions {
  display: flex;
  align-items: center;
  gap: 3px;
  position: relative;
}
.sc-micro-btn {
  border: 1px solid var(--sc-bd-2);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  border-radius: 6px;
  height: 22px;
  padding: 0 6px;
  font-size: 10.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-micro-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
  border-color: var(--sc-bd-1);
}
.sc-micro-btn.on {
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  border-color: var(--sc-accent-bd);
}
.sc-link-btn {
  border: none;
  background: transparent;
  color: var(--sc-accent);
  font-size: 11px;
  padding: 2px 4px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-link-btn:hover {
  text-decoration: underline;
}

.sc-ws-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.sc-ws-scroll > * {
  flex: 0 0 auto;
}
.sc-ws-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 7px;
  cursor: pointer;
  font-size: 12px;
  user-select: none;
}
.sc-ws-row:hover {
  background: var(--sc-bg-hover);
}
.sc-ws-row.is-unchecked {
  opacity: 0.56;
}
.sc-check {
  width: 15px;
  height: 15px;
  flex: 0 0 15px;
  border-radius: 4px;
  border: 1.5px solid var(--sc-chk, var(--sc-accent));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: transparent;
}
.sc-check.is-checked {
  background: var(--sc-chk, var(--sc-accent));
}
.sc-swatch-dot {
  width: 10px;
  height: 10px;
  flex: 0 0 10px;
  border-radius: 99px;
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  cursor: pointer;
  padding: 0;
}
.sc-ws-name {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--sc-ink-1);
}
.sc-ws-dur {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-ws-solo {
  display: none;
  flex: 0 0 auto;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-elev);
  color: var(--sc-ink-2);
  border-radius: 5px;
  padding: 1px 5px;
  font-size: 10px;
  cursor: pointer;
}
.sc-ws-row:hover .sc-ws-solo {
  display: inline-flex;
}
.sc-ws-row:hover .sc-ws-dur {
  display: none;
}
.sc-ws-empty {
  padding: 16px 8px;
  text-align: center;
  font-size: 11.5px;
  color: var(--sc-ink-muted);
}

/* Sort menu & hoisted 8-swatch picker */
.sc-sort-menu {
  position: absolute;
  top: 26px;
  right: 0;
  z-index: 30;
  min-width: 130px;
  padding: 4px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sc-sort-menu button {
  border: none;
  background: transparent;
  padding: 6px 8px;
  border-radius: 6px;
  text-align: left;
  font-size: 12px;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.sc-sort-menu button:hover {
  background: var(--sc-bg-hover);
}
.sc-sort-menu button.on {
  color: var(--sc-accent);
  font-weight: 600;
}

.sc-swatch-pop {
  position: absolute;
  z-index: 40;
  padding: 8px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
}
.sc-swatch-grid {
  display: grid;
  grid-template-columns: repeat(4, 22px);
  gap: 6px;
}
.sc-swatch-opt {
  width: 22px;
  height: 22px;
  border-radius: 99px;
  border: 2px solid transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  padding: 0;
}
.sc-swatch-opt.on {
  border-color: var(--sc-ink-1);
}

/* \u2500\u2500 Floating Bottom Dock + Companion Granularity Button \u2500\u2500 */
.sc-dock-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 12px;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: none;
}
.sc-dock {
  pointer-events: auto;
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 99px;
  background: var(--sc-pop-bg);
  border: 1px solid var(--sc-bd-1);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
}
.sc-dock button {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  padding: 5px 13px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-dock button.on {
  color: var(--sc-ink-1);
}
.sc-gran-btn {
  pointer-events: auto;
  width: 34px;
  height: 34px;
  border-radius: 99px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-pop-bg);
  color: var(--sc-ink-2);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 11px;
  font-weight: 700;
  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
}
.sc-gran-btn:hover {
  background: var(--sc-bg-elev);
  color: var(--sc-ink-1);
}
.sc-gran-btn.is-msg {
  background: var(--sc-accent);
  border-color: var(--sc-accent);
  color: #ffffff;
}

/* \u2500\u2500 Main Calendar Column & 3-Group Toolbar \u2500\u2500 */
.sc-main {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--sc-bg-base);
  container-type: inline-size;
  container-name: scmain;
}

.sc-bar {
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-base);
}
.sc-bar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  width: 100%;
  container-type: inline-size;
  container-name: scbarleft;
}
.sc-bar-center {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: center;
  flex: 0 0 auto;
}
.sc-bar-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  min-width: 0;
  width: 100%;
}
.sc-icon-btn {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: 0 0 auto;
}
.sc-icon-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-icon-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}

.sc-nav-capsule {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--sc-bd-1);
  border-radius: 8px;
  background: var(--sc-bg-subtle);
  overflow: hidden;
  flex: 0 0 auto;
}
.sc-nav-capsule button {
  border: none;
  background: transparent;
  height: 26px;
  padding: 0 9px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-1);
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-nav-capsule button:hover {
  background: var(--sc-bg-hover);
}
.sc-nav-capsule .sc-nav-arrow {
  width: 26px;
  padding: 0;
  color: var(--sc-ink-2);
}

.sc-range-title {
  font-family: var(--sc-font-display);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
  color: var(--sc-ink-1);
  white-space: nowrap;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-net-stat {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 99px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--sc-ink-2);
  white-space: nowrap;
}
.sc-net-lbl {
  color: var(--sc-ink-3);
}
.sc-net-stat strong {
  font-family: var(--sc-font-mono);
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-sync-pill {
  flex: 0 0 auto;
  font-size: 11px;
  color: var(--sc-accent);
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-accent-bd);
  padding: 2px 8px;
  border-radius: 99px;
  white-space: nowrap;
}
@container scbarleft (max-width: 440px) {
  .sc-net-lbl {
    display: none;
  }
  .sc-net-stat {
    padding: 3px 7px;
  }
}
@container scbarleft (max-width: 370px) {
  .sc-net-stat {
    display: none;
  }
}

/* Segmented control with spring sliding thumb */
.sc-seg {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 9px;
  background: var(--sc-seg-bg);
  border: 1px solid var(--sc-bd-2);
}
.sc-seg-thumb {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  border-radius: 7px;
  background: var(--sc-seg-thumb);
  box-shadow: var(--sc-seg-thumb-shadow);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), width 240ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  opacity: 0;
}
.sc-dock .sc-seg-thumb {
  top: 3px;
  bottom: 3px;
  border-radius: 99px;
}
.sc-seg button {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  height: 24px;
  padding: 0 11px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-2);
  cursor: pointer;
  white-space: nowrap;
}
.sc-seg.compact button {
  height: 22px;
  padding: 0 9px;
  font-size: 11.5px;
}
.sc-seg button.on {
  color: var(--sc-ink-1);
}

.sc-search-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-3);
  width: 164px;
  max-width: 100%;
  transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 140ms ease, background-color 140ms ease;
}
.sc-search-wrap:focus-within {
  width: 204px;
  border-color: var(--sc-accent-bd);
  background: var(--sc-bg-elev);
}
@container scmain (max-width: 900px) {
  .sc-bar {
    grid-template-columns: minmax(0, 1fr) auto;
    row-gap: 7px;
  }
  .sc-bar-center {
    justify-self: end;
  }
  .sc-bar-right {
    grid-column: 1 / -1;
    justify-content: space-between;
  }
  .sc-search-wrap {
    width: 220px;
  }
  .sc-search-wrap:focus-within {
    width: 260px;
  }
}
.sc-search {
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 12px;
  color: var(--sc-ink-1);
}
.sc-search::placeholder {
  color: var(--sc-ink-muted);
}

/* Options Popover */
.sc-pop-anchor {
  position: relative;
}
.sc-opts-pop {
  position: absolute;
  top: 34px;
  right: 0;
  z-index: 45;
  width: 268px;
  padding: 12px;
  border-radius: 12px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sc-opts-title {
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-ink-3);
  margin-bottom: 6px;
  letter-spacing: 0.02em;
}
.sc-opts-check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 2px;
  font-size: 12px;
  color: var(--sc-ink-1);
  cursor: pointer;
}
.sc-opts-check input[type="checkbox"] {
  accent-color: var(--sc-accent);
  width: 14px;
  height: 14px;
  cursor: pointer;
}
.sc-opts-divider {
  height: 1px;
  background: var(--sc-bd-2);
}
.sc-opts-settings-btn {
  width: 100%;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}
.sc-opts-settings-btn:hover {
  background: var(--sc-bg-hover);
  border-color: var(--sc-bd-strong);
}

/* Banners */
.sc-banner {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 14px;
  font-size: 12px;
  color: var(--sc-ink-2);
  background: var(--sc-bg-subtle);
  border-bottom: 1px solid var(--sc-bd-2);
}
.sc-err-bar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 14px;
  font-size: 12px;
  color: var(--sc-red);
  background: rgba(255, 91, 77, 0.1);
  border-bottom: 1px solid rgba(255, 91, 77, 0.25);
}

/* \u2500\u2500 Time Grid \u2500\u2500 */
.sc-cal-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
}
.sc-cal-scroll > * {
  flex: 0 0 auto;
}
.sc-col-headers {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  background: var(--sc-bg-base);
  border-bottom: 1px solid var(--sc-bd-1);
}
.sc-gutter-head {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-muted);
  border-right: 1px solid var(--sc-bd-2);
}
.sc-day-head {
  min-width: 0;
  overflow: hidden;
  border-right: 1px solid var(--sc-bd-2);
  cursor: pointer;
  user-select: none;
  container-type: inline-size;
  container-name: sc-dayhead;
}
.sc-day-head-inner {
  padding: 8px 10px 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.sc-day-head:last-child {
  border-right: none;
}
.sc-day-head.is-weekend {
  background: var(--sc-bg-weekend);
}
.sc-day-head.is-today {
  background: var(--sc-bg-today-col);
}
.sc-day-head.is-focused {
  box-shadow: inset 0 -2px 0 var(--sc-accent);
}
.sc-day-left {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
}
.sc-day-wd {
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-ink-3);
  white-space: nowrap;
}
.sc-day-num {
  font-family: var(--sc-font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--sc-ink-1);
  white-space: nowrap;
}
.sc-day-head.is-today .sc-day-num {
  color: var(--sc-red);
}
.sc-day-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  min-width: 0;
  flex: 0 0 auto;
}
.sc-day-dur {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  white-space: nowrap;
}
.sc-day-bar-track {
  width: 46px;
  height: 3px;
  border-radius: 99px;
  background: var(--sc-bd-2);
  overflow: hidden;
}
.sc-day-bar-fill {
  height: 100%;
  background: var(--sc-accent);
  border-radius: 99px;
}
@container sc-dayhead (max-width: 138px) {
  .sc-day-head-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px 6px 5px;
  }
  .sc-day-left {
    justify-content: space-between;
  }
  .sc-day-num {
    font-size: 14px;
  }
  .sc-day-right {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }
  .sc-day-dur {
    font-size: 10px;
  }
  .sc-day-bar-track {
    flex: 1 1 auto;
    width: auto;
    min-width: 14px;
    max-width: 36px;
  }
}

.sc-grid-body {
  position: relative;
  display: grid;
  padding-top: 10px;
  padding-bottom: 18px;
}
.sc-half-line {
  position: absolute;
  left: 54px;
  right: 0;
  height: 0;
  border-top: 1px dashed var(--sc-bd-2);
  opacity: 0.65;
  pointer-events: none;
  z-index: 0;
}
.sc-gutter {
  position: relative;
  border-right: 1px solid var(--sc-bd-2);
  user-select: none;
}
.sc-hour-lbl {
  position: absolute;
  right: 7px;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-muted);
}
.sc-now-lbl {
  position: absolute;
  right: 4px;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  background: var(--sc-red);
  padding: 1px 4px;
  border-radius: 4px;
  z-index: 6;
}
.sc-day-col {
  position: relative;
  border-right: 1px solid var(--sc-bd-2);
  background-image: linear-gradient(to bottom, var(--sc-bd-2) 1px, transparent 1px);
  background-repeat: repeat-y;
}
.sc-day-col:last-child {
  border-right: none;
}
.sc-day-col.is-weekend {
  background-color: var(--sc-bg-weekend);
}
.sc-day-col.is-today {
  background-color: var(--sc-bg-today-col);
}
.sc-day-col.is-focused {
  background-color: var(--sc-bg-focus-col);
}
.sc-now-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  background: var(--sc-red);
  z-index: 5;
  pointer-events: none;
}
.sc-now-line::before {
  content: "";
  position: absolute;
  left: -3.5px;
  top: -3px;
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--sc-red);
}

/* \u2500\u2500 Flat Editorial Time-Block Cards (0px Square + 2.5px Left Accent Bar) \u2500\u2500 */
.sc-ev {
  position: absolute;
  z-index: 2;
  border-radius: 0;
  background: var(--sc-ev-bg, var(--sc-accent-soft));
  border-left: 2.5px solid var(--sc-ev-bar, var(--sc-accent));
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-right: 1px solid rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
  padding: 4px 6px 4px 7px;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  container-type: inline-size;
  container-name: sc-evcard;
  transition: filter 110ms ease, box-shadow 110ms ease;
}
.sc-root[data-sc-theme="light"] .sc-ev {
  border-top-color: rgba(15, 23, 42, 0.05);
  border-right-color: rgba(15, 23, 42, 0.06);
  border-bottom-color: rgba(15, 23, 42, 0.1);
}
.sc-ev:hover {
  z-index: 4;
  filter: brightness(1.06);
}
.sc-root[data-sc-theme="light"] .sc-ev:hover {
  filter: brightness(0.97);
}
.sc-ev.is-selected {
  z-index: 6;
  box-shadow: inset 0 0 0 1.5px var(--sc-ev-bar, var(--sc-accent)), 0 4px 14px rgba(0, 0, 0, 0.25);
}
.sc-ev.is-sibling {
  box-shadow: inset 0 0 0 1px var(--sc-ev-bar, var(--sc-accent));
}
.sc-ev.is-live {
  border-top: 1px dashed var(--sc-ev-bar, var(--sc-accent));
}
.sc-ev-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
  line-height: 1.2;
}
.sc-ev-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}
.sc-live-dot {
  width: 6px;
  height: 6px;
  flex: 0 0 6px;
  border-radius: 99px;
  background: var(--sc-ok);
  box-shadow: 0 0 6px var(--sc-ok);
}
.sc-ev-time {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 600;
  color: var(--sc-ink-2);
}
.sc-ev-ws {
  min-width: 0;
  font-size: 10.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-ev-badges {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 3px;
}
.sc-ev-pill {
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 5px;
  height: 15px;
  line-height: 15px;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.22);
  color: var(--sc-ink-1);
  border: none;
  white-space: nowrap;
}
.sc-root[data-sc-theme="light"] .sc-ev-pill {
  background: rgba(15, 23, 42, 0.085);
}
.sc-ev-count-pill {
  cursor: pointer;
}
.sc-ev-count-pill:hover {
  background: var(--sc-ev-bar, var(--sc-accent));
  color: #ffffff;
}
.sc-ev-count-pill.is-scroll-on {
  background: var(--sc-ev-bar, var(--sc-accent));
  color: #ffffff;
}

.sc-ev-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-ink-1);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-ev-snippet {
  font-size: 11px;
  color: var(--sc-ink-2);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* \u2500\u2500 A1+ Multi-Message Composite Card Rows (ZERO colored dots) \u2500\u2500 */
.sc-msg-list {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
  overflow: hidden;
}
.sc-msg-list.is-scroll {
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}
.sc-msg-list.is-scroll::-webkit-scrollbar {
  display: none;
}
.sc-msg-list > * {
  flex: 0 0 auto;
}
.sc-msg-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 18px;
  padding: 1px 4px;
  border-radius: 4px;
  cursor: pointer;
  min-width: 0;
}
.sc-msg-row:hover {
  background: rgba(255, 255, 255, 0.08);
}
.sc-root[data-sc-theme="light"] .sc-msg-row:hover {
  background: rgba(15, 23, 42, 0.065);
}
.sc-msg-row.is-active {
  background: rgba(255, 255, 255, 0.14);
}
.sc-root[data-sc-theme="light"] .sc-msg-row.is-active {
  background: rgba(0, 122, 255, 0.14);
}
.sc-msg-row.is-match {
  background: rgba(255, 196, 0, 0.22);
}
.sc-msg-time {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
}
.sc-msg-sched-tag {
  flex: 0 0 auto;
  font-size: 9.5px;
  font-weight: 700;
  padding: 0 4px;
  border-radius: 3px;
  background: rgba(255, 159, 10, 0.2);
  color: var(--sc-warn);
}
.sc-msg-text {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 11.5px;
  color: var(--sc-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-msg-inline-more {
  flex: 0 0 auto;
  border: none;
  border-radius: 4px;
  padding: 0 5px;
  height: 15px;
  font-size: 10px;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.25);
  color: var(--sc-ink-1);
  cursor: pointer;
}
.sc-root[data-sc-theme="light"] .sc-msg-inline-more {
  background: rgba(15, 23, 42, 0.1);
}
.sc-msg-more {
  border: none;
  background: transparent;
  padding: 1px 4px;
  text-align: left;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  cursor: pointer;
}
.sc-msg-more:hover {
  color: var(--sc-ink-1);
  text-decoration: underline;
}

/* Narrow-column container query cascade */
@container sc-evcard (max-width: 128px) {
  .sc-ev-time-end {
    display: none;
  }
}
@container sc-evcard (max-width: 96px) {
  .sc-ev-ws,
  .sc-msg-time {
    display: none;
  }
}

/* \u2500\u2500 A2 Direct-DOM Hover Tooltip \u2500\u2500 */
.sc-hover-tip {
  position: absolute;
  z-index: 60;
  width: 284px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--sc-tip-bg);
  box-shadow: var(--sc-pop-shadow);
  pointer-events: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sc-hover-tip-meta {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-hover-tip-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-ink-1);
  line-height: 1.35;
}
.sc-hover-tip-snip {
  font-size: 11.5px;
  color: var(--sc-ink-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* \u2500\u2500 Directional Non-Occluding Detail Popover (NO close \xD7) \u2500\u2500 */
.sc-pop {
  position: absolute;
  z-index: 50;
  width: 392px;
  max-width: calc(100% - 24px);
  border-radius: 12px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  overflow: visible;
  border-top: 3px solid var(--sc-pop-bar, var(--sc-accent));
}
.sc-pop-caret {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--sc-pop-bg);
  transform: rotate(45deg);
  pointer-events: none;
}
.sc-pop.is-right .sc-pop-caret {
  left: -5px;
  border-left: 1px solid var(--sc-bd-1);
  border-bottom: 1px solid var(--sc-bd-1);
}
.sc-pop.is-left .sc-pop-caret {
  right: -5px;
  border-right: 1px solid var(--sc-bd-1);
  border-top: 1px solid var(--sc-bd-1);
}
.sc-pop-head {
  flex: 0 0 auto;
  padding: 11px 14px 10px;
  border-radius: 9px 9px 0 0;
  overflow: hidden;
  border-bottom: 1px solid var(--sc-bd-2);
  cursor: grab;
  user-select: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sc-pop-head:active {
  cursor: grabbing;
}
.sc-pop-head-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sc-pop-ws-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sc-pop-bar, var(--sc-accent));
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-pop-ws-dot {
  width: 8px;
  height: 8px;
  border-radius: 99px;
  background: var(--sc-pop-bar, var(--sc-accent));
  flex: 0 0 8px;
}
.sc-pop-badges {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.sc-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 99px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  color: var(--sc-ink-2);
}
.sc-badge.is-live {
  background: rgba(48, 209, 88, 0.16);
  border-color: rgba(48, 209, 88, 0.36);
  color: var(--sc-ok);
}
.sc-badge.is-warn {
  background: rgba(255, 159, 10, 0.16);
  border-color: rgba(255, 159, 10, 0.34);
  color: var(--sc-warn);
}
.sc-pop-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--sc-ink-1);
  line-height: 1.35;
}
.sc-pop-meta {
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-3);
}

.sc-pop-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 10px 14px;
  gap: 12px;
}
.sc-pop-body > * {
  flex: 0 0 auto;
}
.sc-pop-sec-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-ink-3);
  margin-bottom: 6px;
}
.sc-pop-turns {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.sc-pop-turn {
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 140ms ease, background 140ms ease;
}
.sc-pop-turn.is-highlighted {
  border-color: var(--sc-accent);
  background: var(--sc-accent-soft);
}
.sc-pop-turn-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-pop-turn-idx {
  font-weight: 700;
  color: var(--sc-accent);
}
.sc-pop-turn-user {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--sc-ink-1);
  line-height: 1.45;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.sc-pop-turn-reply {
  font-size: 11.5px;
  color: var(--sc-ink-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Touched file chips */
.sc-file-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.sc-file-chip {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  border-radius: 7px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  overflow: hidden;
}
.sc-file-chip-main {
  border: none;
  background: transparent;
  padding: 4px 7px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-1);
  cursor: pointer;
  min-width: 0;
  max-width: 220px;
}
.sc-file-chip-main span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-file-chip-main:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-accent);
}
.sc-file-chip-act {
  border: none;
  border-left: 1px solid var(--sc-bd-2);
  background: transparent;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sc-ink-3);
  cursor: pointer;
}
.sc-file-chip-act:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}

.sc-pop-foot {
  flex: 0 0 auto;
  padding: 10px 14px;
  border-radius: 0 0 12px 12px;
  border-top: 1px solid var(--sc-bd-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Shared Buttons (explicit primary hover specificity!) */
.sc-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
}
.sc-btn:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  border-color: var(--sc-bd-strong);
}
.sc-btn:disabled {
  opacity: 0.48;
  cursor: default;
}
.sc-btn.sc-btn-primary {
  background: var(--sc-accent);
  border-color: var(--sc-accent);
  color: #ffffff;
}
.sc-btn.sc-btn-primary:hover:not(:disabled) {
  background: var(--sc-accent-hover);
  border-color: var(--sc-accent-hover);
  color: #ffffff;
}
.sc-btn.sc-btn-danger {
  color: var(--sc-red);
  border-color: rgba(255, 91, 77, 0.35);
}
.sc-btn.sc-btn-danger:hover:not(:disabled) {
  background: rgba(255, 91, 77, 0.12);
}

/* File chip right-click context menu */
.sc-ctx-menu {
  position: fixed;
  z-index: 90;
  min-width: 178px;
  padding: 5px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sc-ctx-menu button {
  border: none;
  background: transparent;
  padding: 6px 10px;
  border-radius: 6px;
  text-align: left;
  font-size: 12px;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.sc-ctx-menu button:hover {
  background: var(--sc-bg-hover);
}

/* \u2500\u2500 Settings Panel & Modal \u2500\u2500 */
.sc-modal-backdrop {
  position: absolute;
  inset: 0;
  z-index: 70;
  background: rgba(0, 0, 0, 0.46);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.sc-modal-card {
  width: 560px;
  max-width: 100%;
  max-height: 85vh;
  border-radius: 14px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.sc-modal-head {
  flex: 0 0 auto;
  padding: 13px 16px;
  border-bottom: 1px solid var(--sc-bd-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sc-modal-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-modal-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 14px 16px 18px;
}
.sc-settings-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
}
.sc-settings-desc {
  font-size: 12px;
  color: var(--sc-ink-3);
  line-height: 1.5;
  margin: 0;
}
.sc-settings-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
}
.sc-settings-sec-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sc-ink-1);
}
.sc-settings-ws-list {
  max-height: 210px;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sc-settings-ws-list > * {
  flex: 0 0 auto;
}
.sc-settings-ws-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border-radius: 7px;
  cursor: pointer;
}
.sc-settings-ws-item:hover {
  background: var(--sc-bg-hover);
}
.sc-settings-ws-item input[type="checkbox"] {
  accent-color: var(--sc-accent);
  width: 15px;
  height: 15px;
}
.sc-settings-ws-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.sc-settings-ws-name {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-ink-1);
  display: flex;
  align-items: center;
  gap: 6px;
}
.sc-settings-ws-path {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-prefix-form {
  display: flex;
  gap: 6px;
}
.sc-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-elev);
  color: var(--sc-ink-1);
  font-size: 12px;
  outline: none;
}
.sc-input:focus {
  border-color: var(--sc-accent);
}
.sc-prefix-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.sc-prefix-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 7px;
  background: var(--sc-bg-elev);
  border: 1px solid var(--sc-bd-2);
  font-family: var(--sc-font-mono);
  font-size: 11.5px;
}
.sc-settings-status {
  font-size: 11.5px;
  color: var(--sc-ok);
}

/* \u2500\u2500 Grid & Mini-Month One-Shot Directional Slide Animations (scoped + distinct A/B keyframes) \u2500\u2500 */
@keyframes scSlideNextA {
  from {
    opacity: 0.45;
    transform: translate3d(18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlideNextB {
  from {
    opacity: 0.45;
    transform: translate3d(18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlidePrevA {
  from {
    opacity: 0.45;
    transform: translate3d(-18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scSlidePrevB {
  from {
    opacity: 0.45;
    transform: translate3d(-18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes scFadeInA {
  from {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}
@keyframes scFadeInB {
  from {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}
.sc-root .sc-slide-next-a {
  animation: scSlideNextA 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-next-b {
  animation: scSlideNextB 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-prev-a {
  animation: scSlidePrevA 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-prev-b {
  animation: scSlidePrevB 190ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root .sc-slide-fade-a {
  animation: scFadeInA 160ms ease-out;
}
.sc-root .sc-slide-fade-b {
  animation: scFadeInB 160ms ease-out;
}

.sc-unavailable {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.sc-unavailable-card {
  max-width: 380px;
  padding: 20px 22px;
  border-radius: 12px;
  background: var(--sc-bg-elev);
  border: 1px solid var(--sc-bd-1);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sc-unavailable-title {
  font-size: 15px;
  font-weight: 700;
}
.sc-unavailable-desc {
  font-size: 12.5px;
  color: var(--sc-ink-3);
  line-height: 1.5;
}
`;function Mt(e){let t=bt(e,"locale");if(t&&typeof t.getLocale=="function")try{let n=t.getLocale();if(typeof n=="string")return Ht(n);if(n&&typeof n=="object")return Ht(n.id||n.locale)}catch{}return typeof navigator<"u"&&navigator.language?Ht(navigator.language):"zh"}function Ts(e){let[t,n]=Z.default.useState(()=>Mt(e));return Z.default.useEffect(()=>{let o=bt(e,"locale");if(n(Mt(e)),o&&typeof o.subscribe=="function")try{let a=o.subscribe(()=>n(Mt(e)));return typeof a=="function"?a:void 0}catch{return}},[e]),t}var Xt=class extends Z.default.Component{constructor(t){super(t),this.state={hasError:!1,message:""}}static getDerivedStateFromError(t){return{hasError:!0,message:String(t?.message||t||"Render error")}}render(){return this.state.hasError?Z.default.createElement("div",{className:"sc-unavailable"},Z.default.createElement("div",{className:"sc-unavailable-card"},Z.default.createElement("div",{className:"sc-unavailable-title"},"Session Calendar Error"),Z.default.createElement("div",{className:"sc-unavailable-desc"},this.state.message))):this.props.children}};function Io(e){let t=!!(e&&e.active),n=e&&e.size||16;return Z.default.createElement("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block",flex:"0 0 auto",opacity:t?1:.86}},Z.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"3",stroke:"currentColor",strokeWidth:"1.9"}),Z.default.createElement("path",{d:"M3 9.2H21",stroke:"currentColor",strokeWidth:"1.7"}),Z.default.createElement("path",{d:"M8 2.8V6.2M16 2.8V6.2",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),Z.default.createElement("rect",{x:"6.5",y:"12",width:"4.8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.9"}),Z.default.createElement("rect",{x:"6.5",y:"16",width:"8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.65"}),Z.default.createElement("rect",{x:"13",y:"12",width:"4.5",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.75"}))}function Po(e){let t=ts(),n=new Set,o=0,a=()=>{o+=1;for(let h of n)try{h()}catch{}};e.effect(()=>{if(typeof document>"u")return;let h=document.getElementById(Vt);return h||(h=document.createElement("style"),h.id=Vt,h.setAttribute("data-sc-style","1"),document.head.appendChild(h)),h.textContent=Ms,()=>{let S=document.getElementById(Vt);S&&S.parentNode&&S.parentNode.removeChild(S),n=new Set}});function u(){let h=Ts(e),[S,b]=Z.default.useState(o);return Z.default.useEffect(()=>{let p=()=>b(o);return n.add(p),()=>{n.delete(p)}},[]),Z.default.createElement(Xt,null,Z.default.createElement(ks,{ctx:e,rpc:t,locale:h,externalRefreshSeq:S,onSettingsChanged:a}))}function l(){let h=Ts(e);return Z.default.createElement(Xt,null,Z.default.createElement(Yt,{rpc:t,locale:h,onSettingsChanged:a}))}let c=()=>pe(Mt(e))("pluginTitle"),f=()=>pe(Mt(e))("settingsTitle");e.slots.inject("main",()=>e.slots.register({name:"main",key:"session-cal"},u)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"session-cal",order:25,label:c},Io)),e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"session-cal",order:62,label:f,inject:()=>({})},l))}var Ao={inject:["slots"],apply:Po};return eo(Lo);})();

    const mod = __scModule && (__scModule.default || __scModule)
    if (mod && typeof mod.__factory === 'function') return mod.__factory(require)
    return mod
  },
})
