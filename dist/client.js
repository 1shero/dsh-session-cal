window.__ModuleLoader__.load({
  id: "dsh-session-cal",
  factory: function (require) {
"use strict";var __scModule=(()=>{var Rs=Object.create;var zt=Object.defineProperty;var eo=Object.getOwnPropertyDescriptor;var to=Object.getOwnPropertyNames;var no=Object.getPrototypeOf,so=Object.prototype.hasOwnProperty;var Ge=(t=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(e,n)=>(typeof require<"u"?require:e)[n]}):t)(function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')});var oo=(t,e)=>{for(var n in e)zt(t,n,{get:e[n],enumerable:!0})},ns=(t,e,n,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of to(e))!so.call(t,a)&&a!==n&&zt(t,a,{get:()=>e[a],enumerable:!(o=eo(e,a))||o.enumerable});return t};var Ye=(t,e,n)=>(n=t!=null?Rs(no(t)):{},ns(e||!t||!t.__esModule?zt(n,"default",{value:t,enumerable:!0}):n,t)),ro=t=>ns(zt({},"__esModule",{value:!0}),t);var $o={};oo($o,{default:()=>Oo});var Z=Ye(Ge("react"),1);function Ft(t){let e=String(t||"").trim().toLowerCase();return e.startsWith("en")?"en":(e.startsWith("zh"),"zh")}var Ht=Object.freeze({zh:Object.freeze({teal:"\u677E\u7EFF",ochre:"\u6696\u8D6D",indigo:"\u9752\u9EDB",terracotta:"\u8D64\u9676",moss:"\u82D4\u7EFF",plum:"\u7EDB\u7D2B",umber:"\u8336\u8910",steel:"\u94C5\u84DD"}),en:Object.freeze({teal:"Teal",ochre:"Ochre",indigo:"Indigo",terracotta:"Terracotta",moss:"Moss",plum:"Plum",umber:"Umber",steel:"Steel"})}),De={zh:{pluginTitle:"\u4F1A\u8BDD\u65E5\u7A0B",settingsTitle:"\u4F1A\u8BDD\u65E5\u7A0B",today:"\u4ECA\u5929",prevPeriod:"\u4E0A\u4E00\u5468\u671F",nextPeriod:"\u4E0B\u4E00\u5468\u671F",prevMonth:"\u4E0A\u4E2A\u6708",nextMonth:"\u4E0B\u4E2A\u6708",expandSidebar:"\u5C55\u5F00\u65E5\u5386\u4FA7\u680F",collapseSidebar:"\u6536\u8D77\u65E5\u5386\u4FA7\u680F",netLabel:"\u51C0\u6295\u5165",netTooltipSimple:"\u51C0\u6295\u5165 {net}",netTooltipParallel:"\u51C0\u6295\u5165 {net} \xB7 \u7D2F\u8BA1 {raw} \xB7 \u5E76\u884C +{overlap}",syncingShort:"\u540C\u6B65\u4E2D\u2026",syncingProgress:"\u540C\u6B65\u4E2D {synced}/{total}",syncBannerFull:"\u6B63\u5728\u5EFA\u7ACB\u65E5\u7A0B\u7D22\u5F15\uFF08{synced}/{total}\uFF09\u2026 \u9996\u6B21\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\u53EF\u80FD\u9700\u6570\u79D2\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u5237\u65B0",syncBannerLoading:"\u6B63\u5728\u52A0\u8F7D\u65E5\u7A0B\u2026",spanDay:"\u65E5",span3Day:"\u4E09\u5929",spanWeek:"\u5468",searchPlaceholder:"\u641C\u7D22\u7528\u6237\u6D88\u606F\u3001\u6807\u9898\u6216\u5DE5\u4F5C\u533A\u2026",options:"\u9009\u9879",closePanelTitle:"\u5173\u95ED\u5E76\u8FD4\u56DE\u5BF9\u8BDD (Esc)",closePanelAction:"\u8FD4\u56DE\u5BF9\u8BDD",optionsGapTitle:"\u9759\u9ED8\u5206\u6BB5\u95F4\u9694",optionsDisplayTitle:"\u663E\u793A\u4E0E\u8FC7\u6EE4",optIncludeArchived:"\u663E\u793A\u5DF2\u5F52\u6863\u4F1A\u8BDD",optHideShortBlocks:"\u9690\u85CF\u6781\u77ED\u5BF9\u8BDD\uFF081\u8F6E\u22642\u5206\uFF09",optShowMessageBadge:"\u5361\u7247\u663E\u793A\u6D88\u606F\u6761\u6570\u5FBD\u7AE0",optHideWeekMsgTime:"\u5468\u89C6\u56FE\u9690\u85CF\u6D88\u606F\u65F6\u95F4",optIncludeSidechat:"\u5305\u542B\u987A\u4FBF\u95EE\uFF08Sidechat\uFF09",optIncludeSubagent:"\u5305\u542B\u5B50\u667A\u80FD\u4F53",optIncludeInternal:"\u5305\u542B\u5185\u90E8 Agent \u5DE5\u4F5C\u533A",optShowNight:"\u663E\u793A 00:00\u201324:00 \u5168\u5929",manageHiddenWorkspaces:"\u7BA1\u7406\u9690\u85CF\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u8FC7\u6EE4\u2026",nightBanner:"\u5F53\u524D\u89C6\u56FE\u6709 {count} \u6761\u591C\u95F4\u8BB0\u5F55\uFF0800:00\u201308:00 \u6216 20:00\u201324:00\uFF09",expand24h:"\u5C55\u5F00 24 \u5C0F\u65F6\u89C6\u56FE",loadErrorPrefix:"\u65E5\u7A0B\u52A0\u8F7D\u5931\u8D25\uFF1A",retry:"\u91CD\u8BD5",unavailableTitle:"\u4F1A\u8BDD\u65E5\u7A0B\u6682\u4E0D\u53EF\u7528",unavailableDesc:"Host \u4F1A\u8BDD\u65E5\u7A0B\u670D\u52A1\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u3002",dockAgenda:"\u6E05\u5355",dockFilter:"\u7B5B\u9009",granularityToMessage:"\u5207\u6362\u4E3A\u9010\u6761\u7528\u6237\u6D88\u606F\u663E\u793A",granularityToBlock:"\u5207\u6362\u4E3A\u6309\u65F6\u95F4\u5757\u805A\u5408\u663E\u793A",granularityBlockBadge:"\u5757",granularityMsgBadge:"\u6761",agendaEmptyDay:"\u65E0\u8BB0\u5F55",agendaNoMatch:"\u65E0\u5339\u914D\u8BB0\u5F55",filterWorkspaces:"\u5DE5\u4F5C\u533A",filterShowAll:"\u5168\u90E8",filterActiveOnly:"\u672C\u671F",filterSort:"\u6392\u5E8F",sortUpdatedAt:"\u6309\u6700\u8FD1\u6D3B\u8DC3",sortCreatedAt:"\u6309\u521B\u5EFA\u65F6\u95F4",sortName:"\u6309\u540D\u79F0",selectAll:"\u5168\u9009",deselectAll:"\u5168\u4E0D\u9009",soloAction:"\u4EC5\u770B",noActiveWorkspaces:"\u5F53\u524D\u65F6\u95F4\u7A97\u53E3\u5185\u65E0\u6D3B\u8DC3\u5DE5\u4F5C\u533A",changeSwatchTitle:"\u5207\u6362\u5DE5\u4F5C\u533A\u989C\u8272",msgCountUnit:"{count}\u6761",msgCountScrollOn:"{count}\u6761 \u2195",turnCountUnit:"{count}\u8F6E",unlockCardScrollTitle:"\u70B9\u51FB\u5207\u6362\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5168\u90E8 {count} \u6761\u6D88\u606F",lockCardScrollTitle:"\u70B9\u51FB\u6536\u8D77\u5757\u5185\u6EDA\u52A8",moreMessagesTall:"+ \u5176\u4F59 {count} \u6761\u6D88\u606F",moreMessagesShortTitle:"\u70B9\u51FB\u5207\u6362\u5230\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5176\u4F59 {count} \u6761\u6D88\u606F",foldedWakeupTooltip:"\u542B {count} \u6B21\u540E\u53F0\u5524\u9192\u5DF2\u81EA\u52A8\u6298\u53E0",foldedWakeupBadge:"+{count} \u5524\u9192",scheduledCronTag:"\u5B9A\u65F6",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} \u5206\u652F",forkSharedTitle:"\u6B64\u6BB5\u5386\u53F2\u4E0E\u5176\u4ED6 {count} \u4E2A\u5206\u652F\u5171\u4EAB\uFF0C\u5DF2\u6309\u6D3B\u8DC3\u4E3B\u7EBF\u4F18\u5148\u5F52\u5C5E\u5230\u672C\u4F1A\u8BDD",liveBadge:"\u8FDB\u884C\u4E2D",archivedBadge:"\u5DF2\u5F52\u6863",sidechatBadge:"\u987A\u4FBF\u95EE",subagentBadge:"\u5B50\u667A\u80FD\u4F53",internalBadge:"\u5185\u90E8",popoverMessagesHeader:"\u65F6\u95F4\u5757\u5185\u7528\u6237\u6D88\u606F\uFF08{count}\uFF09",popoverFilesHeader:"\u6D89\u53CA\u6587\u4EF6\uFF08{count}\uFF09",popoverLoading:"\u6B63\u5728\u52A0\u8F7D\u6D88\u606F\u8BE6\u60C5\u2026",popoverLoadError:"\u52A0\u8F7D\u8BE6\u60C5\u5931\u8D25",popoverNoMessages:"\u8BE5\u65F6\u95F4\u5757\u6682\u65E0\u7528\u6237\u6D88\u606F\u6587\u672C",popoverOpenChat:"\u5728\u5BF9\u8BDD\u9875\u6253\u5F00",popoverArchive:"\u5F52\u6863\u4F1A\u8BDD",popoverUnarchive:"\u53D6\u6D88\u5F52\u6863",popoverDraggingHint:"\u6309\u4F4F\u9876\u680F\u53EF\u62D6\u52A8",fileOpenSidebarTitle:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8\uFF08\u82E5\u4E0D\u53EF\u7528\u5C06\u7528\u7CFB\u7EDF\u6253\u5F00\uFF09",fileOpenOsTitle:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileCopyPathTitle:"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",fileCopiedToast:"\u5DF2\u590D\u5236\u8DEF\u5F84",fileMenuPreview:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8",fileMenuOpenOs:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileMenuCopyPath:"\u590D\u5236\u5B8C\u6574\u8DEF\u5F84",settingsSubtitle:"\u88AB\u6392\u9664\u7684\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u5173\u952E\u8BCD\u4F1A\u8BDD\u4E0D\u4F1A\u51FA\u73B0\u5728\u65E5\u7A0B\u3001\u8FC7\u6EE4\u5217\u8868\u548C\u51C0\u6295\u5165\u7EDF\u8BA1\u4E2D\uFF1B\u672A\u5F52\u5C5E\u4EFB\u4F55\u5DE5\u4F5C\u533A\u7684\u6E38\u79BB/\u540E\u53F0\u4F1A\u8BDD\u5DF2\u81EA\u52A8\u6392\u9664\u3002",settingsKnownTitle:"\u5DF2\u77E5\u5DE5\u4F5C\u533A\uFF08\u52FE\u9009\u4EE5\u6C38\u4E45\u9690\u85CF\uFF09",settingsNoKnownWorkspaces:"\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u7684\u5DE5\u4F5C\u533A",settingsHiddenByPrefixTag:"\u5DF2\u88AB\u8DEF\u5F84\u89C4\u5219\u9690\u85CF",settingsPrefixTitle:"\u6309\u76EE\u5F55\u8DEF\u5F84\u524D\u7F00\u6C38\u4E45\u9690\u85CF",settingsPrefixDesc:"\u5339\u914D\u8BE5\u76EE\u5F55\u53CA\u5176\u5168\u90E8\u5B50\u76EE\u5F55\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u4E0E\u659C\u6760\u65B9\u5411\uFF09\u3002",settingsPrefixPlaceholder:"\u4F8B\u5982\uFF1AD:\\scratch \u6216 /tmp/demos",settingsAddPrefix:"\u6DFB\u52A0\u89C4\u5219",settingsRemovePrefix:"\u79FB\u9664",settingsNoPrefixes:"\u6682\u65E0\u81EA\u5B9A\u4E49\u8DEF\u5F84\u524D\u7F00\u89C4\u5219",settingsKeywordTitle:"\u6309\u4F1A\u8BDD\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4",settingsKeywordDesc:"\u4F1A\u8BDD\u6807\u9898\u6216\u9996\u6761\u6D88\u606F\u5305\u542B\u4EFB\u4E00\u5173\u952E\u8BCD\u65F6\u6C38\u4E45\u9690\u85CF\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\uFF09\u3002",settingsKeywordPlaceholder:"\u4F8B\u5982\uFF1A\u6458\u8981\u5668\u3001\u6D4B\u8BD5\u3001\u9762\u5305\u673A",settingsAddKeyword:"\u6DFB\u52A0\u5173\u952E\u8BCD",settingsNoKeywords:"\u6682\u65E0\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4\u89C4\u5219",settingsInternalTitle:"\u5185\u90E8\u5DE5\u4F5C\u533A\u8FC7\u6EE4",settingsInternalToggle:"\u9ED8\u8BA4\u9690\u85CF\u63D2\u4EF6\u5185\u90E8\u5DE5\u4F5C\u533A\uFF08internal-workspace/* \u7B49\uFF09",settingsCacheTitle:"\u672C\u5730 SQLite \u6D3E\u751F\u7D22\u5F15\u7F13\u5B58",settingsCacheMeta:"\u5DF2\u7D22\u5F15 {sessions} \u4E2A\u4F1A\u8BDD \xB7 {turns} \u6761\u8F6E\u6B21 \xB7 {size}",settingsRebuildCache:"\u91CD\u5EFA\u7D22\u5F15\u7F13\u5B58",settingsRebuildingCache:"\u6B63\u5728\u91CD\u5EFA\u2026",settingsRebuildDone:"\u7F13\u5B58\u5DF2\u6E05\u7A7A\uFF0C\u5C06\u5728\u4E0B\u6B21\u67E5\u770B\u65E5\u7A0B\u65F6\u81EA\u52A8\u91CD\u5EFA\u3002",settingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",settingsClose:"\u5173\u95ED",modalCloseAria:"\u5173\u95ED\u8BBE\u7F6E\u7A97\u53E3",unitHour:"h",unitMin:"m",weekdayShort:["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],weekdayFull:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"]},en:{pluginTitle:"Session Calendar",settingsTitle:"Session Calendar",today:"Today",prevPeriod:"Previous period",nextPeriod:"Next period",prevMonth:"Previous month",nextMonth:"Next month",expandSidebar:"Expand calendar sidebar",collapseSidebar:"Collapse calendar sidebar",netLabel:"Net",netTooltipSimple:"Net duration {net}",netTooltipParallel:"Net {net} \xB7 Raw {raw} \xB7 Parallel +{overlap}",syncingShort:"Syncing\u2026",syncingProgress:"Syncing {synced}/{total}",syncBannerFull:"Indexing sessions ({synced}/{total})\u2026 Initial scan may take a few seconds and refreshes automatically.",syncBannerLoading:"Loading schedule\u2026",spanDay:"Day",span3Day:"3 Days",spanWeek:"Week",searchPlaceholder:"Search messages, titles, workspaces\u2026",options:"Options",closePanelTitle:"Close & return to conversation (Esc)",closePanelAction:"Back to Chat",optionsGapTitle:"Silent Gap Clustering",optionsDisplayTitle:"Display & Filters",optIncludeArchived:"Show archived sessions",optHideShortBlocks:"Hide short chats (1 turn \u22642m)",optShowMessageBadge:"Show message count badge",optHideWeekMsgTime:"Hide message times in Week view",optIncludeSidechat:"Include Sidechat",optIncludeSubagent:"Include subagents",optIncludeInternal:"Include internal agent workspaces",optShowNight:"Show full 00:00\u201324:00 day",manageHiddenWorkspaces:"Manage hidden workspaces & title filters\u2026",nightBanner:"{count} night item(s) outside 08:00\u201320:00 in this view",expand24h:"Show 24-hour view",loadErrorPrefix:"Failed to load schedule: ",retry:"Retry",unavailableTitle:"Session Calendar Unavailable",unavailableDesc:"The Host schedule service is not ready yet. Please retry shortly.",dockAgenda:"Agenda",dockFilter:"Filter",granularityToMessage:"Switch to per-message Agenda",granularityToBlock:"Switch to per-block Agenda",granularityBlockBadge:"Blk",granularityMsgBadge:"Msg",agendaEmptyDay:"No records",agendaNoMatch:"No matches",filterWorkspaces:"Workspaces",filterShowAll:"All",filterActiveOnly:"Active",filterSort:"Sort",sortUpdatedAt:"Recently active",sortCreatedAt:"Created time",sortName:"Name",selectAll:"All",deselectAll:"None",soloAction:"Only",noActiveWorkspaces:"No active workspaces in this window",changeSwatchTitle:"Pick workspace color",msgCountUnit:"{count}",msgCountScrollOn:"{count} \u2195",turnCountUnit:"{count}t",unlockCardScrollTitle:"Scroll inside card to view all {count} messages",lockCardScrollTitle:"Collapse in-card scroll",moreMessagesTall:"+ {count} more messages",moreMessagesShortTitle:"Click to scroll through {count} more messages",foldedWakeupTooltip:"{count} background wakeup(s) folded",foldedWakeupBadge:"+{count} auto",scheduledCronTag:"Cron",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} fork",forkSharedTitle:"Shared with {count} other fork(s); assigned to active mainline",liveBadge:"Live",archivedBadge:"Archived",sidechatBadge:"Sidechat",subagentBadge:"Subagent",internalBadge:"Internal",popoverMessagesHeader:"User messages in block ({count})",popoverFilesHeader:"Touched files ({count})",popoverLoading:"Loading details\u2026",popoverLoadError:"Failed to load details",popoverNoMessages:"No user prompt text in this time block",popoverOpenChat:"Open in Chat",popoverArchive:"Archive",popoverUnarchive:"Unarchive",popoverDraggingHint:"Drag header to move",fileOpenSidebarTitle:"Preview in session right sidebar (falls back to OS open)",fileOpenOsTitle:"Open with default system app",fileCopyPathTitle:"Copy file path",fileCopiedToast:"Copied path",fileMenuPreview:"Preview in right sidebar",fileMenuOpenOs:"Open in OS",fileMenuCopyPath:"Copy full path",settingsSubtitle:"Excluded workspaces and title-keyword matches never appear in the calendar, filters, or net duration. Detached non-workspace sessions are automatically excluded.",settingsKnownTitle:"Known Workspaces (check to permanently hide)",settingsNoKnownWorkspaces:"No registered workspaces detected yet",settingsHiddenByPrefixTag:"Hidden by path prefix",settingsPrefixTitle:"Hide by Directory Path Prefix",settingsPrefixDesc:"Matches the directory and all subdirectories (case- and slash-insensitive).",settingsPrefixPlaceholder:"e.g. D:\\scratch or /tmp/demos",settingsAddPrefix:"Add Rule",settingsRemovePrefix:"Remove",settingsNoPrefixes:"No custom path prefix rules",settingsKeywordTitle:"Filter by Session Title Keyword",settingsKeywordDesc:"Permanently hides sessions whose title or opening prompt contains any keyword (case-insensitive).",settingsKeywordPlaceholder:"e.g. summarizer, smoke test, scratch",settingsAddKeyword:"Add Keyword",settingsNoKeywords:"No title keyword rules",settingsInternalTitle:"Internal Workspace Filtering",settingsInternalToggle:"Hide plugin internal workspaces by default (internal-workspace/*)",settingsCacheTitle:"Local SQLite Derived Index Cache",settingsCacheMeta:"{sessions} sessions \xB7 {turns} turns \xB7 {size}",settingsRebuildCache:"Rebuild Index Cache",settingsRebuildingCache:"Rebuilding\u2026",settingsRebuildDone:"Index cache cleared. It will rebuild automatically on next schedule load.",settingsSaved:"Settings saved",settingsClose:"Close",modalCloseAria:"Close settings modal",unitHour:"h",unitMin:"m",weekdayShort:["S","M","T","W","T","F","S"],weekdayFull:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}};function ve(t){let e=De[t]||De.zh;return function(o,a){let u=String(e[o]??De.zh[o]??o);return a?u.replace(/\{(\w+)\}/g,(l,c)=>a[c]!=null?String(a[c]):`{${c}}`):u}}function ss(t){let e=Math.max(0,Number(t)||0);return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}var io="/api/session-cal/rpc";function os(t=io){return async function(n,o={}){let a=await fetch(t,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,payload:o})}),u=null;try{u=await a.json()}catch{u=null}if(!a.ok){let l=u&&typeof u=="object"&&typeof u.error=="string"?String(u.error):`HTTP ${a.status}`;throw new Error(l)}return u}}function Ve(t,e){if(!t||typeof t.get!="function")return null;try{return t.get(e)||null}catch{return null}}function vt(t,e){let n=String(t||"").trim();if(!n)return"";if(/^[a-zA-Z]:[\\/]/.test(n)||n.startsWith("\\\\")||n.startsWith("/"))return n;let o=String(e||"").trim().replace(/[\\/]+$/,"");if(!o)return n;let a=o.includes("\\")?"\\":"/",u=n.replace(/^\.[\\/]/,"").replace(/[\\/]+/g,a);return`${o}${a}${u}`}function ao(t,e,n){let o=String(t||"").trim(),a=String(e||"").trim().replace(/\\/g,"/").replace(/^\.\//,""),u=String(n||"").trim().replace(/\\/g,"/").replace(/\/+$/,"");if(u){let c=a.toLowerCase(),g=u.toLowerCase();c===g?a="":c.startsWith(`${g}/`)&&(a=a.slice(u.length+1))}let l=a.split("/").filter(c=>c.length>0).map(c=>encodeURIComponent(c)).join("/");return`dsh-resource://file/session/${encodeURIComponent(o)}/${l}`}function Kt(t,e){let n=String(e||"").trim();if(!n)return!1;let o=Ve(t,"uiWorkspace");if(!o||typeof o.openSession!="function")return!1;try{return o.openSession(n),!0}catch{return!1}}function rs(t){let e=Ve(t,"layout");return!!(e&&typeof e.selectPanel=="function")}function gn(t){let e=Ve(t,"layout");if(!e||typeof e.selectPanel!="function")return!1;try{return e.selectPanel(null),(e.panelInfo&&typeof e.panelInfo.getSnapshot=="function"?e.panelInfo.getSnapshot()?.activePanelId:void 0)==="session-cal"&&e.selectPanel("conversation"),!0}catch{try{return e.selectPanel("conversation"),!0}catch{return!1}}}function pn(t){if(typeof t=="string")return t.trim();if(t&&typeof t=="object"){let e=t;return String(e.sessionId||e.id||"").trim()}return""}function co(t,e,n=4e3){return!t||typeof t.getSnapshot!="function"?new Promise(o=>setTimeout(()=>o(!0),120)):pn(t.getSnapshot())===e?Promise.resolve(!0):typeof t.subscribe!="function"?new Promise(o=>setTimeout(()=>o(!0),180)):new Promise(o=>{let a=!1,u,l=g=>{if(!a){if(a=!0,clearTimeout(c),typeof u=="function")try{u()}catch{}o(g)}},c=setTimeout(()=>{l(pn(t.getSnapshot?.())===e)},n);try{u=t.subscribe(()=>{pn(t.getSnapshot?.())===e&&l(!0)})}catch{l(!1)}})}async function is(t,e){let n=String(e.sessionId||"").trim(),o=vt(e.filePath,e.workspacePath),a=Ve(t,"sidebarRight");if(n&&a&&typeof a.openResource=="function"&&Kt(t,n)&&await co(a.mounted,n,e.waitTimeoutMs??4e3))try{let c=ao(n,e.filePath,e.workspacePath);return await Promise.resolve(a.openResource(c)),{ok:!0,via:"sidebarRight"}}catch{}if(o&&typeof e.fallbackOpenPath=="function")try{return await e.fallbackOpenPath(o),{ok:!0,via:"hostOpenPath"}}catch{return{ok:!1,via:"none"}}return{ok:!1,via:"none"}}var r=Ye(Ge("react"),1);var _o=Object.freeze({"runtime-context":!0,"repeat-tool-reminder":!0,"goal-continuation":!0,"background-command-completed":!0,"team-member-completed":!0,"session-compaction":!0,"system-reminder":!0}),Uo=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0}),jo=Object.freeze({"agent-message":!0,cron:!0,schedule:!0,webhook:!0}),Go=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0,"agent-message":!0}),Yo=Object.freeze({cron:!0,schedule:!0,webhook:!0});var He=Object.freeze(["teal","ochre","indigo","terracotta","moss","plum","umber","steel"]);var Zo=Object.freeze([15,30,60]),Me=64,qt=42;var lo=6e4;function as(t){let e=String(t||"").trim().toLowerCase(),n=2166136261;for(let a=0;a<e.length;a+=1)n^=e.charCodeAt(a),n=Math.imul(n,16777619);let o=(n>>>0)%He.length;return He[o]}function uo(t){return typeof t=="number"&&Number.isFinite(t)?Math.max(-840,Math.min(840,Math.round(t))):new Date().getTimezoneOffset()}function xt(t,e){let n=uo(e),o=new Date(t-n*lo),a=o.getUTCFullYear(),u=String(o.getUTCMonth()+1).padStart(2,"0"),l=String(o.getUTCDate()).padStart(2,"0");return`${a}-${u}-${l}`}function Xe(t){let e=Array.isArray(t)?t:[];if(e.length===0)return{netMinutes:0,rawMinutes:0,overlapMinutes:0};let n=new Map,o=0;for(let u of e){if(!u||!u.date)continue;let l=Math.max(0,Math.min(1440,Number(u.startMin)||0)),c=Math.max(l+1,Math.min(1440,Number(u.endMin)||l+1));o+=c-l;let g=n.get(u.date);g||(g=[],n.set(u.date,g)),g.push([l,c])}let a=0;for(let u of n.values()){u.sort((g,m)=>g[0]-m[0]||g[1]-m[1]);let l=u[0][0],c=u[0][1];for(let g=1;g<u.length;g+=1){let[m,S]=u[g];m<=c?S>c&&(c=S):(a+=c-l,l=m,c=S)}a+=c-l}return{netMinutes:Math.round(a),rawMinutes:Math.round(o),overlapMinutes:Math.max(0,Math.round(o-a))}}function fn(t,e={}){let n=Array.isArray(t)?t.slice():[];if(n.length===0)return[];let o=e.pxPerHour||Me,u=(e.minBlockPx||qt)/o*60,l=h=>Math.max(h.endMin,h.startMin+u);n.sort((h,p)=>h.startMin-p.startMin||l(p)-l(h)||h.id.localeCompare(p.id));let c=[],g=[n[0]],m=l(n[0]);for(let h=1;h<n.length;h+=1){let p=n[h];if(p.startMin<m){g.push(p);let X=l(p);X>m&&(m=X)}else c.push(g),g=[p],m=l(p)}c.push(g);let S=[];for(let h of c){let p=[],X=[];for(let W of h){let N=-1;for(let K=0;K<p.length;K+=1)if(p[K]<=W.startMin){N=K;break}N===-1?(N=p.length,p.push(l(W))):p[N]=l(W),X.push({block:W,col:N})}let G=Math.max(1,p.length);for(let W of X)S.push({...W.block,col:W.col,totalCols:G})}return S}var cs=Object.freeze(He.map(t=>Object.freeze({key:t,cssVar:`--sc-ws-${t}`,bgVar:`--sc-ws-${t}-bg`})));function ls(t,e="zh"){return Ht[e]&&Ht[e][t]||Ht.zh[t]||t}function Be(t,e){let n=String(t&&t.id||"");if(n&&e&&Object.prototype.hasOwnProperty.call(e,n)){let o=e[n];if(He.includes(o))return o}return t&&t.defaultSwatch&&He.includes(t.defaultSwatch)?t.defaultSwatch:as(String(t&&(t.path||t.id)||""))}function we(t){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(t||""));if(!e){let n=new Date;return new Date(n.getFullYear(),n.getMonth(),n.getDate())}return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]))}function yt(t){let e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${n}-${o}`}function Je(t,e){let n=we(t);return n.setDate(n.getDate()+Math.trunc(Number(e)||0)),yt(n)}function hn(t,e){let n=we(t),o=we(e),a=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),u=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate());return Math.round((a-u)/864e5)}function po(t){let e=we(t),n=e.getDay(),o=n===0?-6:1-n;return e.setDate(e.getDate()+o),yt(e)}function Qe(t,e){let n=hn(t,e),o=Math.ceil(n/3);return Je(e,o*3)}function mn(t,e,n){let o=t||n||xt(Date.now());if(e==="day")return[o];if(e==="week"){let l=po(o);return Array.from({length:7},(c,g)=>Je(l,g))}let u=Qe(o,n||o);return[Je(u,-2),Je(u,-1),u]}function bn(t,e){let o=new Date(t,e,1).getDay(),a=o===0?6:o-1,u=new Date(t,e,1-a),l=[];for(let c=0;c<42;c+=1){let g=new Date(u.getFullYear(),u.getMonth(),u.getDate()+c),m=g.getDay();l.push({iso:yt(g),day:g.getDate(),inMonth:g.getMonth()===e&&g.getFullYear()===t,isWeekend:m===0||m===6})}return l}function vn(t,e,n=[]){let o=new Date(t,e,1),a=new Date(t,e+1,0),u=new Date(o.getFullYear(),o.getMonth(),o.getDate()-21),l=new Date(a.getFullYear(),a.getMonth(),a.getDate()+35),c=yt(u),g=yt(l);for(let h of n)h&&(h<c&&(c=h),h>g&&(g=h));let m=Math.min(180,Math.max(1,hn(g,c)+1)),S=[];for(let h=0;h<m;h+=1)S.push(Je(c,h));return S}function ds(t,e,n){let o=vn(e,n,t),a=bn(e,n),u=o[0]||t[0]||xt(Date.now()),l=o[o.length-1]||t[t.length-1]||u,c=a[0].iso,g=a[a.length-1].iso,m=h=>we(h).getTime(),S=h=>{let p=we(h);return new Date(p.getFullYear(),p.getMonth(),p.getDate()+1).getTime()-1};return{rangeStartMs:m(u),rangeEndMs:S(l),monthStartMs:m(c),monthEndMs:S(g),tzOffsetMin:new Date().getTimezoneOffset()}}function ct(t,e){let n=String(e||"").trim().toLowerCase();return n?`${t.userPreview||""}
${t.replyPreview||""}`.toLowerCase().includes(n):!0}function go(t,e){let n=String(e||"").trim().toLowerCase();if(!n||`${t.title||""}
${t.sessionTitle||""}
${t.workspaceName||""}
${t.snippet||""}`.toLowerCase().includes(n))return!0;if(Array.isArray(t.messages)){for(let a of t.messages)if(ct(a,n))return!0}return!1}function wt(t,e={}){let n=Array.isArray(t)?t:[],o=Array.isArray(e.visibleDates)?new Set(e.visibleDates):null,a=e.ignoreWorkspaceVisibility?null:e.visibleWorkspaces||null,u=e.includeArchived!==!1,l=e.hideShortBlocks===!0,c=String(e.query||"").trim();return n.filter(g=>!(!g||o&&!o.has(g.date)||!u&&g.archived||l&&!g.isLive&&(g.turnCount||0)<=1&&(g.durationMin||0)<=2||a&&g.workspaceId&&a[g.workspaceId]===!1||c&&!go(g,c)))}function us(t,e={}){let n=wt(t,{...e,ignoreWorkspaceVisibility:!0}),o=new Set;for(let a of n)a.workspaceId&&o.add(a.workspaceId);return o}function ps(t,e="updatedAt",n="desc"){let o=Array.isArray(t)?t.slice():[],a=n==="asc"?1:-1;return o.sort((u,l)=>{if(e==="name"){let c=String(u.name||"").localeCompare(String(l.name||""),void 0,{sensitivity:"base"});if(c!==0)return c*a}else if(e==="createdAt"){let c=(Number(u.createdAt)||0)-(Number(l.createdAt)||0);if(c!==0)return c*a}else{let c=(Number(u.updatedAt)||0)-(Number(l.updatedAt)||0);if(c!==0)return c*a}return String(u.id||"").localeCompare(String(l.id||""))}),o}var fo=392,ho=300,mo=420,Ae=10,Ke=12;function gs(t,e,n){let o=Number(e.left)||0,a=Number(e.top)||0,u=Math.max(320,Number(e.width)||(Number(e.right)||1e3)-o),l=Math.max(260,Number(e.height)||(Number(e.bottom)||680)-a),c=(Number(t.left)||o)-o,g=t.right!=null?Number(t.right)-o:c+(Number(t.width)||160),m=(Number(t.top)||a)-a,S=t.bottom!=null?Number(t.bottom)-a:m+(Number(t.height)||44),h=(m+S)/2,p=Math.min(fo,u-Ke*2),X=Math.max(220,Math.min(540,l-Ke*2)),G=Math.min(mo,X),W=u-g-Ke,N=c-Ke,K="right",I=p,D=g+Ae;if(W>=p+Ae)K="right",I=p,D=g+Ae;else if(N>=p+Ae)K="left",I=p,D=c-I-Ae;else if(Math.max(W,N)>=ho+Ae)W>=N?(K="right",I=Math.min(p,Math.floor(W-Ae)),D=g+Ae):(K="left",I=Math.min(p,Math.floor(N-Ae)),D=c-I-Ae);else{K="center",I=p;let ee=typeof n=="number"&&Number.isFinite(n)?n-o:u/2;D=Math.max(Ke,Math.min(u-I-Ke,ee-I/2))}let E=h-G*.36;E=Math.max(Ke,Math.min(l-G-Ke,E));let B=Math.max(22,Math.min(G-22,h-E));return{left:Math.round(D),top:Math.round(E),width:Math.round(I),placement:K,caretTop:Math.round(B),maxHeight:Math.round(X)}}function xn(t,e,n){let o=Number(n.left)||0,a=Number(n.top)||0,u=Math.max(300,Number(n.width)||1e3),l=Math.max(240,Number(n.height)||680),c=290,g=98,m=t-o,S=e-a,h=m+14;h+c>u-10&&(h=Math.max(10,m-c-14));let p=S+14;return p+g>l-10&&(p=Math.max(10,S-g-12)),{left:Math.round(h),top:Math.round(p)}}function re(t){let e=Math.max(0,Math.min(1440,Math.round(Number(t)||0))),n=Math.floor(e/60),o=e%60;return`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function Le(t,e="zh"){let n=Math.max(0,Math.round(Number(t)||0));if(n===0)return"0m";let o=Math.floor(n/60),a=n%60;return o===0?`${a}m`:a===0?`${o}h`:`${o}h ${a}m`}function at(t,e="zh"){let n=we(t);return(De[e]||De.zh).weekdayFull[n.getDay()]||""}function fs(t,e="zh"){if(!Array.isArray(t)||t.length===0)return"";let n=we(t[0]),o=we(t[t.length-1]),a=n.getFullYear(),u=n.getMonth()+1,l=n.getDate(),c=o.getFullYear(),g=o.getMonth()+1,m=o.getDate();if(e==="en"){let S=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return t.length===1?`${S[u-1]} ${l}, ${a}`:a===c&&u===g?`${S[u-1]} ${l}\u2013${m}, ${a}`:a===c?`${S[u-1]} ${l} \u2013 ${S[g-1]} ${m}, ${a}`:`${S[u-1]} ${l}, ${a} \u2013 ${S[g-1]} ${m}, ${c}`}return t.length===1?`${a}\u5E74${u}\u6708${l}\u65E5`:a===c&&u===g?`${a}\u5E74${u}\u6708${l}\u65E5\u2013${m}\u65E5`:a===c?`${a}\u5E74${u}\u6708${l}\u65E5\u2013${g}\u6708${m}\u65E5`:`${a}\u5E74${u}\u6708${l}\u65E5\u2013${c}\u5E74${g}\u6708${m}\u65E5`}function hs(t,e,n="zh"){return n==="en"?{month:["January","February","March","April","May","June","July","August","September","October","November","December"][e]||"",year:String(t)}:{month:`${e+1}\u6708`,year:`${t}\u5E74`}}function ms(t){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(t||""));return e?`${Number(e[2])}/${Number(e[3])}`:String(t||"")}function bs(t,e,n="zh"){let o=hn(t,e);return n==="en"?o===0?"Today":o===-1?"Yesterday":o===1?"Tomorrow":at(t,"en"):o===0?"\u4ECA\u5929":o===-1?"\u6628\u5929":o===1?"\u660E\u5929":at(t,"zh")}var b=Ye(Ge("react"),1);function O(t,e=14){let n={width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{display:"block",flex:"0 0 auto"}};switch(t){case"calendar":return b.default.createElement("svg",{...n},b.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"2.5"}),b.default.createElement("path",{d:"M3 9.5H21M8 2.8V6M16 2.8V6"}),b.default.createElement("path",{d:"M7.5 13.5H11.5M7.5 17H14.5"}));case"sidebar":return b.default.createElement("svg",{...n},b.default.createElement("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),b.default.createElement("path",{d:"M9 4V20"}));case"prev":return b.default.createElement("svg",{...n},b.default.createElement("polyline",{points:"15 18 9 12 15 6"}));case"next":return b.default.createElement("svg",{...n},b.default.createElement("polyline",{points:"9 18 15 12 9 6"}));case"search":return b.default.createElement("svg",{...n},b.default.createElement("circle",{cx:"11",cy:"11",r:"7"}),b.default.createElement("line",{x1:"20.5",y1:"20.5",x2:"16.2",y2:"16.2"}));case"sliders":return b.default.createElement("svg",{...n},b.default.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),b.default.createElement("line",{x1:"4",y1:"12",x2:"20",y2:"12"}),b.default.createElement("line",{x1:"4",y1:"18",x2:"20",y2:"18"}),b.default.createElement("circle",{cx:"9",cy:"6",r:"2",fill:"currentColor",stroke:"none"}),b.default.createElement("circle",{cx:"15",cy:"12",r:"2",fill:"currentColor",stroke:"none"}),b.default.createElement("circle",{cx:"10",cy:"18",r:"2",fill:"currentColor",stroke:"none"}));case"list":return b.default.createElement("svg",{...n},b.default.createElement("line",{x1:"8",y1:"6",x2:"20",y2:"6"}),b.default.createElement("line",{x1:"8",y1:"12",x2:"20",y2:"12"}),b.default.createElement("line",{x1:"8",y1:"18",x2:"20",y2:"18"}),b.default.createElement("circle",{cx:"4.5",cy:"6",r:"1.2",fill:"currentColor",stroke:"none"}),b.default.createElement("circle",{cx:"4.5",cy:"12",r:"1.2",fill:"currentColor",stroke:"none"}),b.default.createElement("circle",{cx:"4.5",cy:"18",r:"1.2",fill:"currentColor",stroke:"none"}));case"filter":return b.default.createElement("svg",{...n},b.default.createElement("polygon",{points:"3 5 21 5 14 13.5 14 19 10 21 10 13.5 3 5"}));case"check":return b.default.createElement("svg",{...n,strokeWidth:2.6},b.default.createElement("polyline",{points:"20 6 9 17 4 12"}));case"sort":return b.default.createElement("svg",{...n},b.default.createElement("path",{d:"M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"}));case"external":return b.default.createElement("svg",{...n},b.default.createElement("path",{d:"M14 4h6v6M10 14L20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"}));case"archive":return b.default.createElement("svg",{...n},b.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),b.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),b.default.createElement("path",{d:"M10 13h4"}));case"unarchive":return b.default.createElement("svg",{...n},b.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),b.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),b.default.createElement("path",{d:"M12 16.5v-5M9.5 14L12 11.5 14.5 14"}));case"file":return b.default.createElement("svg",{...n},b.default.createElement("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),b.default.createElement("polyline",{points:"14 3 14 8 19 8"}));case"copy":return b.default.createElement("svg",{...n},b.default.createElement("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),b.default.createElement("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}));case"settings":return b.default.createElement("svg",{...n},b.default.createElement("circle",{cx:"12",cy:"12",r:"3"}),b.default.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"}));case"refresh":return b.default.createElement("svg",{...n},b.default.createElement("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),b.default.createElement("polyline",{points:"21 3 21 9 15 9"}));case"clock":return b.default.createElement("svg",{...n},b.default.createElement("circle",{cx:"12",cy:"12",r:"9"}),b.default.createElement("polyline",{points:"12 7 12 12 15.5 14"}));case"blocks":return b.default.createElement("svg",{...n,strokeWidth:1.7},b.default.createElement("rect",{x:"4",y:"4.5",width:"16",height:"6",rx:"1.5"}),b.default.createElement("rect",{x:"4",y:"13.5",width:"16",height:"6",rx:"1.5"}));case"messages":return b.default.createElement("svg",{...n,strokeWidth:1.8},b.default.createElement("path",{d:"M4 6h16M4 12h16M4 18h11"}),b.default.createElement("circle",{cx:"19",cy:"18",r:"1.5",fill:"currentColor",stroke:"none"}));case"close":return b.default.createElement("svg",{...n},b.default.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),b.default.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"}));case"plus":return b.default.createElement("svg",{...n},b.default.createElement("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),b.default.createElement("line",{x1:"5",y1:"12",x2:"19",y2:"12"}));case"trash":return b.default.createElement("svg",{...n},b.default.createElement("polyline",{points:"3 6 5 6 21 6"}),b.default.createElement("path",{d:"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20L5 6"}));default:return null}}function _t(t,e,n,o=""){let a=b.default.useRef(""),u=b.default.useRef(""),l=b.default.useRef(!1);(typeof window<"u"?b.default.useLayoutEffect:b.default.useEffect)(()=>{let g=t.current,m=e.current;if(!g||!m)return;let S=g.querySelector("button.on");if(!S){m.style.opacity="0";return}let h=S.offsetLeft,p=S.offsetWidth;if(p<=0)return;let X=l.current&&a.current!==n&&u.current===o;if(a.current=n,u.current=o,l.current=!0,X)m.style.transform=`translate3d(${h}px, 0, 0)`,m.style.width=`${p}px`,m.style.opacity="1";else{let G=m.style.transition;m.style.transition="none",m.style.transform=`translate3d(${h}px, 0, 0)`,m.style.width=`${p}px`,m.style.opacity="1",m.offsetWidth,m.style.transition=G}},[n,o])}function Ut(t,e){if(!e||!e.dir||!e.seq)return"";let n=e.seq%2===0?"a":"b";return`${t}-${e.dir}-${n}`}function vs(t){let e=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(String(t||""));if(e)return .2126*Number(e[1])+.7152*Number(e[2])+.0722*Number(e[3]);let n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t||"").trim());if(n){let o=n[1];o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let a=parseInt(o.slice(0,2),16),u=parseInt(o.slice(2,4),16),l=parseInt(o.slice(4,6),16);return .2126*a+.7152*u+.0722*l}return null}function xs(t){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,n=document.body,o=(e.getAttribute("data-theme")||e.getAttribute("data-color-mode")||n?.getAttribute("data-theme")||"").toLowerCase();if(o.includes("light"))return"light";if(o.includes("dark"))return"dark";try{let a=t||n||e,l=window.getComputedStyle(a).getPropertyValue("--dsw-alias-bg-base").trim(),c=vs(l);if(c!==null)return c>=145?"light":"dark";let g=n?window.getComputedStyle(n).backgroundColor:"",m=vs(g);if(m!==null&&g!=="rgba(0, 0, 0, 0)")return m>=145?"light":"dark"}catch{}return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function jt(t){let[e,n]=b.default.useState(()=>xs(t?.current));return b.default.useEffect(()=>{if(typeof window>"u"||typeof document>"u")return;let o=()=>{let l=xs(t?.current);n(c=>c===l?c:l)};o();let a=typeof MutationObserver=="function"?new MutationObserver(o):null;a&&(a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme","data-color-mode"]}),document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]}));let u=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: light)"):null;return u&&typeof u.addEventListener=="function"&&u.addEventListener("change",o),()=>{a&&a.disconnect(),u&&typeof u.removeEventListener=="function"&&u.removeEventListener("change",o)}},[]),e}var H=Ye(Ge("react"),1);function ys(t){let{block:e,locale:n,displayStart:o,displayEnd:a,topPx:u,heightPx:l,leftPct:c,colW:g,barCss:m,bgCss:S,isSelected:h,isSibling:p,selectedMsgIndex:X,showMessageBadge:G,hideMsgTime:W=!1,isScrollOpen:N,trimmedQuery:K}=t,I=ve(n),D=e.messages||[],E=D.length>=2,B=["sc-ev"];h&&B.push("is-selected"),p&&B.push("is-sibling"),e.isLive&&B.push("is-live");let ee={top:`${u}px`,height:`${l}px`,left:`calc(${c}% + 0.5px)`,width:`calc(${g}% - 1px)`,"--sc-ev-bar":m,"--sc-ev-bg":S},le={...e,startMin:o,endMin:a};if(!E)return H.default.createElement("div",{className:B.join(" "),style:ee,onClick:L=>{L.stopPropagation(),t.onOpenBlockDetail(le,L,null,1)},onMouseEnter:()=>{e.partTotal>1&&t.onHoverGroup(e.groupKey)},onMouseLeave:()=>{e.partTotal>1&&t.onLeaveGroup(e.groupKey)}},H.default.createElement("div",{className:"sc-ev-top"},H.default.createElement("div",{className:"sc-ev-meta"},e.isLive?H.default.createElement("span",{className:"sc-live-dot"}):null,H.default.createElement("span",{className:"sc-ev-time"},re(o),H.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",re(a))),H.default.createElement("span",{className:"sc-ev-ws",style:{color:m}},e.workspaceName)),e.partTotal>1?H.default.createElement("div",{className:"sc-ev-badges"},H.default.createElement("span",{className:"sc-ev-pill"},e.partIdx,"/",e.partTotal)):null),H.default.createElement("div",{className:"sc-ev-title"},e.title),l>=64&&e.snippet?H.default.createElement("div",{className:"sc-ev-snippet"},e.snippet):null);let ie=Math.max(0,l-22),te=Math.max(1,Math.floor(ie/19)),v=te===1,T=(L,_=0)=>{let Y=h&&X===L.index,de=!!(K&&ct(L,K)),Te=["sc-msg-row"];Y&&Te.push("is-active"),de&&Te.push("is-match");let me=L.isScheduled?L.triggerKind==="webhook"?I("scheduledWebhookTag"):I("scheduledCronTag"):"";return H.default.createElement("div",{key:`${e.id}-m-${L.index}`,className:Te.join(" "),onMouseEnter:U=>{t.onEnterMsgTooltip(e,L,U),e.partTotal>1&&t.onHoverGroup(e.groupKey)},onMouseMove:t.onMoveMsgTooltip,onMouseLeave:()=>{t.onClearMsgTooltip(),e.partTotal>1&&t.onLeaveGroup(e.groupKey)},onClick:U=>{U.stopPropagation(),t.onClearMsgTooltip();let Ce=U.currentTarget.closest(".sc-ev"),x=Ce?Ce.getBoundingClientRect():U.currentTarget.getBoundingClientRect(),$=U.currentTarget.getBoundingClientRect();t.onOpenBlockDetail(le,U,{left:x.left,right:x.right,top:$.top,bottom:$.bottom},L.index)}},W?null:H.default.createElement("span",{className:"sc-msg-time"},re(L.startMin)),me?H.default.createElement("span",{className:"sc-msg-sched-tag"},me):null,H.default.createElement("span",{className:"sc-msg-text"},L.userPreview||e.title),_>0?H.default.createElement("button",{type:"button",className:"sc-msg-inline-more",title:I("moreMessagesShortTitle",{count:_}),onMouseEnter:U=>{U.stopPropagation(),t.onClearMsgTooltip()},onClick:U=>{U.stopPropagation(),t.onUnlockCardScroll(e.id)}},"+",_):null)},A=[];if(N)A=D.map(L=>T(L,0));else if(v)A=[T(D[0],D.length-1)];else{let L=D.length>te,_=L?Math.max(1,te-1):D.length;if(A=D.slice(0,_).map(Y=>T(Y,0)),L){let Y=D.length-_;A.push(H.default.createElement("button",{key:`${e.id}-more`,type:"button",className:"sc-msg-more",title:I("unlockCardScrollTitle",{count:D.length}),onClick:de=>{de.stopPropagation(),t.onUnlockCardScroll(e.id)}},I("moreMessagesTall",{count:Y})))}}return H.default.createElement("div",{className:B.join(" "),style:ee,onClick:L=>{L.stopPropagation(),t.onOpenBlockDetail(le,L,null,1)}},H.default.createElement("div",{className:"sc-ev-top"},H.default.createElement("div",{className:"sc-ev-meta"},e.isLive?H.default.createElement("span",{className:"sc-live-dot"}):null,H.default.createElement("span",{className:"sc-ev-time"},re(o),H.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",re(a))),H.default.createElement("span",{className:"sc-ev-ws",style:{color:m}},e.workspaceName)),e.partTotal>1||G||N?H.default.createElement("div",{className:"sc-ev-badges"},e.partTotal>1?H.default.createElement("span",{className:"sc-ev-pill"},e.partIdx,"/",e.partTotal):null,G||N?H.default.createElement("button",{type:"button",className:`sc-ev-pill sc-ev-count-pill${N?" is-scroll-on":""}`,title:N?I("lockCardScrollTitle"):I("unlockCardScrollTitle",{count:D.length}),onClick:L=>{L.stopPropagation(),t.onToggleCardScroll(e.id)}},N?I("msgCountScrollOn",{count:D.length}):I("msgCountUnit",{count:D.length})):null):null),H.default.createElement("div",{className:`sc-msg-list${N?" is-scroll":""}`,onScroll:t.onClearMsgTooltip},A))}var C=Ye(Ge("react"),1);function bo(t){let e=String(t||"").split(/[\\/]/);return e[e.length-1]||t}function vo(t){if(!t||t<=0)return"";let e=new Date(t);return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function ws(t){let{locale:e,block:n,pos:o,dragged:a,highlightMsgIndex:u,detail:l,detailLoading:c,detailError:g,wsColorMap:m,popRef:S}=t,h=C.default.useMemo(()=>ve(e),[e]),p=C.default.useRef(null),[X,G]=C.default.useState(""),[W,N]=C.default.useState(null);if(C.default.useEffect(()=>{if(!n||u<=0)return;let v=p.current;if(!v)return;let T=v.querySelector(`[data-sc-turn-idx="${u}"]`);T&&typeof T.scrollIntoView=="function"&&T.scrollIntoView({block:"nearest",behavior:"smooth"})},[n?.id,u,l?.turns?.length]),C.default.useEffect(()=>{N(null)},[n?.id]),C.default.useEffect(()=>{if(!W)return;let v=()=>N(null),T=A=>{A.key==="Escape"&&(A.preventDefault(),A.stopImmediatePropagation(),N(null))};return window.addEventListener("pointerdown",v),window.addEventListener("keydown",T,!0),()=>{window.removeEventListener("pointerdown",v),window.removeEventListener("keydown",T,!0)}},[W]),!n||!o)return null;let I=`var(--sc-ws-${Be({id:n.workspaceId,path:n.workspacePath},m)})`,D=l?.session?l.session.archived:n.archived,E=n.startMin,B=n.endMin,ee=l?.turns&&l.turns.length>0?l.turns:(n.messages||[]).map(v=>({index:v.index,turn:v.turn,endTurn:v.endTurn,turnSpan:v.turnSpan,seq:v.seq,startSeq:v.startSeq,endSeq:v.endSeq,ts:v.startTs,endTs:v.endTs,triggerKind:v.triggerKind,isScheduled:v.isScheduled,isFallback:v.isFallback,userText:v.userPreview,replyPreview:v.replyPreview,files:v.files,fileCount:v.fileCount,foldedCount:v.foldedCount,foldedKinds:v.foldedKinds,isInFlight:v.isInFlight})),le=l?.files&&l.files.length>0?l.files:n.files||[],ie=v=>{let T=vt(v,n.workspacePath);typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(T).catch(()=>{}),G(v),setTimeout(()=>{G(A=>A===v?"":A)},1500)},te=["sc-pop"];return!a&&o.placement==="right"&&te.push("is-right"),!a&&o.placement==="left"&&te.push("is-left"),C.default.createElement("div",{ref:S,className:te.join(" "),style:{left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,maxHeight:`${o.maxHeight}px`,"--sc-pop-bar":I},onClick:v=>v.stopPropagation()},!a&&(o.placement==="right"||o.placement==="left")?C.default.createElement("span",{className:"sc-pop-caret",style:{top:`${o.caretTop}px`},"aria-hidden":"true"}):null,C.default.createElement("div",{className:"sc-pop-head",title:h("popoverDraggingHint"),onPointerDown:t.onStartDrag},C.default.createElement("div",{className:"sc-pop-head-top"},C.default.createElement("div",{className:"sc-pop-ws-pill"},C.default.createElement("span",{className:"sc-pop-ws-dot"}),C.default.createElement("span",null,n.workspaceName)),C.default.createElement("div",{className:"sc-pop-badges"},n.isLive?C.default.createElement("span",{className:"sc-badge is-live"},h("liveBadge")):null,D?C.default.createElement("span",{className:"sc-badge"},h("archivedBadge")):null,n.isSidechat?C.default.createElement("span",{className:"sc-badge"},h("sidechatBadge")):null,n.isSubagent?C.default.createElement("span",{className:"sc-badge"},h("subagentBadge")):null,n.isInternal?C.default.createElement("span",{className:"sc-badge"},h("internalBadge")):null,n.sharedForkCount>0?C.default.createElement("span",{className:"sc-badge is-warn",title:h("forkSharedTitle",{count:n.sharedForkCount})},h("forkSharedBadge",{count:n.sharedForkCount})):null)),C.default.createElement("div",{className:"sc-pop-title"},n.sessionTitle||n.title),C.default.createElement("div",{className:"sc-pop-meta"},n.date," ",at(n.date,e)," \xB7 ",re(E),"\u2013",re(B)," (",Le(n.durationMin,e),") \xB7"," ",h("turnCountUnit",{count:n.turnCount}))),C.default.createElement("div",{ref:p,className:"sc-pop-body"},C.default.createElement("div",null,C.default.createElement("div",{className:"sc-pop-sec-label"},h("popoverMessagesHeader",{count:ee.length})),c&&ee.length===0?C.default.createElement("div",{className:"sc-settings-desc"},h("popoverLoading")):g&&ee.length===0?C.default.createElement("div",{className:"sc-err-bar"},g):ee.length===0?C.default.createElement("div",{className:"sc-settings-desc"},h("popoverNoMessages")):C.default.createElement("div",{className:"sc-pop-turns"},ee.map(v=>{let T=u>0&&v.index===u,A=v.isScheduled?v.triggerKind==="webhook"?h("scheduledWebhookTag"):h("scheduledCronTag"):"";return C.default.createElement("div",{key:`${v.index}-${v.seq}`,"data-sc-turn-idx":v.index,className:`sc-pop-turn${T?" is-highlighted":""}`},C.default.createElement("div",{className:"sc-pop-turn-head"},C.default.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},C.default.createElement("span",{className:"sc-pop-turn-idx"},"#",v.index),C.default.createElement("span",null,vo(v.ts)),A?C.default.createElement("span",{className:"sc-msg-sched-tag"},A):null),v.foldedCount>0?C.default.createElement("span",{className:"sc-badge",title:h("foldedWakeupTooltip",{count:v.foldedCount})},h("foldedWakeupBadge",{count:v.foldedCount})):null),C.default.createElement("div",{className:"sc-pop-turn-user"},v.userText||n.sessionTitle),v.replyPreview?C.default.createElement("div",{className:"sc-pop-turn-reply"},v.replyPreview):null)}))),le.length>0?C.default.createElement("div",null,C.default.createElement("div",{className:"sc-pop-sec-label"},h("popoverFilesHeader",{count:le.length})),C.default.createElement("div",{className:"sc-file-chips"},le.map(v=>{let T=X===v;return C.default.createElement("div",{key:v,className:"sc-file-chip",onContextMenu:A=>{A.preventDefault(),A.stopPropagation();let L=typeof window<"u"?window.innerWidth:1280,_=typeof window<"u"?window.innerHeight:800,Y=Math.max(8,Math.min(L-204,A.clientX)),de=Math.max(8,Math.min(_-132,A.clientY));N({file:v,x:Y,y:de})}},C.default.createElement("button",{type:"button",className:"sc-file-chip-main",title:`${v}
${h("fileOpenSidebarTitle")}`,onClick:()=>t.onPreviewFile(n,v)},O("file",12),C.default.createElement("span",null,bo(v))),C.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:h("fileOpenOsTitle"),"aria-label":h("fileOpenOsTitle"),onClick:()=>t.onOpenFileOs(n,v)},O("external",11)),C.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:h(T?"fileCopiedToast":"fileCopyPathTitle"),"aria-label":h("fileCopyPathTitle"),onClick:()=>ie(v)},O(T?"check":"copy",11)))}))):null),C.default.createElement("div",{className:"sc-pop-foot"},C.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:()=>t.onOpenChat(n)},O("external",13),C.default.createElement("span",null,h("popoverOpenChat"))),C.default.createElement("button",{type:"button",className:"sc-btn",onClick:()=>D?t.onUnarchiveSession(n.sessionId):t.onArchiveSession(n.sessionId)},O(D?"unarchive":"archive",13),C.default.createElement("span",null,h(D?"popoverUnarchive":"popoverArchive")))),W?C.default.createElement("div",{className:"sc-ctx-menu",style:{left:`${W.x}px`,top:`${W.y}px`},onPointerDown:v=>v.stopPropagation(),onClick:v=>v.stopPropagation()},C.default.createElement("button",{type:"button",onClick:()=>{let v=W.file;N(null),t.onPreviewFile(n,v)}},O("file",13),C.default.createElement("span",null,h("fileMenuPreview"))),C.default.createElement("button",{type:"button",onClick:()=>{let v=W.file;N(null),t.onOpenFileOs(n,v)}},O("external",13),C.default.createElement("span",null,h("fileMenuOpenOs"))),C.default.createElement("button",{type:"button",onClick:()=>{let v=W.file;N(null),ie(v)}},O("copy",13),C.default.createElement("span",null,h("fileMenuCopyPath")))):null)}var y=Ye(Ge("react"),1);function Ss(t){let{locale:e,collapsed:n,miniYear:o,miniMonth:a,miniAnim:u,onMiniAnimEnd:l,todayIso:c,focusedDate:g,visibleDates:m,monthPips:S,agendaDates:h,agendaBlocksByDate:p,selectedBlockId:X,selectedMsgIndex:G,query:W,workspaces:N,activeWorkspaceIds:K,wsDurationById:I,visibleWorkspaces:D,scheduleUi:E,sortOpen:B,swatchOpenFor:ee,swatchAnchorTop:le,agendaScrollRef:ie,dockSegRef:te,dockThumbRef:v}=t,T=y.default.useMemo(()=>ve(e),[e]),A=y.default.useMemo(()=>new Map(N.map(f=>[f.id,f])),[N]),L=E.wsColorMap||{},_=E.sideTab||"agenda",Y=E.agendaGranularity||"block",de=y.default.useMemo(()=>bn(o,a),[o,a]),Te=hs(o,a,e),me=y.default.useMemo(()=>new Set(m),[m]),U=(De[e]||De.zh).weekdayShort,Ce=[U[1],U[2],U[3],U[4],U[5],U[6],U[0]],x=Ut("sc-slide",u),$=W.trim(),Ze=(f,z,pe=!1)=>{let fe=A.get(f.workspaceId)||{id:f.workspaceId,path:f.workspacePath},xe=`var(--sc-ws-${Be(fe,L)})`,ne=!!z,Q=ne?`${f.id}#${z.index}`:f.id,R=ne?f.id===X&&G===z.index:f.id===X,se=ne?!!z.isInFlight:!!f.isLive,Ne=ne?re(z.startMin):`${re(f.startMin)}\u2013${re(f.endMin)}`,ye=ne&&z.userPreview||f.title,he=ne&&z.isScheduled?z.triggerKind==="webhook"?T("scheduledWebhookTag"):T("scheduledCronTag"):"";return y.default.createElement("button",{key:Q,type:"button",className:`sc-agenda-item${R?" is-selected":""}${pe?" is-match":""}`,style:{"--sc-ag-bar":xe},"data-sc-agenda-id":f.id,onClick:Ct=>{Ct.stopPropagation(),t.onSelectAgendaBlock(f,Ct,ne?z.index:0)}},y.default.createElement("div",{className:"sc-agenda-item-top"},y.default.createElement("span",{className:"sc-agenda-item-left"},y.default.createElement("span",{className:"sc-agenda-item-time"},se?y.default.createElement("span",{className:"sc-live-dot"}):null,Ne),!ne&&f.messageCount>1?y.default.createElement("span",{className:"sc-agenda-count-tag"},T("msgCountUnit",{count:f.messageCount})):null,he?y.default.createElement("span",{className:"sc-agenda-trigger-tag"},he):null),y.default.createElement("span",{className:"sc-agenda-item-ws",style:{color:xe}},f.workspaceName)),y.default.createElement("div",{className:"sc-agenda-item-title"},ye))},ge=E.wsShowAll?N:N.filter(f=>K.has(f.id)),ue=ps(ge,E.wsSortKey,E.wsSortDir),lt=ue.length>0&&ue.every(f=>D[f.id]!==!1),Re=ee&&A.get(ee)||null,Tt=Re?Be(Re,L):"teal";return y.default.createElement("aside",{className:`sc-side${n?" is-collapsed":""}`},y.default.createElement("div",{className:"sc-side-inner"},y.default.createElement("div",{className:"sc-mini"},y.default.createElement("div",{className:"sc-mini-head"},y.default.createElement("div",{className:`sc-mini-title${x?` ${x}`:""}`},y.default.createElement("span",null,Te.month),y.default.createElement("span",{className:"sc-mini-year"},Te.year)),y.default.createElement("div",{className:"sc-mini-nav"},y.default.createElement("button",{type:"button",title:T("prevMonth"),"aria-label":T("prevMonth"),onClick:f=>{f.stopPropagation(),t.onMiniPrev()}},O("prev",13)),y.default.createElement("button",{type:"button",title:T("nextMonth"),"aria-label":T("nextMonth"),onClick:f=>{f.stopPropagation(),t.onMiniNext()}},O("next",13)))),y.default.createElement("div",{className:"sc-mini-dow"},Ce.map((f,z)=>y.default.createElement("span",{key:z,className:z>=5?"is-wknd":""},f))),y.default.createElement("div",{className:`sc-mini-grid${x?` ${x}`:""}`,onAnimationEnd:f=>{f.target===f.currentTarget&&l()}},de.map((f,z)=>{let pe=me.has(f.iso),fe=z>0&&z%7!==0&&me.has(de[z-1].iso),be=z<de.length-1&&z%7!==6&&me.has(de[z+1].iso),xe=f.iso===c,ne=f.iso===g,Q=["sc-mini-cell"];f.inMonth||Q.push("is-out"),pe&&Q.push("in-range"),pe&&!fe&&!be?Q.push("range-solo"):pe&&!fe?Q.push("range-start"):pe&&!be&&Q.push("range-end"),xe&&Q.push("is-today"),ne&&Q.push("is-focused");let R=(S[f.iso]||[]).slice(0,3);return y.default.createElement("button",{key:f.iso,type:"button",className:Q.join(" "),onClick:se=>{se.stopPropagation(),t.onSelectMiniDate(f.iso)}},y.default.createElement("span",{className:"sc-mini-day"},f.day),y.default.createElement("span",{className:"sc-mini-pips"},R.map(se=>{let Ne=A.get(se.workspaceId),ye=Be(Ne||{id:se.workspaceId,defaultSwatch:se.swatch},L);return y.default.createElement("span",{key:se.workspaceId,className:"sc-mini-pip",style:{background:`var(--sc-ws-${ye})`}})})))}))),y.default.createElement("div",{className:"sc-side-body"},_==="agenda"?y.default.createElement("div",{ref:ie,className:"sc-agenda-scroll",onScroll:t.onAgendaScroll},h.map(f=>{let z=p.get(f)||[],pe=Xe(z),fe=f===c,be=f===g,xe=["sc-agenda-day"];fe&&xe.push("is-today"),be&&xe.push("is-focused");let ne=[];if(Y==="message"){let Q=[];for(let R of z){let se=R.messages&&R.messages.length>0?R.messages:[],Ne=$?se.filter(he=>ct(he,$)):se,ye=Ne.length>0?Ne:se;for(let he of ye)Q.push({block:R,msg:he,isMatch:!!($&&ct(he,$))})}Q.sort((R,se)=>R.msg.startMin-se.msg.startMin||R.msg.seq-se.msg.seq||R.msg.index-se.msg.index),ne=Q.map(R=>Ze(R.block,R.msg,R.isMatch))}else ne=z.map(Q=>Ze(Q));return y.default.createElement("div",{key:f,className:xe.join(" "),"data-sc-date":f},y.default.createElement("div",{className:"sc-agenda-head"},y.default.createElement("div",{className:"sc-agenda-title"},y.default.createElement("span",{className:"sc-agenda-main"},bs(f,c,e)),y.default.createElement("span",{className:"sc-agenda-sub"},ms(f))),y.default.createElement("span",{className:"sc-agenda-dur"},pe.netMinutes>0?Le(pe.netMinutes,e):"\u2014")),ne.length>0?ne:y.default.createElement("div",{className:"sc-agenda-empty"},T($?"agendaNoMatch":"agendaEmptyDay")))})):y.default.createElement("div",{className:"sc-filter-pane",onClick:f=>f.stopPropagation()},y.default.createElement("div",{className:"sc-sec"},y.default.createElement("div",{className:"sc-sec-head"},y.default.createElement("button",{type:"button",className:"sc-sec-toggle",onClick:t.onToggleWsSection},y.default.createElement("span",{className:`sc-sec-chev${E.wsSectionCollapsed?" is-closed":""}`},"\u25BE"),y.default.createElement("span",null,T("filterWorkspaces")," (",ue.length,")")),y.default.createElement("div",{className:"sc-sec-actions"},y.default.createElement("button",{type:"button",className:`sc-micro-btn${E.wsShowAll?" on":""}`,onClick:t.onToggleWsShowAll},E.wsShowAll?T("filterShowAll"):T("filterActiveOnly")),y.default.createElement("button",{type:"button",className:`sc-micro-btn${B?" on":""}`,title:T("filterSort"),onClick:t.onToggleSortOpen},O("sort",11)),y.default.createElement("button",{type:"button",className:"sc-link-btn",onClick:()=>t.onToggleAllWorkspaces(!lt,ue)},T(lt?"deselectAll":"selectAll")),B?y.default.createElement("div",{className:"sc-sort-menu",onClick:f=>f.stopPropagation()},[{key:"updatedAt",label:T("sortUpdatedAt")},{key:"createdAt",label:T("sortCreatedAt")},{key:"name",label:T("sortName")}].map(f=>{let z=E.wsSortKey===f.key;return y.default.createElement("button",{key:f.key,type:"button",className:z?"on":"",onClick:()=>t.onSelectSort(f.key)},y.default.createElement("span",null,f.label),z?y.default.createElement("span",null,E.wsSortDir==="asc"?"\u2191":"\u2193"):null)})):null)),E.wsSectionCollapsed?null:y.default.createElement("div",{className:"sc-ws-scroll"},ue.length===0?y.default.createElement("div",{className:"sc-ws-empty"},T("noActiveWorkspaces")):ue.map(f=>{let z=D[f.id]!==!1,pe=Be(f,L),fe=I.get(f.id)||0;return y.default.createElement("div",{key:f.id,className:`sc-ws-row${z?"":" is-unchecked"}`,onClick:()=>t.onToggleWorkspace(f.id)},y.default.createElement("span",{className:`sc-check${z?" is-checked":""}`,style:{"--sc-chk":`var(--sc-ws-${pe})`}},z?O("check",9):null),y.default.createElement("button",{type:"button",className:"sc-swatch-dot",style:{background:`var(--sc-ws-${pe})`},title:T("changeSwatchTitle"),onClick:be=>{be.stopPropagation(),t.onToggleSwatchFor(f.id,be)}}),y.default.createElement("span",{className:"sc-ws-name",title:f.path||f.name},f.name),y.default.createElement("span",{className:"sc-ws-dur"},fe>0?Le(fe,e):""),y.default.createElement("button",{type:"button",className:"sc-ws-solo",onClick:be=>{be.stopPropagation(),t.onSoloWorkspace(f)}},T("soloAction")))})))),y.default.createElement("div",{className:"sc-dock-wrap"},y.default.createElement("div",{ref:te,className:"sc-dock",onClick:f=>f.stopPropagation()},y.default.createElement("span",{ref:v,className:"sc-seg-thumb","aria-hidden":"true"}),y.default.createElement("button",{type:"button",className:_==="agenda"?"on":"","data-sc-side-tab":"agenda",onClick:()=>t.onSetSideTab("agenda")},O("list",12),y.default.createElement("span",null,T("dockAgenda"))),y.default.createElement("button",{type:"button",className:_==="filter"?"on":"","data-sc-side-tab":"filter",onClick:()=>t.onSetSideTab("filter")},O("filter",12),y.default.createElement("span",null,T("dockFilter")))),_==="agenda"?y.default.createElement("button",{type:"button",className:`sc-gran-btn${Y==="message"?" is-msg":""}`,title:T(Y==="block"?"granularityToMessage":"granularityToBlock"),"aria-label":T(Y==="block"?"granularityToMessage":"granularityToBlock"),"aria-pressed":Y==="message",onClick:f=>{f.stopPropagation(),t.onToggleAgendaGranularity()}},O(Y==="message"?"messages":"blocks",14)):null)),Re?y.default.createElement("div",{className:"sc-swatch-pop",style:{top:`${Math.max(12,Math.round(le))}px`,left:"26px"},onClick:f=>f.stopPropagation()},y.default.createElement("div",{className:"sc-swatch-grid"},cs.map(f=>y.default.createElement("button",{key:f.key,type:"button",className:`sc-swatch-opt${f.key===Tt?" on":""}`,style:{background:`var(${f.cssVar})`},title:ls(f.key,e),onClick:()=>t.onPickWorkspaceSwatch(Re.id,f.key)},f.key===Tt?O("check",10):null)))):null))}var w=Ye(Ge("react"),1);function Gt(t){let{rpc:e,locale:n,onSettingsChanged:o}=t,a=jt(),u=t.theme||a,l=w.default.useMemo(()=>ve(n),[n]),[c,g]=w.default.useState(!0),[m,S]=w.default.useState(!1),[h,p]=w.default.useState(!1),[X,G]=w.default.useState(""),[W,N]=w.default.useState(""),[K,I]=w.default.useState(""),[D,E]=w.default.useState(""),[B,ee]=w.default.useState({hiddenWorkspaceIds:[],hiddenPathPrefixes:[],hiddenTitleKeywords:[],hideInternalByDefault:!0}),[le,ie]=w.default.useState([]),[te,v]=w.default.useState(null),T=w.default.useRef(!0),A=w.default.useRef(!1);w.default.useEffect(()=>(T.current=!0,()=>{T.current=!1}),[]);let L=w.default.useCallback(()=>{g(!0),N(""),e("settingsGet",{}).then(x=>{T.current&&(g(!1),x&&x.ok?(ee(x.settings),ie(Array.isArray(x.knownWorkspaces)?x.knownWorkspaces:[]),v(x.cacheStats||null)):N(x?.error||"Failed to load settings"))}).catch(x=>{T.current&&(g(!1),N(String(x?.message||x)))})},[e]);w.default.useEffect(()=>{L()},[L]);let _=x=>{A.current||(A.current=!0,S(!0),N(""),G(""),ee(x),e("settingsSave",{settings:x}).then($=>{A.current=!1,T.current&&(S(!1),$&&$.ok?(ee($.settings),ie(Array.isArray($.knownWorkspaces)?$.knownWorkspaces:[]),v($.cacheStats||null),G(l("settingsSaved")),o&&o()):N($?.error||"Failed to save settings"))}).catch($=>{A.current=!1,T.current&&(S(!1),N(String($?.message||$)))}))},Y=x=>{if(A.current)return;let $=new Set(B.hiddenWorkspaceIds);$.has(x)?$.delete(x):$.add(x),_({...B,hiddenWorkspaceIds:Array.from($)})},de=()=>{if(A.current)return;let x=K.trim();x&&(I(""),_({...B,hiddenPathPrefixes:[...B.hiddenPathPrefixes,x]}))},Te=x=>{A.current||_({...B,hiddenPathPrefixes:B.hiddenPathPrefixes.filter($=>$!==x)})},me=()=>{if(A.current)return;let x=D.trim();x&&(E(""),_({...B,hiddenTitleKeywords:[...B.hiddenTitleKeywords||[],x]}))},U=x=>{A.current||_({...B,hiddenTitleKeywords:(B.hiddenTitleKeywords||[]).filter($=>$!==x)})},Ce=()=>{p(!0),N(""),G(""),e("cacheReset",{}).then(x=>{T.current&&(p(!1),x&&x.ok?(x.cacheStats&&v(x.cacheStats),G(l("settingsRebuildDone")),o&&o()):N(x?.error||"Cache reset failed"))}).catch(x=>{T.current&&(p(!1),N(String(x?.message||x)))})};return w.default.createElement("div",{className:"sc-settings-root","data-sc-theme":u},w.default.createElement("p",{className:"sc-settings-desc"},l("settingsSubtitle")),W?w.default.createElement("div",{className:"sc-err-bar"},W):null,X?w.default.createElement("div",{className:"sc-settings-status"},X):null,w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsKnownTitle")),c?w.default.createElement("div",{className:"sc-settings-desc"},l("syncBannerLoading")):le.length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoKnownWorkspaces")):w.default.createElement("div",{className:"sc-settings-ws-list"},le.map(x=>{let $=B.hiddenWorkspaceIds.includes(x.id);return w.default.createElement("label",{key:x.id,className:"sc-settings-ws-item"},w.default.createElement("input",{type:"checkbox",checked:$,disabled:m,onChange:()=>Y(x.id)}),w.default.createElement("div",{className:"sc-settings-ws-info"},w.default.createElement("div",{className:"sc-settings-ws-name"},w.default.createElement("span",null,x.name),x.isInternal?w.default.createElement("span",{className:"sc-badge"},l("internalBadge")):null,x.hiddenByPrefix?w.default.createElement("span",{className:"sc-badge is-warn"},l("settingsHiddenByPrefixTag")):null),x.path?w.default.createElement("div",{className:"sc-settings-ws-path"},x.path):null))}))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsPrefixTitle")),w.default.createElement("div",{className:"sc-settings-desc"},l("settingsPrefixDesc")),w.default.createElement("div",{className:"sc-prefix-form"},w.default.createElement("input",{type:"text",className:"sc-input",placeholder:l("settingsPrefixPlaceholder"),value:K,onChange:x=>I(x.target.value),onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),de())}}),w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:m||!K.trim(),onClick:de},O("plus",13),w.default.createElement("span",null,l("settingsAddPrefix")))),B.hiddenPathPrefixes.length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoPrefixes")):w.default.createElement("div",{className:"sc-prefix-list"},B.hiddenPathPrefixes.map(x=>w.default.createElement("div",{key:x,className:"sc-prefix-row"},w.default.createElement("span",null,x),w.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:m,onClick:()=>Te(x)},O("trash",11),w.default.createElement("span",null,l("settingsRemovePrefix"))))))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsKeywordTitle")),w.default.createElement("div",{className:"sc-settings-desc"},l("settingsKeywordDesc")),w.default.createElement("div",{className:"sc-prefix-form"},w.default.createElement("input",{type:"text",className:"sc-input",placeholder:l("settingsKeywordPlaceholder"),value:D,onChange:x=>E(x.target.value),onKeyDown:x=>{x.key==="Enter"&&(x.preventDefault(),me())}}),w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:m||!D.trim(),onClick:me},O("plus",13),w.default.createElement("span",null,l("settingsAddKeyword")))),(B.hiddenTitleKeywords||[]).length===0?w.default.createElement("div",{className:"sc-settings-desc"},l("settingsNoKeywords")):w.default.createElement("div",{className:"sc-prefix-list"},(B.hiddenTitleKeywords||[]).map(x=>w.default.createElement("div",{key:x,className:"sc-prefix-row"},w.default.createElement("span",null,x),w.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:m,onClick:()=>U(x)},O("trash",11),w.default.createElement("span",null,l("settingsRemovePrefix"))))))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsInternalTitle")),w.default.createElement("label",{className:"sc-opts-check"},w.default.createElement("span",null,l("settingsInternalToggle")),w.default.createElement("input",{type:"checkbox",checked:B.hideInternalByDefault,disabled:m,onChange:()=>_({...B,hideInternalByDefault:!B.hideInternalByDefault})}))),w.default.createElement("div",{className:"sc-settings-section"},w.default.createElement("div",{className:"sc-settings-sec-title"},l("settingsCacheTitle")),w.default.createElement("div",{className:"sc-settings-desc"},te?l("settingsCacheMeta",{sessions:te.sessionCount,turns:te.turnCount,size:ss(te.dbBytes)}):"\u2014"),te?.dbPath?w.default.createElement("div",{className:"sc-settings-ws-path"},te.dbPath):null,w.default.createElement("div",null,w.default.createElement("button",{type:"button",className:"sc-btn sc-btn-danger",disabled:h,onClick:Ce},O("refresh",13),w.default.createElement("span",null,l(h?"settingsRebuildingCache":"settingsRebuildCache"))))))}var ks="dsh.session-cal.ui.v1",xo=200,yo=200,yn=Object.freeze({span:"3day",gapMinutes:30,showNight:!1,includeArchived:!0,hideShortBlocks:!1,showMessageBadge:!0,hideWeekMsgTime:!0,includeSidechat:!1,includeSubagent:!1,includeInternal:null,sideCollapsed:null,sideTab:"agenda",agendaGranularity:"block",wsSectionCollapsed:!1,wsSortKey:"updatedAt",wsSortDir:"desc",wsShowAll:!1,wsColorMap:Object.freeze({}),hiddenWorkspaceIds:Object.freeze([])});function wo(t){if(!Array.isArray(t))return[];let e=[],n=new Set;for(let o of t){if(e.length>=yo)break;let a=String(o||"").trim();!a||n.has(a)||(n.add(a),e.push(a))}return e}function So(t){let e={};if(!t||typeof t!="object"||Array.isArray(t))return e;let n=t,o=0;for(let a of Object.keys(n)){if(o>=xo)break;let u=String(a||"").trim();if(!u)continue;let l=String(n[a]||"").trim().toLowerCase();He.includes(l)&&(e[u]=l,o+=1)}return e}function St(t){let e=t&&typeof t=="object"&&!Array.isArray(t)?t:{},n=Math.floor(Number(e.gapMinutes)||0),o=e.span==="day"||e.span==="week"||e.span==="3day"?e.span:"3day",a=n===15||n===60?n:30,u=e.sideTab==="filter"?"filter":"agenda",l=e.agendaGranularity==="message"?"message":"block",c=e.wsSortKey==="createdAt"||e.wsSortKey==="name"||e.wsSortKey==="updatedAt"?e.wsSortKey:"updatedAt",g=e.wsSortDir==="asc"?"asc":"desc";return{span:o,gapMinutes:a,showNight:e.showNight===!0,includeArchived:e.includeArchived!==!1,hideShortBlocks:e.hideShortBlocks===!0,showMessageBadge:e.showMessageBadge!==!1,hideWeekMsgTime:e.hideWeekMsgTime!==!1,includeSidechat:e.includeSidechat===!0,includeSubagent:e.includeSubagent===!0,includeInternal:typeof e.includeInternal=="boolean"?e.includeInternal:null,sideCollapsed:typeof e.sideCollapsed=="boolean"?e.sideCollapsed:null,sideTab:u,agendaGranularity:l,wsSectionCollapsed:e.wsSectionCollapsed===!0,wsSortKey:c,wsSortDir:g,wsShowAll:e.wsShowAll===!0,wsColorMap:So(e.wsColorMap),hiddenWorkspaceIds:wo(e.hiddenWorkspaceIds)}}function Ms(t){if(!t||typeof t.getItem!="function")return St(yn);try{let e=t.getItem(ks);return St(e?JSON.parse(e):yn)}catch{return St(yn)}}function Ts(t,e){let n=St(e);if(!t||typeof t.setItem!="function")return n;try{t.setItem(ks,JSON.stringify(n))}catch{}return n}var ko=480,Mo=1200,To=15e3,Cs=150,Co=1200,No=40,Po=500,Io=1500,Ao=380,Lo=760;function Eo(){let t=-new Date().getTimezoneOffset(),e=t>=0?"+":"-",n=Math.floor(Math.abs(t)/60);return`GMT${e}${n}`}function Ns(t){if(!t||typeof Element>"u"||!(t instanceof Element))return!1;let e=t.tagName?t.tagName.toUpperCase():"";return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable?!0:!!(t.closest&&t.closest('[contenteditable="true"]'))}function Do(t){if(typeof document>"u")return!1;let e=document.querySelectorAll('[role="dialog"], [aria-modal="true"]');for(let n of e)if(!t||!t.contains(n))return!0;return!1}function kt(t){let e=/^(\d{4})-(\d{2})-\d{2}$/.exec(String(t||""));if(!e){let n=new Date;return{year:n.getFullYear(),month0:n.getMonth()}}return{year:Number(e[1]),month0:Number(e[2])-1}}function Ps(t){let{ctx:e,rpc:n,locale:o,externalRefreshSeq:a=0,onSettingsChanged:u}=t,l=t.now||Date.now,c=r.default.useMemo(()=>ve(o),[o]),g=r.default.useRef(null),m=jt(g),S=xt(l()),h=kt(S),[p,X]=r.default.useState(()=>Ms(typeof window<"u"?window.localStorage:null)),[G,W]=r.default.useState(S),[N,K]=r.default.useState(S),[I,D]=r.default.useState(h.year),[E,B]=r.default.useState(h.month0),[ee,le]=r.default.useState(""),[ie,te]=r.default.useState(""),[v,T]=r.default.useState(!1),[A,L]=r.default.useState(!1),[_,Y]=r.default.useState(""),[de,Te]=r.default.useState(260),[me,U]=r.default.useState(!1),[Ce,x]=r.default.useState(""),[$,Ze]=r.default.useState({}),[ge,ue]=r.default.useState(null),[lt,Re]=r.default.useState(0),[Tt,f]=r.default.useState({dir:"",seq:0}),[z,pe]=r.default.useState({dir:"",seq:0}),[fe,be]=r.default.useState(""),[xe,ne]=r.default.useState(0),[Q,R]=r.default.useState(null),[se,Ne]=r.default.useState(!1),[ye,he]=r.default.useState({blockId:"",data:null,loading:!1,error:""}),[Ct,Xt]=r.default.useState(0),[oe,wn]=r.default.useState({ok:!0,available:!0,partial:!1,syncedCount:0,totalCandidates:0,revision:0,workspaces:[],blocks:[],monthPips:{}}),[Sn,Jt]=r.default.useState(!1),[Qt,dt]=r.default.useState(""),ut=r.default.useRef(null),kn=r.default.useRef(null),Zt=r.default.useRef(null),Mn=r.default.useRef(null),Tn=r.default.useRef(null),Cn=r.default.useRef(null),Nn=r.default.useRef(null),Pn=r.default.useRef(null),In=r.default.useRef(null),An=r.default.useRef(null),Nt=r.default.useRef({left:0,top:0}),Ln=r.default.useRef(null),et=r.default.useRef(0),pt=r.default.useRef(!1),gt=r.default.useRef(0),Rt=r.default.useRef(null),en=r.default.useRef(!1),tt=r.default.useRef({id:"",msgIndex:0,ts:0}),tn=r.default.useRef(void 0),En=r.default.useRef(0),Dn=r.default.useRef(0),qe=r.default.useRef({iso:S,subOffset:0,guardMs:240}),Se=r.default.useRef({iso:S,subOffset:0,monthKey:`${h.year}-${h.month0}`,settleOnNextLayout:!1}),Bn=r.default.useRef(""),Wn=r.default.useRef(0),_e=r.default.useRef(null),Pe=r.default.useRef(null),ae=r.default.useCallback(s=>{X(i=>Ts(typeof window<"u"?window.localStorage:null,{...i,...s}))},[]),ft=()=>ut.current&&typeof ut.current.getBoundingClientRect=="function"?ut.current.getBoundingClientRect():{left:0,top:0,width:1e3,height:680},j=r.default.useMemo(()=>mn(G,p.span,S),[G,p.span,S]),On=j.join(","),Ee=r.default.useMemo(()=>ds(j,I,E),[On,I,E]),Ls=`${Ee.rangeStartMs}:${Ee.rangeEndMs}:${Ee.monthStartMs}:${Ee.monthEndMs}:${Ee.tzOffsetMin}`,$n=r.default.useRef(Ee);$n.current=Ee;let nn=r.default.useRef({visibleStartMs:Ee.rangeStartMs,visibleEndMs:Ee.rangeEndMs});if(j.length>0){let s=we(j[0]),i=we(j[j.length-1]);nn.current={visibleStartMs:s.getTime(),visibleEndMs:new Date(i.getFullYear(),i.getMonth(),i.getDate()+1).getTime()-1}}let sn=r.default.useMemo(()=>{let s={};for(let i of p.hiddenWorkspaceIds)i&&(s[i]=!1);return s},[p.hiddenWorkspaceIds]),nt=p.sideCollapsed===null?lt>0&&lt<Lo:p.sideCollapsed===!0;_t(Mn,Tn,p.span,o),_t(Cn,Nn,p.sideTab,`${nt?"c":"o"}:${o}`),_t(Pn,In,String(p.gapMinutes),`${v?"open":"closed"}:${o}`);let st=s=>{s&&f(i=>({dir:s,seq:i.seq+1}))},Pt=s=>{s&&pe(i=>({dir:s,seq:i.seq+1}))},We=r.default.useCallback(()=>{gt.current+=1,be(""),ne(0),Rt.current=null,R(null),Ne(!1),ue(null),he({blockId:"",data:null,loading:!1,error:""}),tt.current={id:"",msgIndex:0,ts:0}},[]);r.default.useEffect(()=>{Ze(s=>Object.keys(s).length>0?{}:s),ue(null)},[On,p.span]),r.default.useEffect(()=>()=>{_e.current&&_e.current(),Pe.current&&clearTimeout(Pe.current)},[]),r.default.useEffect(()=>{let s=ut.current;if(!s||typeof window>"u")return;let i=()=>{let d=Math.round(s.clientWidth||0);d>0&&Re(M=>M===d?M:d)};if(i(),typeof ResizeObserver=="function"){let d=new ResizeObserver(i);return d.observe(s),()=>d.disconnect()}return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),r.default.useEffect(()=>{let s=!1,i=0,d=-1,M=$n.current,F=!0,P=()=>{if(s)return;Pe.current&&(clearTimeout(Pe.current),Pe.current=null);let q=et.current+1;et.current=q,pt.current=!0;let J=F?Po:Io;F=!1,Jt(!0),n("schedule",{rangeStartMs:M.rangeStartMs,rangeEndMs:M.rangeEndMs,monthStartMs:M.monthStartMs,monthEndMs:M.monthEndMs,visibleStartMs:nn.current.visibleStartMs,visibleEndMs:nn.current.visibleEndMs,tzOffsetMin:M.tzOffsetMin,gapMinutes:p.gapMinutes,includeArchived:p.includeArchived,hideShortBlocks:p.hideShortBlocks,includeSidechat:p.includeSidechat,includeSubagent:p.includeSubagent,includeInternal:p.includeInternal,budgetMs:J}).then(k=>{if(q===et.current&&(pt.current=!1),!(s||q!==et.current)&&(Jt(!1),dt(""),k&&typeof k=="object")){k.partial!==!0&&Se.current&&(Se.current={...Se.current,settleOnNextLayout:!0}),typeof k.hideInternalByDefault=="boolean"&&tn.current!==void 0&&tn.current!==k.hideInternalByDefault&&ae({includeInternal:null}),typeof k.hideInternalByDefault=="boolean"&&(tn.current=k.hideInternalByDefault),wn(k);let ce=Number(k.syncedCount)||0;if(k.partial===!0&&i<No){let $e=Cs;ce>d?(d=ce,i=0):(i+=1,$e=Math.min(Co,Cs*(i+1))),Pe.current=setTimeout(()=>{Pe.current=null,P()},$e)}}}).catch(k=>{q===et.current&&(pt.current=!1),!s&&q===et.current&&(Jt(!1),dt(String(k?.message||k||"Load failed").slice(0,160)))})};P();let V=setInterval(()=>{typeof document<"u"&&document.hidden||pt.current||P()},To);return()=>{s=!0,pt.current=!1,Pe.current&&(clearTimeout(Pe.current),Pe.current=null),clearInterval(V)}},[n,Ls,p.gapMinutes,p.includeArchived,p.hideShortBlocks,p.includeSidechat,p.includeSubagent,p.includeInternal,a,Ct]);let zn=rs(e),Fn=r.default.useCallback(()=>{gn(e)},[e]);r.default.useEffect(()=>{let s=i=>{if(i.key!=="Escape"||i.defaultPrevented||i.isComposing)return;if(me){U(!1);return}if(v||A||_){T(!1),L(!1),Y("");return}if(fe){We();return}let d=typeof document<"u"?document.activeElement:null;Ns(i.target)||Ns(d)||Do(g.current)||gn(e)&&i.preventDefault()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e,me,v,A,_,fe,We]);let It=(s,i={})=>{let d=Zt.current;if(!d)return!1;let M=d.querySelector(`[data-sc-date="${s}"]`);return M?(En.current=l()+(i.guardMs??240),d.scrollTop=Math.max(0,M.offsetTop+Math.max(0,Number(i.subOffset)||0)),!0):!1},on=(s,i={})=>{let d=i.subOffset??0,M=i.guardMs??240;if(qe.current={iso:s,subOffset:d,guardMs:M},i.willChangeMonth){let F=kt(s);Se.current={iso:s,subOffset:d,monthKey:`${F.year}-${F.month0}`,settleOnNextLayout:!1}}else Se.current=null;!i.willChangeMonth&&It(s,{subOffset:d,guardMs:M})&&(qe.current=null)},Hn=s=>{let i=I*12+E+s,d=Math.floor(i/12),M=(i%12+12)%12,F=h.year===d&&h.month0===M?S:`${d}-${String(M+1).padStart(2,"0")}-01`;qe.current={iso:F,subOffset:0,guardMs:250},Se.current={iso:F,subOffset:0,monthKey:`${d}-${M}`,settleOnNextLayout:!1},Pt(s>0?"next":"prev"),D(d),B(M)},Kn=(s,i={})=>{if(We(),j.includes(s))i.fadeIfSameWindow&&st("fade");else{let V=j[j.length-1]||"";st(s>V?"next":"prev")}K(s),W(p.span==="3day"?Qe(s,S):s);let d=kt(s),M=I*12+E,F=d.year*12+d.month0,P=F!==M;P&&Pt(F>M?"next":"prev"),D(d.year),B(d.month0),i.syncAgenda!==!1&&on(s,{willChangeMonth:P})},qn=s=>{let i=p.span==="day"?s:p.span==="week"?s*7:s*3,d=Je(G,i),M=p.span==="3day"?Qe(d,S):d,F=mn(M,p.span,S),P=s>0?F[0]:F[F.length-1];We(),st(s>0?"next":"prev"),W(M),K(P);let V=kt(P),q=I*12+E,J=V.year*12+V.month0,k=J!==q;k&&Pt(J>q?"next":"prev"),D(V.year),B(V.month0),on(P,{willChangeMonth:k})},ke=Array.isArray(oe.blocks)?oe.blocks:[],At=Array.isArray(oe.workspaces)?oe.workspaces:[],Es=r.default.useMemo(()=>new Map(At.map(s=>[s.id,s])),[At]),Oe=r.default.useMemo(()=>({visibleDates:j,visibleWorkspaces:sn,includeArchived:p.includeArchived,hideShortBlocks:p.hideShortBlocks,query:ie}),[j,sn,p.includeArchived,p.hideShortBlocks,ie]),Ds=r.default.useMemo(()=>us(ke,Oe),[ke,Oe]),Lt=r.default.useMemo(()=>wt(ke,Oe),[ke,Oe]),Et=r.default.useMemo(()=>Xe(Lt),[Lt]),Bs=r.default.useMemo(()=>{let s=new Map;for(let d of wt(ke,{...Oe,ignoreWorkspaceVisibility:!0})){let M=s.get(d.workspaceId)||[];M.push(d),s.set(d.workspaceId,M)}let i=new Map;for(let[d,M]of s.entries())i.set(d,Xe(M).netMinutes);return i},[ke,Oe]),ot=r.default.useMemo(()=>vn(I,E,j),[I,E,j]),Ws=`${ot[0]||""}:${ot[ot.length-1]||""}`,Ue=r.default.useMemo(()=>wt(ke,{...Oe,visibleDates:ot}),[ke,Oe,ot]),Os=r.default.useMemo(()=>{let s=new Map;for(let i of Ue){let d=s.get(i.date)||[];d.push(i),s.set(i.date,d)}for(let i of s.values())i.sort((d,M)=>d.startMin-M.startMin||d.endMin-M.endMin);return s},[Ue]),rn=`${Ws}|${oe.revision}|${Ue.length}|${p.agendaGranularity}`;(typeof window<"u"?r.default.useLayoutEffect:r.default.useEffect)(()=>{if(p.sideTab!=="agenda")return;let s=Bn.current;Bn.current=rn;let i=qe.current;if(i&&i.iso&&It(i.iso,i)){qe.current=null;return}let d=Se.current;d&&d.iso&&d.monthKey===`${I}-${E}`&&s!==rn&&It(d.iso,{subOffset:d.subOffset,guardMs:120})&&d.settleOnNextLayout&&(Se.current=null)},[rn,p.sideTab,I,E]);let _n=r.default.useRef("");r.default.useEffect(()=>{let s=ie.trim();if(s&&s!==_n.current&&Ue.length>0){let i=Ue[Ue.length-1];i?.date&&on(i.date,{willChangeMonth:!1})}_n.current=s},[ie,Ue]);let Dt=Rt.current,ht=fe&&(ke.find(s=>s.id===fe)||Dt&&ke.find(s=>s.sessionId===Dt.sessionId&&s.endSeq>=Dt.startSeq&&s.startSeq<=Dt.endSeq))||null,rt=ht?ht.id:"",Un=(s,i,d=null,M=0)=>{if(!s)return;let F=l();if(tt.current.id===s.id&&tt.current.msgIndex===M&&F-tt.current.ts<Ao){tt.current={id:"",msgIndex:0,ts:0},Kt(e,s.sessionId);return}tt.current={id:s.id,msgIndex:M,ts:F};let P=ft(),V=d||(i&&i.currentTarget&&typeof i.currentTarget.getBoundingClientRect=="function"?i.currentTarget.getBoundingClientRect():{left:P.left+120,right:P.left+320,top:P.top+120,bottom:P.top+180}),q=gs(V,P,d?null:i&&typeof i.clientX=="number"?i.clientX:null);Rt.current={sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq},be(s.id),ne(M),R(q),Ne(!1),ue(null);let J=gt.current+1;gt.current=J,he({blockId:s.id,data:null,loading:!0,error:""}),n("scheduleDetail",{sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq}).then(k=>{J===gt.current&&(k&&k.ok?he({blockId:s.id,data:k,loading:!1,error:""}):he({blockId:s.id,data:null,loading:!1,error:k?.error||c("popoverLoadError")}))}).catch(k=>{J===gt.current&&he({blockId:s.id,data:null,loading:!1,error:String(k?.message||k)})})},$s=s=>{if(s.button!==0||!Q)return;let i=s.target;if(i&&i.closest("button, input, a"))return;_e.current&&_e.current();let d=s.clientX,M=s.clientY,F=Q.left,P=Q.top,V=F,q=P,J=!1,k=ft(),ce=Number(k.width)||1e3,$e=Number(k.height)||680,je=Fe=>{let Ot=Fe.clientX-d,$t=Fe.clientY-M;!J&&(Math.abs(Ot)>3||Math.abs($t)>3)&&(J=!0,Ne(!0)),V=Math.round(Math.max(8,Math.min(ce-120,F+Ot))),q=Math.round(Math.max(8,Math.min($e-80,P+$t)));let bt=Ln.current;bt&&(bt.style.left=`${V}px`,bt.style.top=`${q}px`)},mt=()=>{window.removeEventListener("pointermove",je),window.removeEventListener("pointerup",ze),window.removeEventListener("pointercancel",ze),window.removeEventListener("blur",ze),_e.current===mt&&(_e.current=null)},ze=()=>{J&&(Wn.current=l()+260,R(Fe=>Fe&&{...Fe,left:V,top:q})),mt()};_e.current=mt,window.addEventListener("pointermove",je),window.addEventListener("pointerup",ze),window.addEventListener("pointercancel",ze),window.addEventListener("blur",ze)},zs=s=>{if(l()<En.current)return;Se.current=null;let i=s.currentTarget||Zt.current;if(!i)return;let d=i.querySelectorAll("[data-sc-date]"),M=i.scrollTop,F=M+4,P="",V=null;for(let k=0;k<d.length;k+=1){let ce=d[k];if(ce.offsetTop<=F)P=ce.getAttribute("data-sc-date")||"",V=ce;else break}if(!P)return;let q=kt(P),J=q.year!==I||q.month0!==E;if(!(P===N&&!J)){if(rt&&We(),P!==N&&K(P),!j.includes(P)){let k=j[j.length-1]||"";st(P>k?"next":"prev"),W(p.span==="3day"?Qe(P,S):P)}if(J){let k=V?Math.max(0,M-V.offsetTop):0;qe.current={iso:P,subOffset:k,guardMs:140},Se.current={iso:P,subOffset:k,monthKey:`${q.year}-${q.month0}`,settleOnNextLayout:!1},Pt(q.year*12+q.month0>I*12+E?"next":"prev"),D(q.year),B(q.month0)}}},Fs=()=>{ge&&ue(null),!(l()<Dn.current)&&rt&&We()},Hs=(s,i,d)=>{let M=xn(d.clientX,d.clientY,ft());Nt.current=M,ue({block:s,msg:i,left:M.left,top:M.top})},Ks=s=>{let i=xn(s.clientX,s.clientY,ft());Nt.current=i;let d=An.current;d&&(d.style.left=`${i.left}px`,d.style.top=`${i.top}px`)},qs=s=>{ue(null),Ze(i=>{let d={...i};return d[s]?delete d[s]:d[s]=!0,d})},_s=s=>{ue(null),Ze(i=>i[s]?i:{...i,[s]:!0})},an=(s,i)=>{he(d=>d.data&&d.data.session&&d.data.session.id===s?{...d,data:{...d.data,session:{...d.data.session,archived:i}}}:d),wn(d=>({...d,blocks:d.blocks.map(M=>M.sessionId===s?{...M,archived:i}:M)}))},jn=(s,i)=>{an(s,i),n(i?"sessionArchive":"sessionUnarchive",{sessionId:s}).then(d=>{d&&d.ok===!1&&(an(s,!i),dt(String(d.error||"Archive action failed").slice(0,160)))}).catch(d=>{an(s,!i),dt(String(d?.message||d||"Archive action failed").slice(0,160))}).finally(()=>Xt(d=>d+1))},Us=s=>jn(s,!0),js=s=>jn(s,!1),Gs=(s,i)=>{let d=vt(i,s.workspacePath);n("openPath",{path:d,sessionId:s.sessionId}).catch(()=>{})},Ys=(s,i)=>{is(e,{sessionId:s.sessionId,filePath:i,workspacePath:s.workspacePath,fallbackOpenPath:d=>n("openPath",{path:d,sessionId:s.sessionId})}).catch(()=>{})};if(oe.available===!1)return r.default.createElement("div",{ref:g,className:"sc-root","data-sc-theme":m},r.default.createElement("div",{className:"sc-unavailable"},r.default.createElement("div",{className:"sc-unavailable-card"},r.default.createElement("div",{className:"sc-unavailable-title"},c("unavailableTitle")),r.default.createElement("div",{className:"sc-unavailable-desc"},c("unavailableDesc")),zn?r.default.createElement("div",{className:"sc-unavailable-actions"},r.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:Fn},c("closePanelAction"))):null)));let Gn=Lt.filter(s=>s.startMin<ko||s.endMin>Mo),Vs=!p.showNight&&Gn.length>0,Ie=p.showNight?0:8,it=p.showNight?24:20,Yn=(it-Ie)*Me,cn=Le(Et.netMinutes,o),Xs=Et.overlapMinutes>0?c("netTooltipParallel",{net:cn,raw:Le(Et.rawMinutes,o),overlap:Le(Et.overlapMinutes,o)}):c("netTooltipSimple",{net:cn}),Vn=new Date(l()),Bt=Vn.getHours()*60+Vn.getMinutes(),ln=j.includes(S)&&Bt>=Ie*60&&Bt<=it*60,dn=(Bt-Ie*60)/60*Me,Xn=`54px repeat(${j.length}, minmax(0, 1fr))`,Wt=new Map;for(let s of j)Wt.set(s,[]);for(let s of Lt){let i=Wt.get(s.date);i&&i.push(s)}let Jn=[],Qn=[];for(let s=Ie;s<=it;s+=1){let i=(s-Ie)*Me,d=ln&&Math.abs(i-dn)<13;Jn.push(r.default.createElement("div",{key:`h-${s}`,className:"sc-hour-lbl",style:d?{top:`${i}px`,opacity:.16}:{top:`${i}px`}},String(s).padStart(2,"0"),":00")),s<it&&Qn.push(r.default.createElement("div",{key:`half-${s}`,className:"sc-half-line",style:{top:`${10+i+Me/2}px`}}))}let Js=ie.trim(),Zn=Ut("sc-slide",Tt),Rn=p.includeInternal!==null?p.includeInternal:oe.hideInternalByDefault===!1,un=ye.blockId!==""&&(ye.blockId===rt||!!(ht&&ye.data?.session?.id===ht.sessionId));return r.default.createElement("div",{ref:g,className:"sc-root","data-sc-theme":m},r.default.createElement("div",{ref:ut,className:"sc-stage",onClick:()=>{l()<Wn.current||(v&&T(!1),A&&L(!1),_&&Y(""),rt&&We())}},r.default.createElement(Ss,{locale:o,collapsed:nt,miniYear:I,miniMonth:E,miniAnim:z,onMiniAnimEnd:()=>pe({dir:"",seq:0}),todayIso:S,focusedDate:N,visibleDates:j,monthPips:oe.monthPips||{},agendaDates:ot,agendaBlocksByDate:Os,selectedBlockId:rt,selectedMsgIndex:xe,query:ie,workspaces:At,activeWorkspaceIds:Ds,wsDurationById:Bs,visibleWorkspaces:sn,scheduleUi:p,sortOpen:A,swatchOpenFor:_,swatchAnchorTop:de,agendaScrollRef:Zt,dockSegRef:Cn,dockThumbRef:Nn,onMiniPrev:()=>Hn(-1),onMiniNext:()=>Hn(1),onSelectMiniDate:s=>Kn(s,{syncAgenda:!0}),onAgendaScroll:zs,onSelectAgendaBlock:(s,i,d=0)=>{if(Se.current=null,K(s.date),!j.includes(s.date)){let P=j[j.length-1]||"";st(s.date>P?"next":"prev"),W(p.span==="3day"?Qe(s.date,S):s.date)}let M=kn.current;if(M){let P=(Math.max(Ie*60,s.startMin)-Ie*60)/60*Me;Dn.current=l()+450,M.scrollTop=Math.max(0,P-80)}let F=i.currentTarget.getBoundingClientRect();Un(s,i,F,d)},onSetSideTab:s=>{s==="agenda"&&(qe.current={iso:N,subOffset:0,guardMs:240}),ae({sideTab:s})},onToggleAgendaGranularity:()=>ae({agendaGranularity:p.agendaGranularity==="message"?"block":"message"}),onToggleWsSection:()=>ae({wsSectionCollapsed:!p.wsSectionCollapsed}),onToggleSortOpen:()=>{Y(""),T(!1),L(s=>!s)},onSelectSort:s=>{p.wsSortKey===s?ae({wsSortDir:p.wsSortDir==="asc"?"desc":"asc"}):ae({wsSortKey:s,wsSortDir:s==="name"?"asc":"desc"}),L(!1)},onToggleWsShowAll:()=>ae({wsShowAll:!p.wsShowAll}),onToggleAllWorkspaces:(s,i)=>{let d=new Set(p.hiddenWorkspaceIds);for(let M of i)s?d.delete(M.id):d.add(M.id);ae({hiddenWorkspaceIds:Array.from(d)})},onToggleWorkspace:s=>{let i=new Set(p.hiddenWorkspaceIds);i.has(s)?i.delete(s):i.add(s),ae({hiddenWorkspaceIds:Array.from(i)})},onSoloWorkspace:s=>{let i=new Set(p.hiddenWorkspaceIds);for(let d of At)d.id===s.id?i.delete(d.id):i.add(d.id);ae({hiddenWorkspaceIds:Array.from(i)})},onToggleSwatchFor:(s,i)=>{if(L(!1),T(!1),_===s){Y("");return}let d=i.currentTarget.getBoundingClientRect(),M=ft(),F=d.bottom-M.top+4;Te(Math.max(12,Math.min(Math.max(40,(Number(M.height)||680)-96),F))),Y(s)},onPickWorkspaceSwatch:(s,i)=>{ae({wsColorMap:{...p.wsColorMap,[s]:i}}),Y("")}}),r.default.createElement("div",{className:"sc-main"},r.default.createElement("div",{className:"sc-bar"},r.default.createElement("div",{className:"sc-bar-left"},r.default.createElement("button",{type:"button",className:`sc-icon-btn${nt?"":" on"}`,title:c(nt?"expandSidebar":"collapseSidebar"),"aria-label":c(nt?"expandSidebar":"collapseSidebar"),onClick:s=>{s.stopPropagation(),ae({sideCollapsed:!nt})}},O("sidebar",14)),r.default.createElement("div",{className:"sc-nav-capsule"},r.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:c("prevPeriod"),"aria-label":c("prevPeriod"),onClick:s=>{s.stopPropagation(),qn(-1)}},O("prev",13)),r.default.createElement("button",{type:"button",onClick:s=>{s.stopPropagation(),Kn(S,{syncAgenda:!0,fadeIfSameWindow:!0})}},c("today")),r.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:c("nextPeriod"),"aria-label":c("nextPeriod"),onClick:s=>{s.stopPropagation(),qn(1)}},O("next",13))),r.default.createElement("div",{className:"sc-range-title"},fs(j,o)),r.default.createElement("div",{className:"sc-net-stat",title:Xs},r.default.createElement("span",{className:"sc-net-lbl"},c("netLabel")),r.default.createElement("strong",null,cn)),oe.partial||Sn?r.default.createElement("span",{className:"sc-sync-pill"},oe.partial?c("syncingProgress",{synced:oe.syncedCount,total:oe.totalCandidates}):c("syncingShort")):null),r.default.createElement("div",{className:"sc-bar-center"},r.default.createElement("div",{ref:Mn,className:"sc-seg",onClick:s=>s.stopPropagation()},r.default.createElement("span",{ref:Tn,className:"sc-seg-thumb","aria-hidden":"true"}),[{key:"day",label:c("spanDay")},{key:"3day",label:c("span3Day")},{key:"week",label:c("spanWeek")}].map(s=>r.default.createElement("button",{key:s.key,type:"button",className:p.span===s.key?"on":"",onClick:()=>{We(),s.key!==p.span&&st("fade"),W(s.key==="3day"?Qe(N,S):N),ae({span:s.key})}},s.label)))),r.default.createElement("div",{className:"sc-bar-right"},r.default.createElement("div",{className:"sc-search-wrap",onClick:s=>s.stopPropagation()},O("search",12),r.default.createElement("input",{type:"search",className:"sc-search",placeholder:c("searchPlaceholder"),value:ee,onCompositionStart:()=>{en.current=!0},onCompositionEnd:s=>{en.current=!1;let i=s.currentTarget.value;le(i),te(i)},onChange:s=>{let i=s.currentTarget.value;le(i),en.current||te(i)}})),r.default.createElement("div",{className:"sc-bar-actions"},r.default.createElement("div",{className:"sc-pop-anchor"},r.default.createElement("button",{type:"button",className:`sc-icon-btn${v?" on":""}`,title:c("options"),"aria-label":c("options"),onClick:s=>{s.stopPropagation(),L(!1),Y(""),T(i=>!i)}},O("sliders",13)),v?r.default.createElement("div",{className:"sc-opts-pop",onClick:s=>s.stopPropagation()},r.default.createElement("div",null,r.default.createElement("div",{className:"sc-opts-title"},c("optionsGapTitle")),r.default.createElement("div",{ref:Pn,className:"sc-seg compact"},r.default.createElement("span",{ref:In,className:"sc-seg-thumb","aria-hidden":"true"}),[15,30,60].map(s=>r.default.createElement("button",{key:s,type:"button",className:p.gapMinutes===s?"on":"",onClick:()=>ae({gapMinutes:s})},s,"m")))),r.default.createElement("div",null,r.default.createElement("div",{className:"sc-opts-title"},c("optionsDisplayTitle")),[{key:"includeArchived",label:c("optIncludeArchived")},{key:"hideShortBlocks",label:c("optHideShortBlocks")},{key:"showMessageBadge",label:c("optShowMessageBadge")},{key:"hideWeekMsgTime",label:c("optHideWeekMsgTime")},{key:"includeSidechat",label:c("optIncludeSidechat")},{key:"includeSubagent",label:c("optIncludeSubagent")},{key:"includeInternal",label:c("optIncludeInternal")},{key:"showNight",label:c("optShowNight")}].map(s=>{let i=s.key==="includeInternal"?Rn:!!p[s.key];return r.default.createElement("label",{key:s.key,className:"sc-opts-check"},r.default.createElement("span",null,s.label),r.default.createElement("input",{type:"checkbox",checked:i,onChange:()=>ae(s.key==="includeInternal"?{includeInternal:!Rn}:{[s.key]:!p[s.key]})}))})),r.default.createElement("div",{className:"sc-opts-divider"}),r.default.createElement("button",{type:"button",className:"sc-opts-settings-btn",onClick:()=>{T(!1),U(!0)}},O("settings",13),r.default.createElement("span",null,c("manageHiddenWorkspaces")))):null),zn?r.default.createElement(r.default.Fragment,null,r.default.createElement("span",{className:"sc-bar-sep","aria-hidden":"true"}),r.default.createElement("button",{type:"button",className:"sc-icon-btn sc-close-btn",title:c("closePanelTitle"),"aria-label":c("closePanelTitle"),onClick:s=>{s.stopPropagation(),Fn()}},O("close",13))):null))),Qt?r.default.createElement("div",{className:"sc-err-bar",role:"alert"},r.default.createElement("span",null,c("loadErrorPrefix"),Qt),r.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:()=>{dt(""),Xt(s=>s+1)}},c("retry"))):null,!Qt&&ke.length===0&&(Sn||oe.partial)?r.default.createElement("div",{className:"sc-banner"},r.default.createElement("span",null,oe.partial&&oe.totalCandidates>0?c("syncBannerFull",{synced:oe.syncedCount,total:oe.totalCandidates}):c("syncBannerLoading"))):null,Vs?r.default.createElement("div",{className:"sc-banner"},r.default.createElement("span",null,c("nightBanner",{count:Gn.length})),r.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:s=>{s.stopPropagation(),ae({showNight:!0})}},c("expand24h"))):null,r.default.createElement("div",{ref:kn,className:"sc-cal-scroll",onScroll:Fs},r.default.createElement("div",{className:"sc-col-headers",style:{gridTemplateColumns:Xn}},r.default.createElement("div",{className:"sc-gutter-head"},Eo()),j.map(s=>{let i=Wt.get(s)||[],d=Xe(i),M=Number(s.slice(8,10)),F=at(s,o),P=new Date(`${s}T00:00:00`).getDay(),V=P===0||P===6,q=s===S,J=s===N,k=Math.min(100,Math.round(d.netMinutes/480*100)),ce=["sc-day-head"];return V&&ce.push("is-weekend"),q&&ce.push("is-today"),J&&ce.push("is-focused"),r.default.createElement("div",{key:s,className:ce.join(" "),onClick:$e=>{$e.stopPropagation(),K(s),It(s)}},r.default.createElement("div",{className:"sc-day-head-inner"},r.default.createElement("div",{className:"sc-day-left"},r.default.createElement("span",{className:"sc-day-wd"},F),r.default.createElement("span",{className:"sc-day-num"},M)),r.default.createElement("div",{className:"sc-day-right"},r.default.createElement("span",{className:"sc-day-dur"},d.netMinutes>0?Le(d.netMinutes,o):"\u2014"),r.default.createElement("div",{className:"sc-day-bar-track"},r.default.createElement("div",{className:"sc-day-bar-fill",style:{width:`${k}%`}})))))})),r.default.createElement("div",{className:`sc-grid-body${Zn?` ${Zn}`:""}`,style:{gridTemplateColumns:Xn},onAnimationEnd:s=>{s.target===s.currentTarget&&f({dir:"",seq:0})}},Qn,r.default.createElement("div",{className:"sc-gutter",style:{height:`${Yn}px`}},Jn,ln?r.default.createElement("div",{className:"sc-now-lbl",style:{top:`${dn}px`}},re(Bt)):null),j.map(s=>{let i=new Map,d=(Wt.get(s)||[]).filter(k=>k.endMin>Ie*60&&k.startMin<it*60).map(k=>(i.set(k.id,{startMin:k.startMin,endMin:k.endMin}),{...k,startMin:Math.max(Ie*60,k.startMin),endMin:Math.min(it*60,k.endMin)})),M=fn(d),F=new Date(`${s}T00:00:00`).getDay(),P=F===0||F===6,V=s===S,q=s===N,J=["sc-day-col"];return P&&J.push("is-weekend"),V&&J.push("is-today"),q&&J.push("is-focused"),r.default.createElement("div",{key:s,className:J.join(" "),style:{height:`${Yn}px`,backgroundSize:`100% ${Me}px`}},V&&ln?r.default.createElement("div",{className:"sc-now-line",style:{top:`${dn}px`}}):null,M.map(k=>{let ce=100/Math.max(1,k.totalCols),$e=k.col*ce,je=i.get(k.id),mt=je?je.startMin:k.startMin,ze=je?je.endMin:k.endMin,Fe=(k.startMin-Ie*60)/60*Me,Ot=(k.endMin-k.startMin)/60*Me,$t=Math.max(qt,Math.round(Ot-2)),bt=Es.get(k.workspaceId)||{id:k.workspaceId,path:k.workspacePath},es=Be(bt,p.wsColorMap),ts=k.id===rt,Qs=!!(Ce&&k.groupKey===Ce&&!ts);return r.default.createElement(ys,{key:k.id,block:k,locale:o,displayStart:mt,displayEnd:ze,topPx:Fe,heightPx:$t,leftPct:$e,colW:ce,barCss:`var(--sc-ws-${es})`,bgCss:`var(--sc-ws-${es}-bg)`,isSelected:ts,isSibling:Qs,selectedMsgIndex:xe,showMessageBadge:p.showMessageBadge,hideMsgTime:p.span==="week"&&p.hideWeekMsgTime,isScrollOpen:!!$[k.id],trimmedQuery:Js,onOpenBlockDetail:Un,onHoverGroup:x,onLeaveGroup:Zs=>{Ce===Zs&&x("")},onToggleCardScroll:qs,onUnlockCardScroll:_s,onEnterMsgTooltip:Hs,onMoveMsgTooltip:Ks,onClearMsgTooltip:()=>ue(null)})}))})))),r.default.createElement(ws,{locale:o,block:ht,pos:Q,dragged:se,highlightMsgIndex:xe,detail:un?ye.data:null,detailLoading:un&&ye.loading,detailError:un?ye.error:"",wsColorMap:p.wsColorMap,popRef:Ln,onStartDrag:$s,onOpenChat:s=>Kt(e,s.sessionId),onArchiveSession:Us,onUnarchiveSession:js,onPreviewFile:Ys,onOpenFileOs:Gs}),ge?r.default.createElement("div",{ref:An,className:"sc-hover-tip",role:"tooltip",style:{left:`${Nt.current.left}px`,top:`${Nt.current.top}px`}},r.default.createElement("div",{className:"sc-hover-tip-meta"},"#",ge.msg.index," \xB7 ",re(ge.msg.startMin),"\u2013",re(ge.msg.endMin)," \xB7 ",ge.block.workspaceName,ge.msg.foldedCount>0?` \xB7 ${c("foldedWakeupBadge",{count:ge.msg.foldedCount})}`:""),r.default.createElement("div",{className:"sc-hover-tip-title"},ge.msg.userPreview||ge.block.title),ge.msg.replyPreview?r.default.createElement("div",{className:"sc-hover-tip-snip"},ge.msg.replyPreview):null):null,me?r.default.createElement("div",{className:"sc-modal-backdrop",onClick:s=>{s.stopPropagation(),U(!1)}},r.default.createElement("div",{className:"sc-modal-card",onClick:s=>s.stopPropagation()},r.default.createElement("div",{className:"sc-modal-head"},r.default.createElement("div",{className:"sc-modal-title"},c("settingsTitle")),r.default.createElement("button",{type:"button",className:"sc-icon-btn","aria-label":c("modalCloseAria"),onClick:()=>U(!1)},O("close",14))),r.default.createElement("div",{className:"sc-modal-body"},r.default.createElement(Gt,{rpc:n,locale:o,theme:m,onSettingsChanged:()=>{Xt(s=>s+1),u&&u()}})))):null))}var Yt="dsh-session-cal-styles",Is=`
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
  --sc-range-bg: rgba(255, 255, 255, 0.11);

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
  --sc-range-bg: rgba(15, 23, 42, 0.082);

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

/* \u2500\u2500 Mini-Month Calendar (aligned with demo) \u2500\u2500 */
.sc-mini {
  flex: 0 0 auto;
  padding: 10px 10px 0;
  overflow: hidden;
  user-select: none;
}
.sc-mini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  padding: 0 2px;
}
.sc-mini-title {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-family: var(--sc-font-display);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
}
.sc-mini-year {
  color: var(--sc-red);
  font-weight: 600;
}
.sc-mini-nav {
  display: inline-flex;
  gap: 2px;
}
.sc-mini-nav button {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--sc-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 120ms ease, color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-nav button:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-mini-nav button:active {
  transform: scale(0.92);
}
.sc-mini-dow {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 3px;
}
.sc-mini-dow span {
  text-align: center;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--sc-ink-3);
  padding-bottom: 2px;
}
.sc-mini-dow span.is-wknd {
  color: var(--sc-ink-muted);
}
.sc-mini-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 3px;
  column-gap: 0;
  text-align: center;
}
.sc-mini-cell {
  position: relative;
  height: 30px;
  border: none;
  border-radius: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--sc-ink-2);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  transition: color 120ms ease, background-color 140ms ease;
}
.sc-mini-cell:hover {
  color: var(--sc-ink-1);
}
.sc-mini-cell.is-out {
  opacity: 0.3;
}
.sc-mini-cell.in-range {
  background: var(--sc-range-bg);
  color: var(--sc-ink-1);
}
.sc-mini-cell.range-start {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
.sc-mini-cell.range-end {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
.sc-mini-cell.range-solo {
  border-radius: 999px;
}
.sc-mini-day {
  position: relative;
  z-index: 1;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 400;
  line-height: 21px;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-cell:hover .sc-mini-day {
  background: var(--sc-bg-hover);
}
.sc-mini-cell:active .sc-mini-day {
  transform: scale(0.9);
}
.sc-mini-cell.is-today:not(.is-focused) .sc-mini-day {
  background: transparent;
  color: var(--sc-accent);
  font-weight: 500;
}
.sc-mini-cell.is-focused .sc-mini-day,
.sc-mini-cell.is-today.is-focused .sc-mini-day {
  background: var(--sc-accent);
  color: #ffffff;
  font-weight: 600;
  animation: scMiniFocusPop 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-mini-pips {
  position: relative;
  z-index: 1;
  height: 3.5px;
  display: flex;
  align-items: center;
  gap: 2px;
}
.sc-mini-pip {
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
}
@keyframes scMiniFocusPop {
  from {
    transform: scale(0.84);
  }
  to {
    transform: scale(1);
  }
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
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-pop-bg);
  color: var(--sc-ink-2);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.24);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 130ms ease, color 130ms ease, border-color 130ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-root[data-sc-theme="light"] .sc-dock,
.sc-root[data-sc-theme="light"] .sc-gran-btn {
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12);
}
.sc-gran-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-gran-btn:active {
  transform: scale(0.92);
}
.sc-gran-btn.is-msg {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-gran-btn.is-msg:hover {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent);
  color: var(--sc-accent);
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
.sc-bar-actions {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: 0 0 auto;
}
.sc-bar-sep {
  width: 1px;
  height: 15px;
  background: var(--sc-bd-1);
  flex: 0 0 auto;
}
.sc-close-btn {
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease, transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-close-btn:active {
  transform: scale(0.92);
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
.sc-day-head.is-today .sc-day-wd {
  color: var(--sc-accent);
}
.sc-day-head.is-today .sc-day-num {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--sc-accent);
  color: #ffffff;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
.sc-unavailable-actions {
  margin-top: 6px;
  display: flex;
  justify-content: center;
}
`;function Mt(t){let e=Ve(t,"locale");if(e&&typeof e.getLocale=="function")try{let n=e.getLocale();if(typeof n=="string")return Ft(n);if(n&&typeof n=="object")return Ft(n.id||n.locale)}catch{}return typeof navigator<"u"&&navigator.language?Ft(navigator.language):"zh"}function As(t){let[e,n]=Z.default.useState(()=>Mt(t));return Z.default.useEffect(()=>{let o=Ve(t,"locale");if(n(Mt(t)),o&&typeof o.subscribe=="function")try{let a=o.subscribe(()=>n(Mt(t)));return typeof a=="function"?a:void 0}catch{return}},[t]),e}var Vt=class extends Z.default.Component{constructor(e){super(e),this.state={hasError:!1,message:""}}static getDerivedStateFromError(e){return{hasError:!0,message:String(e?.message||e||"Render error")}}render(){return this.state.hasError?Z.default.createElement("div",{className:"sc-unavailable"},Z.default.createElement("div",{className:"sc-unavailable-card"},Z.default.createElement("div",{className:"sc-unavailable-title"},"Session Calendar Error"),Z.default.createElement("div",{className:"sc-unavailable-desc"},this.state.message))):this.props.children}};function Bo(t){let e=!!(t&&t.active),n=t&&t.size||16;return Z.default.createElement("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block",flex:"0 0 auto",opacity:e?1:.86}},Z.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"3",stroke:"currentColor",strokeWidth:"1.9"}),Z.default.createElement("path",{d:"M3 9.2H21",stroke:"currentColor",strokeWidth:"1.7"}),Z.default.createElement("path",{d:"M8 2.8V6.2M16 2.8V6.2",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),Z.default.createElement("rect",{x:"6.5",y:"12",width:"4.8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.9"}),Z.default.createElement("rect",{x:"6.5",y:"16",width:"8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.65"}),Z.default.createElement("rect",{x:"13",y:"12",width:"4.5",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.75"}))}function Wo(t){let e=os(),n=new Set,o=0,a=()=>{o+=1;for(let m of n)try{m()}catch{}};t.effect(()=>{if(typeof document>"u")return;let m=document.getElementById(Yt);return m||(m=document.createElement("style"),m.id=Yt,m.setAttribute("data-sc-style","1"),document.head.appendChild(m)),m.textContent=Is,()=>{let S=document.getElementById(Yt);S&&S.parentNode&&S.parentNode.removeChild(S),n=new Set}});function u(){let m=As(t),[S,h]=Z.default.useState(o);return Z.default.useEffect(()=>{let p=()=>h(o);return n.add(p),()=>{n.delete(p)}},[]),Z.default.createElement(Vt,null,Z.default.createElement(Ps,{ctx:t,rpc:e,locale:m,externalRefreshSeq:S,onSettingsChanged:a}))}function l(){let m=As(t);return Z.default.createElement(Vt,null,Z.default.createElement(Gt,{rpc:e,locale:m,onSettingsChanged:a}))}let c=()=>ve(Mt(t))("pluginTitle"),g=()=>ve(Mt(t))("settingsTitle");t.slots.inject("main",()=>t.slots.register({name:"main",key:"session-cal"},u)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"session-cal",order:25,label:c},Bo)),t.slots.inject("settings.section",()=>t.slots.register({name:"settings.section",id:"session-cal",order:62,label:g,inject:()=>({})},l))}var Oo={inject:["slots"],apply:Wo};return ro($o);})();

    const mod = __scModule && (__scModule.default || __scModule)
    if (mod && typeof mod.__factory === 'function') return mod.__factory(require)
    return mod
  },
})
