window.__ModuleLoader__.load({
  id: "dsh-session-cal",
  factory: function (require) {
"use strict";var __scModule=(()=>{var Mr=Object.create;var Fn=Object.defineProperty;var Tr=Object.getOwnPropertyDescriptor;var Cr=Object.getOwnPropertyNames;var Nr=Object.getPrototypeOf,Pr=Object.prototype.hasOwnProperty;var Ht=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Ir=(e,t)=>{for(var n in t)Fn(e,n,{get:t[n],enumerable:!0})},no=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Cr(t))!Pr.call(e,a)&&a!==n&&Fn(e,a,{get:()=>t[a],enumerable:!(o=Tr(t,a))||o.enumerable});return e};var Ot=(e,t,n)=>(n=e!=null?Mr(Nr(e)):{},no(t||!e||!e.__esModule?Fn(n,"default",{value:e,enumerable:!0}):n,e)),Er=e=>no(Fn({},"__esModule",{value:!0}),e);var Ma={};Ir(Ma,{default:()=>Sa});var Me=Ot(Ht("react"),1);function _n(e){let t=String(e||"").trim().toLowerCase();return t.startsWith("en")?"en":(t.startsWith("zh"),"zh")}var Rn=Object.freeze({zh:Object.freeze({teal:"\u677E\u7EFF",ochre:"\u6696\u8D6D",indigo:"\u9752\u9EDB",terracotta:"\u8D64\u9676",moss:"\u82D4\u7EFF",plum:"\u7EDB\u7D2B",umber:"\u8336\u8910",steel:"\u94C5\u84DD",coral:"\u73CA\u745A",jade:"\u7FE1\u7FE0",cyan:"\u6CA7\u9752",violet:"\u5807\u7D2B",amber:"\u7425\u73C0",rose:"\u8537\u8587",olive:"\u6A44\u6984",slate:"\u77F3\u677F"}),en:Object.freeze({teal:"Teal",ochre:"Ochre",indigo:"Indigo",terracotta:"Terracotta",moss:"Moss",plum:"Plum",umber:"Umber",steel:"Steel",coral:"Coral",jade:"Jade",cyan:"Cyan",violet:"Violet",amber:"Amber",rose:"Rose",olive:"Olive",slate:"Slate"})}),ut={zh:{pluginTitle:"\u4F1A\u8BDD\u65E5\u7A0B",settingsTitle:"\u4F1A\u8BDD\u65E5\u7A0B",today:"\u4ECA\u5929",prevPeriod:"\u4E0A\u4E00\u5468\u671F",nextPeriod:"\u4E0B\u4E00\u5468\u671F",prevMonth:"\u4E0A\u4E2A\u6708",nextMonth:"\u4E0B\u4E2A\u6708",expandSidebar:"\u5C55\u5F00\u65E5\u5386\u4FA7\u680F",collapseSidebar:"\u6536\u8D77\u65E5\u5386\u4FA7\u680F",netLabel:"\u51C0\u6295\u5165",netTooltipSimple:"\u51C0\u6295\u5165 {net}",netTooltipParallel:"\u51C0\u6295\u5165 {net} \xB7 \u7D2F\u8BA1 {raw} \xB7 \u5E76\u884C +{overlap}",syncingShort:"\u540C\u6B65\u4E2D\u2026",syncingProgress:"\u540C\u6B65\u4E2D {synced}/{total}",syncBannerFull:"\u6B63\u5728\u5EFA\u7ACB\u65E5\u7A0B\u7D22\u5F15\uFF08{synced}/{total}\uFF09\u2026 \u9996\u6B21\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\u53EF\u80FD\u9700\u6570\u79D2\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u5237\u65B0",syncBannerLoading:"\u6B63\u5728\u52A0\u8F7D\u65E5\u7A0B\u2026",spanDay:"\u65E5",span3Day:"\u4E09\u5929",spanWeek:"\u5468",layoutToTransposed:"\u5207\u6362\u4E3A\u8F6C\u7F6E\u89C6\u56FE\uFF08\u65E5\u671F\u6309\u884C\u3001\u65F6\u95F4\u6309\u5217\uFF09",layoutToVertical:"\u5207\u6362\u4E3A\u6807\u51C6\u7EB5\u5217\u89C6\u56FE\uFF08\u65E5\u671F\u6309\u5217\u3001\u65F6\u95F4\u6309\u884C\uFF09",weekDaysPill:"{count}\u5929",weekDaysPillWithTemp:"{count}\u5929 \xB7 \u542B\u4E34\u65F6",weekDaysPillTitle:"\u5468\u89C6\u56FE\u5DF2\u9690\u85CF\u90E8\u5206\u661F\u671F\uFF0C\u70B9\u51FB\u6253\u5F00\u9009\u9879\u8C03\u6574",searchPlaceholder:"\u641C\u7D22\u7528\u6237\u6D88\u606F\u3001\u6807\u9898\u6216\u5DE5\u4F5C\u533A\u2026",options:"\u9009\u9879",closePanelTitle:"\u5173\u95ED\u5E76\u8FD4\u56DE\u5BF9\u8BDD (Esc)",closePanelAction:"\u8FD4\u56DE\u5BF9\u8BDD",optionsGapTitle:"\u9759\u9ED8\u5206\u6BB5\u95F4\u9694",optionsWeekdaysTitle:"\u5468\u89C6\u56FE\u663E\u793A\u661F\u671F",optionsWeekdaysCount:"\u5DF2\u9009 {count}/7 \u5929",optionsWeekdaysOnlyWeek:"\u4EC5\u5468\u89C6\u56FE\u751F\u6548",presetWorkweek:"\u5DE5\u4F5C\u65E5 (5\u5929)",presetFullWeek:"\u6574\u5468 (7\u5929)",keepAtLeastOneWeekday:"\u81F3\u5C11\u4FDD\u7559 1 \u5929",tempRevealedTag:"\u4E34\u65F6\u663E\u793A",tempRehideTitle:"\u7ACB\u5373\u6062\u590D\u9690\u85CF",tpHeaderTitle:"\u4F1A\u8BDD\u4E0E\u6D88\u606F",tpExpandAllMsgs:"\u5C55\u5F00\u5168\u90E8\u6D88\u606F",tpCollapseAllMsgs:"\u6536\u8D77\u5168\u90E8\u6D88\u606F",tpResizeTitle:"\u62D6\u62FD\u8C03\u6574\u5DE6\u4FA7\u5217\u8868\u5BBD\u5EA6",tpDayCollapsedTag:"\u5DF2\u6298\u53E0",tpDayBlocksCount:"{count}\u5757",tpDayEmpty:"\u5F53\u65E5\u65E0\u4F1A\u8BDD\u8BB0\u5F55",tpToggleDayTitle:"\u70B9\u51FB\u6298\u53E0/\u5C55\u5F00\u5F53\u65E5\u4F1A\u8BDD",tpToggleBlockTitle:"\u70B9\u51FB\u5C55\u5F00/\u6298\u53E0\u5757\u5185\u6D88\u606F\uFF08\u53CC\u51FB\u6253\u5F00\u5BF9\u8BDD\uFF09",tpOpenSingleBlockTitle:"\u70B9\u51FB\u67E5\u770B\u8BE6\u60C5\uFF08\u53CC\u51FB\u6253\u5F00\u5BF9\u8BDD\uFF09",tpScrubActiveMsgs:"{count} \u6761\u6D3B\u8DC3\u6D88\u606F",tpScrubGapTag:"\u95F4\u9699\u5F52\u5C5E",tpScrubHintSingle:"\u70B9\u51FB\u5C55\u5F00\u5E76\u9AD8\u4EAE\u6B64\u6D88\u606F\u884C",tpScrubHintMulti:"\u70B9\u51FB\u5C55\u5F00\u5E76\u9AD8\u4EAE\u5168\u90E8 {count} \u6761\u5E76\u884C\u6D88\u606F",tpScrubBlockScope:"{workspace}\uFF08\u5757\u5185\uFF09",optionsDisplayTitle:"\u663E\u793A\u4E0E\u8FC7\u6EE4",optIncludeArchived:"\u663E\u793A\u5DF2\u5F52\u6863\u4F1A\u8BDD",optHideShortBlocks:"\u9690\u85CF\u6781\u77ED\u5BF9\u8BDD\uFF081\u8F6E\u22642\u5206\uFF09",optShowMessageBadge:"\u5361\u7247\u663E\u793A\u6D88\u606F\u6761\u6570\u5FBD\u7AE0",optHideWeekMsgTime:"\u5468\u89C6\u56FE\u9690\u85CF\u6D88\u606F\u65F6\u95F4",optIncludeSidechat:"\u5305\u542B\u987A\u4FBF\u95EE\uFF08Sidechat\uFF09",optIncludeSubagent:"\u5305\u542B\u5B50\u667A\u80FD\u4F53",optIncludeInternal:"\u5305\u542B\u5185\u90E8 Agent \u5DE5\u4F5C\u533A",optShowNight:"\u663E\u793A 00:00\u201324:00 \u5168\u5929",manageHiddenWorkspaces:"\u7BA1\u7406\u9690\u85CF\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u8FC7\u6EE4\u2026",nightBanner:"\u5F53\u524D\u89C6\u56FE\u6709 {count} \u6761\u591C\u95F4\u8BB0\u5F55\uFF0800:00\u201308:00 \u6216 20:00\u201324:00\uFF09",expand24h:"\u5C55\u5F00 24 \u5C0F\u65F6\u89C6\u56FE",loadErrorPrefix:"\u65E5\u7A0B\u52A0\u8F7D\u5931\u8D25\uFF1A",retry:"\u91CD\u8BD5",unavailableTitle:"\u4F1A\u8BDD\u65E5\u7A0B\u6682\u4E0D\u53EF\u7528",unavailableDesc:"Host \u4F1A\u8BDD\u65E5\u7A0B\u670D\u52A1\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u3002",dockAgenda:"\u6E05\u5355",dockFilter:"\u7B5B\u9009",granularityToMessage:"\u5207\u6362\u4E3A\u9010\u6761\u7528\u6237\u6D88\u606F\u663E\u793A",granularityToBlock:"\u5207\u6362\u4E3A\u6309\u65F6\u95F4\u5757\u805A\u5408\u663E\u793A",granularityBlockBadge:"\u5757",granularityMsgBadge:"\u6761",agendaEmptyDay:"\u65E0\u8BB0\u5F55",agendaNoMatch:"\u65E0\u5339\u914D\u8BB0\u5F55",filterWorkspaces:"\u5DE5\u4F5C\u533A",filterShowAll:"\u5168\u90E8",filterActiveOnly:"\u672C\u671F",filterSort:"\u6392\u5E8F",sortUpdatedAt:"\u6309\u6700\u8FD1\u6D3B\u8DC3",sortCreatedAt:"\u6309\u521B\u5EFA\u65F6\u95F4",sortName:"\u6309\u540D\u79F0",selectAll:"\u5168\u9009",deselectAll:"\u5168\u4E0D\u9009",soloAction:"\u4EC5\u770B",noActiveWorkspaces:"\u5F53\u524D\u65F6\u95F4\u7A97\u53E3\u5185\u65E0\u6D3B\u8DC3\u5DE5\u4F5C\u533A",changeSwatchTitle:"\u5207\u6362\u5DE5\u4F5C\u533A\u989C\u8272",customColorPickTitle:"\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u5668\u9009\u62E9\u81EA\u5B9A\u4E49\u989C\u8272",customColorHexAria:"\u8F93\u5165\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C",resetDefaultColor:"\u6062\u590D\u9ED8\u8BA4",msgCountUnit:"{count}\u6761",msgCountScrollOn:"{count}\u6761 \u2195",turnCountUnit:"{count}\u8F6E",unlockCardScrollTitle:"\u70B9\u51FB\u5207\u6362\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5168\u90E8 {count} \u6761\u6D88\u606F",lockCardScrollTitle:"\u70B9\u51FB\u6536\u8D77\u5757\u5185\u6EDA\u52A8",moreMessagesTall:"+ \u5176\u4F59 {count} \u6761\u6D88\u606F",moreMessagesShortTitle:"\u70B9\u51FB\u5207\u6362\u5230\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5176\u4F59 {count} \u6761\u6D88\u606F",foldedWakeupTooltip:"\u542B {count} \u6B21\u540E\u53F0\u5524\u9192\u5DF2\u81EA\u52A8\u6298\u53E0",foldedWakeupBadge:"+{count} \u5524\u9192",scheduledCronTag:"\u5B9A\u65F6",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} \u5206\u652F",forkSharedTitle:"\u6B64\u6BB5\u5386\u53F2\u4E0E\u5176\u4ED6 {count} \u4E2A\u5206\u652F\u5171\u4EAB\uFF0C\u5DF2\u6309\u6D3B\u8DC3\u4E3B\u7EBF\u4F18\u5148\u5F52\u5C5E\u5230\u672C\u4F1A\u8BDD",liveBadge:"\u8FDB\u884C\u4E2D",archivedBadge:"\u5DF2\u5F52\u6863",sidechatBadge:"\u987A\u4FBF\u95EE",subagentBadge:"\u5B50\u667A\u80FD\u4F53",internalBadge:"\u5185\u90E8",popoverMessagesHeader:"\u65F6\u95F4\u5757\u5185\u7528\u6237\u6D88\u606F\uFF08{count}\uFF09",popoverFilesHeader:"\u6D89\u53CA\u6587\u4EF6\uFF08{count}\uFF09",popoverLoading:"\u6B63\u5728\u52A0\u8F7D\u6D88\u606F\u8BE6\u60C5\u2026",popoverLoadError:"\u52A0\u8F7D\u8BE6\u60C5\u5931\u8D25",popoverNoMessages:"\u8BE5\u65F6\u95F4\u5757\u6682\u65E0\u7528\u6237\u6D88\u606F\u6587\u672C",popoverOpenChat:"\u5728\u5BF9\u8BDD\u9875\u6253\u5F00",popoverArchive:"\u5F52\u6863\u4F1A\u8BDD",popoverUnarchive:"\u53D6\u6D88\u5F52\u6863",popoverDraggingHint:"\u6309\u4F4F\u9876\u680F\u53EF\u62D6\u52A8",fileOpenSidebarTitle:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8\uFF08\u82E5\u4E0D\u53EF\u7528\u5C06\u7528\u7CFB\u7EDF\u6253\u5F00\uFF09",fileOpenOsTitle:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileCopyPathTitle:"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",fileCopiedToast:"\u5DF2\u590D\u5236\u8DEF\u5F84",fileMenuPreview:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8",fileMenuOpenOs:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileMenuCopyPath:"\u590D\u5236\u5B8C\u6574\u8DEF\u5F84",settingsSubtitle:"\u88AB\u6392\u9664\u7684\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u5173\u952E\u8BCD\u4F1A\u8BDD\u4E0D\u4F1A\u51FA\u73B0\u5728\u65E5\u7A0B\u3001\u8FC7\u6EE4\u5217\u8868\u548C\u51C0\u6295\u5165\u7EDF\u8BA1\u4E2D\uFF1B\u672A\u5F52\u5C5E\u4EFB\u4F55\u5DE5\u4F5C\u533A\u7684\u6E38\u79BB/\u540E\u53F0\u4F1A\u8BDD\u5DF2\u81EA\u52A8\u6392\u9664\u3002",settingsKnownTitle:"\u5DF2\u77E5\u5DE5\u4F5C\u533A\uFF08\u52FE\u9009\u4EE5\u6C38\u4E45\u9690\u85CF\uFF09",settingsNoKnownWorkspaces:"\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u7684\u5DE5\u4F5C\u533A",settingsHiddenByPrefixTag:"\u5DF2\u88AB\u8DEF\u5F84\u89C4\u5219\u9690\u85CF",settingsPrefixTitle:"\u6309\u76EE\u5F55\u8DEF\u5F84\u524D\u7F00\u6C38\u4E45\u9690\u85CF",settingsPrefixDesc:"\u5339\u914D\u8BE5\u76EE\u5F55\u53CA\u5176\u5168\u90E8\u5B50\u76EE\u5F55\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u4E0E\u659C\u6760\u65B9\u5411\uFF09\u3002",settingsPrefixPlaceholder:"\u4F8B\u5982\uFF1AD:\\scratch \u6216 /tmp/demos",settingsAddPrefix:"\u6DFB\u52A0\u89C4\u5219",settingsRemovePrefix:"\u79FB\u9664",settingsNoPrefixes:"\u6682\u65E0\u81EA\u5B9A\u4E49\u8DEF\u5F84\u524D\u7F00\u89C4\u5219",settingsKeywordTitle:"\u6309\u4F1A\u8BDD\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4",settingsKeywordDesc:"\u4F1A\u8BDD\u6807\u9898\u6216\u9996\u6761\u6D88\u606F\u5305\u542B\u4EFB\u4E00\u5173\u952E\u8BCD\u65F6\u6C38\u4E45\u9690\u85CF\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\uFF09\u3002",settingsKeywordPlaceholder:"\u4F8B\u5982\uFF1A\u6458\u8981\u5668\u3001\u6D4B\u8BD5\u3001\u9762\u5305\u673A",settingsAddKeyword:"\u6DFB\u52A0\u5173\u952E\u8BCD",settingsNoKeywords:"\u6682\u65E0\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4\u89C4\u5219",settingsInternalTitle:"\u5185\u90E8\u5DE5\u4F5C\u533A\u8FC7\u6EE4",settingsInternalToggle:"\u9ED8\u8BA4\u9690\u85CF\u63D2\u4EF6\u5185\u90E8\u5DE5\u4F5C\u533A\uFF08internal-workspace/* \u7B49\uFF09",settingsCacheTitle:"\u672C\u5730 SQLite \u6D3E\u751F\u7D22\u5F15\u7F13\u5B58",settingsCacheMeta:"\u5DF2\u7D22\u5F15 {sessions} \u4E2A\u4F1A\u8BDD \xB7 {turns} \u6761\u8F6E\u6B21 \xB7 {size}",settingsRebuildCache:"\u91CD\u5EFA\u7D22\u5F15\u7F13\u5B58",settingsRebuildingCache:"\u6B63\u5728\u91CD\u5EFA\u2026",settingsRebuildDone:"\u7F13\u5B58\u5DF2\u6E05\u7A7A\uFF0C\u5C06\u5728\u4E0B\u6B21\u67E5\u770B\u65E5\u7A0B\u65F6\u81EA\u52A8\u91CD\u5EFA\u3002",settingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",settingsClose:"\u5173\u95ED",modalCloseAria:"\u5173\u95ED\u8BBE\u7F6E\u7A97\u53E3",unitHour:"h",unitMin:"m",weekdayShort:["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],weekdayFull:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"]},en:{pluginTitle:"Session Calendar",settingsTitle:"Session Calendar",today:"Today",prevPeriod:"Previous period",nextPeriod:"Next period",prevMonth:"Previous month",nextMonth:"Next month",expandSidebar:"Expand calendar sidebar",collapseSidebar:"Collapse calendar sidebar",netLabel:"Net",netTooltipSimple:"Net duration {net}",netTooltipParallel:"Net {net} \xB7 Raw {raw} \xB7 Parallel +{overlap}",syncingShort:"Syncing\u2026",syncingProgress:"Syncing {synced}/{total}",syncBannerFull:"Indexing sessions ({synced}/{total})\u2026 Initial scan may take a few seconds and refreshes automatically.",syncBannerLoading:"Loading schedule\u2026",spanDay:"Day",span3Day:"3 Days",spanWeek:"Week",layoutToTransposed:"Switch to transposed view (dates as rows, time as columns)",layoutToVertical:"Switch to standard vertical view (dates as columns, time as rows)",weekDaysPill:"{count}d",weekDaysPillWithTemp:"{count}d \xB7 temp",weekDaysPillTitle:"Some weekdays are hidden in Week view \u2014 click to configure",searchPlaceholder:"Search messages, titles, workspaces\u2026",options:"Options",closePanelTitle:"Close & return to conversation (Esc)",closePanelAction:"Back to Chat",optionsGapTitle:"Silent Gap Clustering",optionsWeekdaysTitle:"Week View Days",optionsWeekdaysCount:"{count}/7 days",optionsWeekdaysOnlyWeek:"Week view only",presetWorkweek:"Workweek (5d)",presetFullWeek:"Full week (7d)",keepAtLeastOneWeekday:"Keep at least 1 day visible",tempRevealedTag:"Temp",tempRehideTitle:"Hide again immediately",tpHeaderTitle:"Sessions & Messages",tpExpandAllMsgs:"Expand all",tpCollapseAllMsgs:"Collapse all",tpResizeTitle:"Drag to resize left table",tpDayCollapsedTag:"Folded",tpDayBlocksCount:"{count} blk",tpDayEmpty:"No sessions on this day",tpToggleDayTitle:"Click to collapse/expand day",tpToggleBlockTitle:"Click to expand/collapse messages (double-click to open chat)",tpOpenSingleBlockTitle:"Click to inspect details (double-click to open chat)",tpScrubActiveMsgs:"{count} active",tpScrubGapTag:"Gap",tpScrubHintSingle:"Click to expand & highlight this message",tpScrubHintMulti:"Click to expand & highlight all {count} parallel messages",tpScrubBlockScope:"{workspace} (block)",optionsDisplayTitle:"Display & Filters",optIncludeArchived:"Show archived sessions",optHideShortBlocks:"Hide short chats (1 turn \u22642m)",optShowMessageBadge:"Show message count badge",optHideWeekMsgTime:"Hide message times in Week view",optIncludeSidechat:"Include Sidechat",optIncludeSubagent:"Include subagents",optIncludeInternal:"Include internal agent workspaces",optShowNight:"Show full 00:00\u201324:00 day",manageHiddenWorkspaces:"Manage hidden workspaces & title filters\u2026",nightBanner:"{count} night item(s) outside 08:00\u201320:00 in this view",expand24h:"Show 24-hour view",loadErrorPrefix:"Failed to load schedule: ",retry:"Retry",unavailableTitle:"Session Calendar Unavailable",unavailableDesc:"The Host schedule service is not ready yet. Please retry shortly.",dockAgenda:"Agenda",dockFilter:"Filter",granularityToMessage:"Switch to per-message Agenda",granularityToBlock:"Switch to per-block Agenda",granularityBlockBadge:"Blk",granularityMsgBadge:"Msg",agendaEmptyDay:"No records",agendaNoMatch:"No matches",filterWorkspaces:"Workspaces",filterShowAll:"All",filterActiveOnly:"Active",filterSort:"Sort",sortUpdatedAt:"Recently active",sortCreatedAt:"Created time",sortName:"Name",selectAll:"All",deselectAll:"None",soloAction:"Only",noActiveWorkspaces:"No active workspaces in this window",changeSwatchTitle:"Pick workspace color",customColorPickTitle:"Pick custom color",customColorHexAria:"Hex color code",resetDefaultColor:"Reset default",msgCountUnit:"{count}",msgCountScrollOn:"{count} \u2195",turnCountUnit:"{count}t",unlockCardScrollTitle:"Scroll inside card to view all {count} messages",lockCardScrollTitle:"Collapse in-card scroll",moreMessagesTall:"+ {count} more messages",moreMessagesShortTitle:"Click to scroll through {count} more messages",foldedWakeupTooltip:"{count} background wakeup(s) folded",foldedWakeupBadge:"+{count} auto",scheduledCronTag:"Cron",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} fork",forkSharedTitle:"Shared with {count} other fork(s); assigned to active mainline",liveBadge:"Live",archivedBadge:"Archived",sidechatBadge:"Sidechat",subagentBadge:"Subagent",internalBadge:"Internal",popoverMessagesHeader:"User messages in block ({count})",popoverFilesHeader:"Touched files ({count})",popoverLoading:"Loading details\u2026",popoverLoadError:"Failed to load details",popoverNoMessages:"No user prompt text in this time block",popoverOpenChat:"Open in Chat",popoverArchive:"Archive",popoverUnarchive:"Unarchive",popoverDraggingHint:"Drag header to move",fileOpenSidebarTitle:"Preview in session right sidebar (falls back to OS open)",fileOpenOsTitle:"Open with default system app",fileCopyPathTitle:"Copy file path",fileCopiedToast:"Copied path",fileMenuPreview:"Preview in right sidebar",fileMenuOpenOs:"Open in OS",fileMenuCopyPath:"Copy full path",settingsSubtitle:"Excluded workspaces and title-keyword matches never appear in the calendar, filters, or net duration. Detached non-workspace sessions are automatically excluded.",settingsKnownTitle:"Known Workspaces (check to permanently hide)",settingsNoKnownWorkspaces:"No registered workspaces detected yet",settingsHiddenByPrefixTag:"Hidden by path prefix",settingsPrefixTitle:"Hide by Directory Path Prefix",settingsPrefixDesc:"Matches the directory and all subdirectories (case- and slash-insensitive).",settingsPrefixPlaceholder:"e.g. D:\\scratch or /tmp/demos",settingsAddPrefix:"Add Rule",settingsRemovePrefix:"Remove",settingsNoPrefixes:"No custom path prefix rules",settingsKeywordTitle:"Filter by Session Title Keyword",settingsKeywordDesc:"Permanently hides sessions whose title or opening prompt contains any keyword (case-insensitive).",settingsKeywordPlaceholder:"e.g. summarizer, smoke test, scratch",settingsAddKeyword:"Add Keyword",settingsNoKeywords:"No title keyword rules",settingsInternalTitle:"Internal Workspace Filtering",settingsInternalToggle:"Hide plugin internal workspaces by default (internal-workspace/*)",settingsCacheTitle:"Local SQLite Derived Index Cache",settingsCacheMeta:"{sessions} sessions \xB7 {turns} turns \xB7 {size}",settingsRebuildCache:"Rebuild Index Cache",settingsRebuildingCache:"Rebuilding\u2026",settingsRebuildDone:"Index cache cleared. It will rebuild automatically on next schedule load.",settingsSaved:"Settings saved",settingsClose:"Close",modalCloseAria:"Close settings modal",unitHour:"h",unitMin:"m",weekdayShort:["S","M","T","W","T","F","S"],weekdayFull:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}};function He(e){let t=ut[e]||ut.zh;return function(o,a){let l=String(t[o]??ut.zh[o]??o);return a?l.replace(/\{(\w+)\}/g,(r,i)=>a[i]!=null?String(a[i]):`{${i}}`):l}}function so(e){let t=Math.max(0,Number(e)||0);return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}var Ar="/api/session-cal/rpc";function oo(e=Ar){return async function(n,o={}){let a=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,payload:o})}),l=null;try{l=await a.json()}catch{l=null}if(!a.ok){let r=l&&typeof l=="object"&&typeof l.error=="string"?String(l.error):`HTTP ${a.status}`;throw new Error(r)}return l}}function jt(e,t){if(!e||typeof e.get!="function")return null;try{return e.get(t)||null}catch{return null}}function yn(e,t){let n=String(e||"").trim();if(!n)return"";if(/^[a-zA-Z]:[\\/]/.test(n)||n.startsWith("\\\\")||n.startsWith("/"))return n;let o=String(t||"").trim().replace(/[\\/]+$/,"");if(!o)return n;let a=o.includes("\\")?"\\":"/",l=n.replace(/^\.[\\/]/,"").replace(/[\\/]+/g,a);return`${o}${a}${l}`}function Br(e,t,n){let o=String(e||"").trim(),a=String(t||"").trim().replace(/\\/g,"/").replace(/^\.\//,""),l=String(n||"").trim().replace(/\\/g,"/").replace(/\/+$/,"");if(l){let i=a.toLowerCase(),h=l.toLowerCase();i===h?a="":i.startsWith(`${h}/`)&&(a=a.slice(l.length+1))}let r=a.split("/").filter(i=>i.length>0).map(i=>encodeURIComponent(i)).join("/");return`dsh-resource://file/session/${encodeURIComponent(o)}/${r}`}function xn(e,t){let n=String(t||"").trim();if(!n)return!1;let o=jt(e,"uiWorkspace");if(!o||typeof o.openSession!="function")return!1;try{return o.openSession(n),!0}catch{return!1}}function ro(e){let t=jt(e,"layout");return!!(t&&typeof t.selectPanel=="function")}function ms(e){let t=jt(e,"layout");if(!t||typeof t.selectPanel!="function")return!1;try{return t.selectPanel(null),(t.panelInfo&&typeof t.panelInfo.getSnapshot=="function"?t.panelInfo.getSnapshot()?.activePanelId:void 0)==="session-cal"&&t.selectPanel("conversation"),!0}catch{try{return t.selectPanel("conversation"),!0}catch{return!1}}}function fs(e){if(typeof e=="string")return e.trim();if(e&&typeof e=="object"){let t=e;return String(t.sessionId||t.id||"").trim()}return""}function Dr(e,t,n=4e3){return!e||typeof e.getSnapshot!="function"?new Promise(o=>setTimeout(()=>o(!0),120)):fs(e.getSnapshot())===t?Promise.resolve(!0):typeof e.subscribe!="function"?new Promise(o=>setTimeout(()=>o(!0),180)):new Promise(o=>{let a=!1,l,r=h=>{if(!a){if(a=!0,clearTimeout(i),typeof l=="function")try{l()}catch{}o(h)}},i=setTimeout(()=>{r(fs(e.getSnapshot?.())===t)},n);try{l=e.subscribe(()=>{fs(e.getSnapshot?.())===t&&r(!0)})}catch{r(!1)}})}async function ao(e,t){let n=String(t.sessionId||"").trim(),o=yn(t.filePath,t.workspacePath),a=jt(e,"sidebarRight");if(n&&a&&typeof a.openResource=="function"&&xn(e,n)&&await Dr(a.mounted,n,t.waitTimeoutMs??4e3))try{let i=Br(n,t.filePath,t.workspacePath);return await Promise.resolve(a.openResource(i)),{ok:!0,via:"sidebarRight"}}catch{}if(o&&typeof t.fallbackOpenPath=="function")try{return await t.fallbackOpenPath(o),{ok:!0,via:"hostOpenPath"}}catch{return{ok:!1,via:"none"}}return{ok:!1,via:"none"}}var d=Ot(Ht("react"),1);var Ea=Object.freeze({"runtime-context":!0,"repeat-tool-reminder":!0,"goal-continuation":!0,"background-command-completed":!0,"team-member-completed":!0,"session-compaction":!0,"system-reminder":!0}),Aa=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0}),Ba=Object.freeze({"agent-message":!0,cron:!0,schedule:!0,webhook:!0}),Da=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0,"agent-message":!0}),La=Object.freeze({cron:!0,schedule:!0,webhook:!0});var wn=Object.freeze(["teal","ochre","indigo","terracotta","moss","plum","umber","steel","coral","jade","cyan","violet","amber","rose","olive","slate"]);var za=Object.freeze([15,30,60]),mt=64,Kn=42;var Lr=6e4;function bs(e){let t=String(e||"").trim().toLowerCase(),n=2166136261;for(let a=0;a<t.length;a+=1)n^=t.charCodeAt(a),n=Math.imul(n,16777619);let o=(n>>>0)%wn.length;return wn[o]}function Wr(e){return typeof e=="number"&&Number.isFinite(e)?Math.max(-840,Math.min(840,Math.round(e))):new Date().getTimezoneOffset()}function kn(e,t){let n=Wr(t),o=new Date(e-n*Lr),a=o.getUTCFullYear(),l=String(o.getUTCMonth()+1).padStart(2,"0"),r=String(o.getUTCDate()).padStart(2,"0");return`${a}-${l}-${r}`}function Pt(e){let t=Array.isArray(e)?e:[];if(t.length===0)return{netMinutes:0,rawMinutes:0,overlapMinutes:0};let n=new Map,o=0;for(let l of t){if(!l||!l.date)continue;let r=Math.max(0,Math.min(1440,Number(l.startMin)||0)),i=Math.max(r+1,Math.min(1440,Number(l.endMin)||r+1));o+=i-r;let h=n.get(l.date);h||(h=[],n.set(l.date,h)),h.push([r,i])}let a=0;for(let l of n.values()){l.sort((h,g)=>h[0]-g[0]||h[1]-g[1]);let r=l[0][0],i=l[0][1];for(let h=1;h<l.length;h+=1){let[g,f]=l[h];g<=i?f>i&&(i=f):(a+=i-r,r=g,i=f)}a+=i-r}return{netMinutes:Math.round(a),rawMinutes:Math.round(o),overlapMinutes:Math.max(0,Math.round(o-a))}}function vs(e,t={}){let n=Array.isArray(e)?e.slice():[];if(n.length===0)return[];let o=t.pxPerHour||mt,l=(t.minBlockPx||Kn)/o*60,r=b=>Math.max(b.endMin,b.startMin+l);n.sort((b,c)=>b.startMin-c.startMin||r(c)-r(b)||b.id.localeCompare(c.id));let i=[],h=[n[0]],g=r(n[0]);for(let b=1;b<n.length;b+=1){let c=n[b];if(c.startMin<g){h.push(c);let T=r(c);T>g&&(g=T)}else i.push(h),h=[c],g=r(c)}i.push(h);let f=[];for(let b of i){let c=[],T=[];for(let O of b){let I=-1;for(let A=0;A<c.length;A+=1)if(c[A]<=O.startMin){I=A;break}I===-1?(I=c.length,c.push(r(O))):c[I]=r(O),T.push({block:O,col:I})}let L=Math.max(1,c.length);for(let O of T)f.push({...O.block,col:O.col,totalCols:L})}return f}function io(e,t){let n=new Map;for(let a of e){if(!a||!a.date||!a.workspaceId)continue;let l=n.get(a.date);l||(l=new Map,n.set(a.date,l)),l.set(a.workspaceId,(l.get(a.workspaceId)||0)+Math.max(1,a.durationMin||1))}let o={};for(let[a,l]of n.entries()){let r=Array.from(l.entries()).sort((i,h)=>h[1]-i[1]||i[0].localeCompare(h[0])).slice(0,3).map(([i])=>({workspaceId:i,swatch:t&&t.get(i)||bs(i)}));r.length>0&&(o[a]=r)}return o}var uo=Object.freeze(wn.map(e=>Object.freeze({key:e,cssVar:`--sc-ws-${e}`,bgVar:`--sc-ws-${e}-bg`}))),Hr=Object.freeze({dark:Object.freeze({teal:"#5da89a",ochre:"#d49c54",indigo:"#7c92e6",terracotta:"#d47b66",moss:"#84b36d",plum:"#b482cc",umber:"#b38e72",steel:"#7ba3c4",coral:"#db7485",jade:"#54b080",cyan:"#54aac2",violet:"#9982e0",amber:"#cbb34c",rose:"#cf7ba8",olive:"#9fb255",slate:"#909ba8"}),light:Object.freeze({teal:"#2d7d70",ochre:"#a86c1c",indigo:"#465cc2",terracotta:"#b54d38",moss:"#4d8038",plum:"#824d9e",umber:"#855e42",steel:"#3f6f96",coral:"#b84458",jade:"#247d50",cyan:"#1e7a94",violet:"#664cb8",amber:"#8f7614",rose:"#9c4876",olive:"#687a20",slate:"#5a6573"})});function xs(e){return typeof e=="string"&&wn.includes(e)}function rn(e){if(typeof e!="string")return null;let t=e.trim().toLowerCase(),n=t.startsWith("#")?t.slice(1):t;return/^[0-9a-f]{6}$/.test(n)?`#${n}`:/^[0-9a-f]{3}$/.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`:null}function ws(e){if(typeof e!="string")return null;let t=e.trim().toLowerCase();return xs(t)?t:rn(t)}function po(e){let t=Number.parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function lo(e,t,n){let o=l=>Math.max(0,Math.min(255,Math.round(l))),a=l=>o(l).toString(16).padStart(2,"0");return`#${a(e)}${a(t)}${a(n)}`}function ys(e,t,n){let o=a=>{let l=a/255;return l<=.03928?l/12.92:((l+.055)/1.055)**2.4};return .2126*o(e)+.7152*o(t)+.0722*o(n)}function co(e,t,n){let o=e/255,a=t/255,l=n/255,r=Math.max(o,a,l),i=Math.min(o,a,l),h=(r+i)/2;if(r===i)return[0,0,h];let g=r-i,f=h>.5?g/(2-r-i):g/(r+i),b=0;return r===o?b=(a-l)/g+(a<l?6:0):r===a?b=(l-o)/g+2:b=(o-a)/g+4,[b/6,f,h]}function qn(e,t,n){if(t===0){let r=n*255;return[r,r,r]}let o=(r,i,h)=>{let g=h;return g<0&&(g+=1),g>1&&(g-=1),g<1/6?r+(i-r)*6*g:g<1/2?i:g<2/3?r+(i-r)*(2/3-g)*6:r},a=n<.5?n*(1+t):n+t-n*t,l=2*n-a;return[o(l,a,e+1/3)*255,o(l,a,e)*255,o(l,a,e-1/3)*255]}function Or(e,t){let[n,o,a]=po(e),l=ys(n,o,a);if(t==="dark"&&l<.14){let[r,i,h]=co(n,o,a),g=h,f=.92,b=qn(r,i,f);for(let c=0;c<10;c+=1){let T=(g+f)/2,L=qn(r,i,T);ys(L[0],L[1],L[2])>=.22?(b=L,f=T):g=T}return lo(b[0],b[1],b[2])}if(t==="light"&&l>.62){let[r,i,h]=co(n,o,a),g=.12,f=h,b=qn(r,i,g);for(let c=0;c<10;c+=1){let T=(g+f)/2,L=qn(r,i,T);ys(L[0],L[1],L[2])<=.26?(b=L,g=T):f=T}return lo(b[0],b[1],b[2])}return e}function go(e,t="zh"){return Rn[t]&&Rn[t][e]||Rn.zh[e]||e}function ks(e){return e&&e.defaultSwatch&&xs(e.defaultSwatch)?e.defaultSwatch:bs(String(e&&(e.path||e.id)||""))}function nt(e,t,n="dark"){let o=String(e&&e.id||""),a=o&&t&&Object.prototype.hasOwnProperty.call(t,o)?ws(t[o]):null,l=a||ks(e),r=a!==null;if(xs(l)){let b=`var(--sc-ws-${l})`;return{value:l,isCustom:!1,isOverridden:r,barCss:b,bgCss:`var(--sc-ws-${l}-bg)`,textCss:b,hexPreview:Hr[n][l]}}let[i,h,g]=po(l);return{value:l,isCustom:!0,isOverridden:r,barCss:l,bgCss:`rgba(${i}, ${h}, ${g}, ${n==="light"?.12:.2})`,textCss:Or(l,n),hexPreview:l}}function Se(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!t){let n=new Date;return new Date(n.getFullYear(),n.getMonth(),n.getDate())}return new Date(Number(t[1]),Number(t[2])-1,Number(t[3]))}function Sn(e){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${o}`}function Ut(e,t){let n=Se(e);return n.setDate(n.getDate()+Math.trunc(Number(t)||0)),Sn(n)}function Mn(e,t){let n=Se(e),o=Se(t),a=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),l=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate());return Math.round((a-l)/864e5)}function on(e){let t=Se(e),n=t.getDay(),o=n===0?-6:1-n;return t.setDate(t.getDate()+o),Sn(t)}function Vt(e,t){let n=Mn(e,t),o=Math.ceil(n/3);return Ut(t,o*3)}function an(e,t,n,o){let a=e||n||kn(Date.now());if(t==="day")return[a];if(t==="week"){let i=on(a),h=Array.from({length:7},(L,O)=>Ut(i,O)),g=o?.hiddenWeekdays,f=g instanceof Set?g:Array.isArray(g)?new Set(g):null;if(!f||f.size===0)return h;let b=o?.tempRevealedDates,c=b instanceof Set?b:Array.isArray(b)?new Set(b):null,T=h.filter(L=>{if(c&&c.has(L))return!0;let O=Se(L).getDay();return!f.has(O)});return T.length>0?T:h}let r=Vt(a,n||a);return[Ut(r,-2),Ut(r,-1),r]}function jn(e,t){if(!Array.isArray(t)||t.length===0||t.includes(e))return e;let n=t[0],o=Math.abs(Mn(n,e));for(let a=1;a<t.length;a+=1){let l=t[a],r=Math.abs(Mn(l,e));r<o&&(o=r,n=l)}return n}function $r(e,t,n){let o=[];for(let l of e){if(!l||l.endMin<=t||l.startMin>=n)continue;let r=Math.max(t,l.startMin),i=Math.min(n,l.endMin);i>r&&o.push([r,i])}if(o.length===0)return[];o.sort((l,r)=>l[0]-r[0]||l[1]-r[1]);let a=[{startMin:o[0][0],endMin:o[0][1]}];for(let l=1;l<o.length;l+=1){let r=a[a.length-1];o[l][0]<=r.endMin?r.endMin=Math.max(r.endMin,o[l][1]):a.push({startMin:o[l][0],endMin:o[l][1]})}return a}function ho(e,t,n,o=5.5){let a=Math.max(1,n-t),l=$r(e,t,n),r=[];for(let i=0;i<l.length;i+=1){let h=l[i],g=(h.endMin-t)/a*100;(i+1<l.length?(l[i+1].startMin-t)/a*100:100)-g<o||r.push({startMin:h.startMin,endMin:h.endMin,durationMin:h.endMin-h.startMin,endPct:g})}return r}function zt(e,t){return`${e}#${t}`}function Un(e){let{current:t,anchorDate:n,targetIso:o,span:a,hiddenWeekdays:l,allowReveal:r}=e,i=on(n)===on(o);return r&&a==="week"&&l.has(Se(o).getDay())?i?t.includes(o)?t.slice():[...t,o]:[o]:i?t.slice():[]}function Ss(e){return{index:1,turn:e.firstTurn||1,endTurn:e.firstTurn||1,turnSpan:Math.max(1,e.turnCount||1),seq:e.firstSeq||e.startSeq,startSeq:e.startSeq,endSeq:e.endSeq,startTs:e.startTs,endTs:e.endTs,startMin:e.startMin,endMin:e.endMin,triggerKind:"human",isScheduled:!1,isFallback:!0,userPreview:e.title||e.sessionTitle||"",replyPreview:e.snippet||"",foldedCount:e.foldedWakeupCount||0,foldedKinds:[],files:e.files||[],fileCount:e.fileCount||0,isInFlight:e.isLive}}function fo(e,t,n,o){let a=Math.max(0,Number(n)||0),l=[];for(let r of e){if(!r||o&&(r.endMin<=o.startMin||r.startMin>=o.endMin))continue;let i=o?Math.max(o.startMin,r.startMin):r.startMin,h=o?Math.min(o.endMin,r.endMin):r.endMin;if(i-a>t||h+a<t)continue;let g=Array.isArray(r.messages)&&r.messages.length>0?r.messages:[Ss(r)],f=[];for(let b=0;b<g.length;b+=1){let c=g[b],T=c.startMin,L=Math.max(c.endMin||c.startMin+5,c.startMin+2);T-a<=t&&L+a>=t&&f.push({block:r,msg:c,msgIdx:c.index||b+1,viaGap:!1})}if(f.length>0)l.push(...f);else{let b=0;for(let T=0;T<g.length&&g[T].startMin<=t;T+=1)b=T;let c=g[b];l.push({block:r,msg:c,msgIdx:c.index||b+1,viaGap:!0})}}return l.sort((r,i)=>r.msg.startMin-i.msg.startMin||r.block.startMin-i.block.startMin||r.msgIdx-i.msgIdx),l}function Ms(e,t){let o=new Date(e,t,1).getDay(),a=o===0?6:o-1,l=new Date(e,t,1-a),r=[];for(let i=0;i<42;i+=1){let h=new Date(l.getFullYear(),l.getMonth(),l.getDate()+i),g=h.getDay();r.push({iso:Sn(h),day:h.getDate(),inMonth:h.getMonth()===t&&h.getFullYear()===e,isWeekend:g===0||g===6})}return r}function Ts(e,t,n=[]){let o=new Date(e,t,1),a=new Date(e,t+1,0),l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-21),r=new Date(a.getFullYear(),a.getMonth(),a.getDate()+35),i=Sn(l),h=Sn(r);for(let b of n)b&&(b<i&&(i=b),b>h&&(h=b));let g=Math.min(180,Math.max(1,Mn(h,i)+1)),f=[];for(let b=0;b<g;b+=1)f.push(Ut(i,b));return f}function mo(e,t,n){let o=Ts(t,n,e),a=Ms(t,n),l=o[0]||e[0]||kn(Date.now()),r=o[o.length-1]||e[e.length-1]||l,i=a[0].iso,h=a[a.length-1].iso,g=b=>Se(b).getTime(),f=b=>{let c=Se(b);return new Date(c.getFullYear(),c.getMonth(),c.getDate()+1).getTime()-1};return{rangeStartMs:g(l),rangeEndMs:f(r),monthStartMs:g(i),monthEndMs:f(h),tzOffsetMin:new Date().getTimezoneOffset()}}function xt(e,t){let n=String(t||"").trim().toLowerCase();return n?`${e.userPreview||""}
${e.replyPreview||""}`.toLowerCase().includes(n):!0}function zr(e,t){let n=String(t||"").trim().toLowerCase();if(!n||`${e.title||""}
${e.sessionTitle||""}
${e.workspaceName||""}
${e.snippet||""}`.toLowerCase().includes(n))return!0;if(Array.isArray(e.messages)){for(let a of e.messages)if(xt(a,n))return!0}return!1}function ln(e,t={}){let n=Array.isArray(e)?e:[],o=Array.isArray(t.visibleDates)?new Set(t.visibleDates):null,a=t.ignoreWorkspaceVisibility?null:t.visibleWorkspaces||null,l=t.includeArchived!==!1,r=t.hideShortBlocks===!0,i=String(t.query||"").trim();return n.filter(h=>!(!h||o&&!o.has(h.date)||!l&&h.archived||r&&!h.isLive&&(h.turnCount||0)<=1&&(h.durationMin||0)<=2||a&&h.workspaceId&&a[h.workspaceId]===!1||i&&!zr(h,i)))}function bo(e,t={}){let n=ln(e,{...t,ignoreWorkspaceVisibility:!0}),o=new Set;for(let a of n)a.workspaceId&&o.add(a.workspaceId);return o}function vo(e,t={},n){let o=ln(e,{...t,visibleDates:void 0}),a=null;if(n&&n.size>0){a=new Map;for(let[l,r]of n.entries())r&&r.defaultSwatch&&a.set(l,r.defaultSwatch)}return io(o,a)}function yo(e,t="updatedAt",n="desc"){let o=Array.isArray(e)?e.slice():[],a=n==="asc"?1:-1;return o.sort((l,r)=>{if(t==="name"){let i=String(l.name||"").localeCompare(String(r.name||""),void 0,{sensitivity:"base"});if(i!==0)return i*a}else if(t==="createdAt"){let i=(Number(l.createdAt)||0)-(Number(r.createdAt)||0);if(i!==0)return i*a}else{let i=(Number(l.updatedAt)||0)-(Number(r.updatedAt)||0);if(i!==0)return i*a}return String(l.id||"").localeCompare(String(r.id||""))}),o}var Fr=392,_r=300,Rr=420,yt=10,$t=12;function xo(e,t,n){let o=Number(t.left)||0,a=Number(t.top)||0,l=Math.max(320,Number(t.width)||(Number(t.right)||1e3)-o),r=Math.max(260,Number(t.height)||(Number(t.bottom)||680)-a),i=(Number(e.left)||o)-o,h=e.right!=null?Number(e.right)-o:i+(Number(e.width)||160),g=(Number(e.top)||a)-a,f=e.bottom!=null?Number(e.bottom)-a:g+(Number(e.height)||44),b=(g+f)/2,c=Math.min(Fr,l-$t*2),T=Math.max(220,Math.min(540,r-$t*2)),L=Math.min(Rr,T),O=l-h-$t,I=i-$t,A="right",_=c,B=h+yt;if(O>=c+yt)A="right",_=c,B=h+yt;else if(I>=c+yt)A="left",_=c,B=i-_-yt;else if(Math.max(O,I)>=_r+yt)O>=I?(A="right",_=Math.min(c,Math.floor(O-yt)),B=h+yt):(A="left",_=Math.min(c,Math.floor(I-yt)),B=i-_-yt);else{A="center",_=c;let R=typeof n=="number"&&Number.isFinite(n)?n-o:l/2;B=Math.max($t,Math.min(l-_-$t,R-_/2))}let N=b-L*.36;N=Math.max($t,Math.min(r-L-$t,N));let P=Math.max(22,Math.min(L-22,b-N));return{left:Math.round(B),top:Math.round(N),width:Math.round(_),placement:A,caretTop:Math.round(P),maxHeight:Math.round(T)}}function Cs(e,t,n){let o=Number(n.left)||0,a=Number(n.top)||0,l=Math.max(300,Number(n.width)||1e3),r=Math.max(240,Number(n.height)||680),i=290,h=98,g=e-o,f=t-a,b=g+14;b+i>l-10&&(b=Math.max(10,g-i-14));let c=f+14;return c+h>r-10&&(c=Math.max(10,f-h-12)),{left:Math.round(b),top:Math.round(c)}}function he(e){let t=Math.max(0,Math.min(1440,Math.round(Number(e)||0))),n=Math.floor(t/60),o=t%60;return`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function Ue(e,t="zh"){let n=Math.max(0,Math.round(Number(e)||0));if(n===0)return"0m";let o=Math.floor(n/60),a=n%60;return o===0?`${a}m`:a===0?`${o}h`:`${o}h ${a}m`}function It(e,t="zh"){let n=Se(e);return(ut[t]||ut.zh).weekdayFull[n.getDay()]||""}function wo(e,t="zh"){if(!Array.isArray(e)||e.length===0)return"";let n=Se(e[0]),o=Se(e[e.length-1]),a=n.getFullYear(),l=n.getMonth()+1,r=n.getDate(),i=o.getFullYear(),h=o.getMonth()+1,g=o.getDate();if(t==="en"){let f=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return e.length===1?`${f[l-1]} ${r}, ${a}`:a===i&&l===h?`${f[l-1]} ${r}\u2013${g}, ${a}`:a===i?`${f[l-1]} ${r} \u2013 ${f[h-1]} ${g}, ${a}`:`${f[l-1]} ${r}, ${a} \u2013 ${f[h-1]} ${g}, ${i}`}return e.length===1?`${a}\u5E74${l}\u6708${r}\u65E5`:a===i&&l===h?`${a}\u5E74${l}\u6708${r}\u65E5\u2013${g}\u65E5`:a===i?`${a}\u5E74${l}\u6708${r}\u65E5\u2013${h}\u6708${g}\u65E5`:`${a}\u5E74${l}\u6708${r}\u65E5\u2013${i}\u5E74${h}\u6708${g}\u65E5`}function ko(e,t,n="zh"){return n==="en"?{month:["January","February","March","April","May","June","July","August","September","October","November","December"][t]||"",year:String(e)}:{month:`${t+1}\u6708`,year:`${e}\u5E74`}}function Vn(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));return t?`${Number(t[2])}/${Number(t[3])}`:String(e||"")}function So(e,t,n="zh"){let o=Mn(e,t);return n==="en"?o===0?"Today":o===-1?"Yesterday":o===1?"Tomorrow":It(e,"en"):o===0?"\u4ECA\u5929":o===-1?"\u6628\u5929":o===1?"\u660E\u5929":It(e,"zh")}var M=Ot(Ht("react"),1);function ne(e,t=14){let n={width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{display:"block",flex:"0 0 auto"}};switch(e){case"calendar":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"2.5"}),M.default.createElement("path",{d:"M3 9.5H21M8 2.8V6M16 2.8V6"}),M.default.createElement("path",{d:"M7.5 13.5H11.5M7.5 17H14.5"}));case"sidebar":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),M.default.createElement("path",{d:"M9 4V20"}));case"prev":return M.default.createElement("svg",{...n},M.default.createElement("polyline",{points:"15 18 9 12 15 6"}));case"next":return M.default.createElement("svg",{...n},M.default.createElement("polyline",{points:"9 18 15 12 9 6"}));case"search":return M.default.createElement("svg",{...n},M.default.createElement("circle",{cx:"11",cy:"11",r:"7"}),M.default.createElement("line",{x1:"20.5",y1:"20.5",x2:"16.2",y2:"16.2"}));case"sliders":return M.default.createElement("svg",{...n},M.default.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),M.default.createElement("line",{x1:"4",y1:"12",x2:"20",y2:"12"}),M.default.createElement("line",{x1:"4",y1:"18",x2:"20",y2:"18"}),M.default.createElement("circle",{cx:"9",cy:"6",r:"2",fill:"currentColor",stroke:"none"}),M.default.createElement("circle",{cx:"15",cy:"12",r:"2",fill:"currentColor",stroke:"none"}),M.default.createElement("circle",{cx:"10",cy:"18",r:"2",fill:"currentColor",stroke:"none"}));case"list":return M.default.createElement("svg",{...n},M.default.createElement("line",{x1:"8",y1:"6",x2:"20",y2:"6"}),M.default.createElement("line",{x1:"8",y1:"12",x2:"20",y2:"12"}),M.default.createElement("line",{x1:"8",y1:"18",x2:"20",y2:"18"}),M.default.createElement("circle",{cx:"4.5",cy:"6",r:"1.2",fill:"currentColor",stroke:"none"}),M.default.createElement("circle",{cx:"4.5",cy:"12",r:"1.2",fill:"currentColor",stroke:"none"}),M.default.createElement("circle",{cx:"4.5",cy:"18",r:"1.2",fill:"currentColor",stroke:"none"}));case"filter":return M.default.createElement("svg",{...n},M.default.createElement("polygon",{points:"3 5 21 5 14 13.5 14 19 10 21 10 13.5 3 5"}));case"check":return M.default.createElement("svg",{...n,strokeWidth:2.6},M.default.createElement("polyline",{points:"20 6 9 17 4 12"}));case"sort":return M.default.createElement("svg",{...n},M.default.createElement("path",{d:"M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"}));case"external":return M.default.createElement("svg",{...n},M.default.createElement("path",{d:"M14 4h6v6M10 14L20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"}));case"archive":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),M.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),M.default.createElement("path",{d:"M10 13h4"}));case"unarchive":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),M.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),M.default.createElement("path",{d:"M12 16.5v-5M9.5 14L12 11.5 14.5 14"}));case"file":return M.default.createElement("svg",{...n},M.default.createElement("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),M.default.createElement("polyline",{points:"14 3 14 8 19 8"}));case"copy":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),M.default.createElement("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}));case"settings":return M.default.createElement("svg",{...n},M.default.createElement("circle",{cx:"12",cy:"12",r:"3"}),M.default.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"}));case"refresh":return M.default.createElement("svg",{...n},M.default.createElement("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),M.default.createElement("polyline",{points:"21 3 21 9 15 9"}));case"clock":return M.default.createElement("svg",{...n},M.default.createElement("circle",{cx:"12",cy:"12",r:"9"}),M.default.createElement("polyline",{points:"12 7 12 12 15.5 14"}));case"blocks":return M.default.createElement("svg",{...n,strokeWidth:1.7},M.default.createElement("rect",{x:"4",y:"4.5",width:"16",height:"6",rx:"1.5"}),M.default.createElement("rect",{x:"4",y:"13.5",width:"16",height:"6",rx:"1.5"}));case"messages":return M.default.createElement("svg",{...n,strokeWidth:1.8},M.default.createElement("path",{d:"M4 6h16M4 12h16M4 18h11"}),M.default.createElement("circle",{cx:"19",cy:"18",r:"1.5",fill:"currentColor",stroke:"none"}));case"close":return M.default.createElement("svg",{...n},M.default.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),M.default.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"}));case"plus":return M.default.createElement("svg",{...n},M.default.createElement("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),M.default.createElement("line",{x1:"5",y1:"12",x2:"19",y2:"12"}));case"trash":return M.default.createElement("svg",{...n},M.default.createElement("polyline",{points:"3 6 5 6 21 6"}),M.default.createElement("path",{d:"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20L5 6"}));case"transpose":return M.default.createElement("svg",{...n},M.default.createElement("rect",{x:"3.5",y:"4",width:"17",height:"16",rx:"2.2"}),M.default.createElement("path",{d:"M9.5 4v16"}),M.default.createElement("path",{d:"M12.5 9h5M12.5 13h3.5M12.5 17h4.2"}));default:return null}}function Gn(e,t,n,o=""){let a=M.default.useRef(""),l=M.default.useRef(""),r=M.default.useRef(!1);(typeof window<"u"?M.default.useLayoutEffect:M.default.useEffect)(()=>{let h=e.current,g=t.current;if(!h||!g)return;let f=h.querySelector("button.on");if(!f){g.style.opacity="0";return}let b=f.offsetLeft,c=f.offsetWidth;if(c<=0)return;let T=r.current&&a.current!==n&&l.current===o;if(a.current=n,l.current=o,r.current=!0,T)g.style.transform=`translate3d(${b}px, 0, 0)`,g.style.width=`${c}px`,g.style.opacity="1";else{let L=g.style.transition;g.style.transition="none",g.style.transform=`translate3d(${b}px, 0, 0)`,g.style.width=`${c}px`,g.style.opacity="1",g.offsetWidth,g.style.transition=L}},[n,o])}function Yn(e,t){if(!t||!t.dir||!t.seq)return"";let n=t.seq%2===0?"a":"b";return`${e}-${t.dir}-${n}`}function Mo(e){let t=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(String(e||""));if(t)return .2126*Number(t[1])+.7152*Number(t[2])+.0722*Number(t[3]);let n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e||"").trim());if(n){let o=n[1];o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let a=parseInt(o.slice(0,2),16),l=parseInt(o.slice(2,4),16),r=parseInt(o.slice(4,6),16);return .2126*a+.7152*l+.0722*r}return null}function To(e){if(typeof document>"u"||typeof window>"u")return"dark";let t=document.documentElement,n=document.body,o=(t.getAttribute("data-theme")||t.getAttribute("data-color-mode")||n?.getAttribute("data-theme")||"").toLowerCase();if(o.includes("light"))return"light";if(o.includes("dark"))return"dark";try{let a=e||n||t,r=window.getComputedStyle(a).getPropertyValue("--dsw-alias-bg-base").trim(),i=Mo(r);if(i!==null)return i>=145?"light":"dark";let h=n?window.getComputedStyle(n).backgroundColor:"",g=Mo(h);if(g!==null&&h!=="rgba(0, 0, 0, 0)")return g>=145?"light":"dark"}catch{}return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function Xn(e){let[t,n]=M.default.useState(()=>To(e?.current));return M.default.useEffect(()=>{if(typeof window>"u"||typeof document>"u")return;let o=()=>{let r=To(e?.current);n(i=>i===r?i:r)};o();let a=typeof MutationObserver=="function"?new MutationObserver(o):null;a&&(a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme","data-color-mode"]}),document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]}));let l=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: light)"):null;return l&&typeof l.addEventListener=="function"&&l.addEventListener("change",o),()=>{a&&a.disconnect(),l&&typeof l.removeEventListener=="function"&&l.removeEventListener("change",o)}},[]),t}var le=Ot(Ht("react"),1);function Co(e){let{block:t,locale:n,displayStart:o,displayEnd:a,topPx:l,heightPx:r,leftPct:i,colW:h,barCss:g,bgCss:f,textCss:b,isSelected:c,isSibling:T,selectedMsgIndex:L,showMessageBadge:O,hideMsgTime:I=!1,isScrollOpen:A,trimmedQuery:_}=e,B=He(n),N=t.messages||[],P=N.length>=2,R=["sc-ev"];c&&R.push("is-selected"),T&&R.push("is-sibling"),t.isLive&&R.push("is-live");let j={top:`${l}px`,height:`${r}px`,left:`calc(${i}% + 0.5px)`,width:`calc(${h}% - 1px)`,"--sc-ev-bar":g,"--sc-ev-bg":f},ee={...t,startMin:o,endMin:a},te=b||g;if(!P)return le.default.createElement("div",{className:R.join(" "),style:j,onClick:F=>{F.stopPropagation(),e.onOpenBlockDetail(ee,F,null,1)},onMouseEnter:()=>{t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseLeave:()=>{t.partTotal>1&&e.onLeaveGroup(t.groupKey)}},le.default.createElement("div",{className:"sc-ev-top"},le.default.createElement("div",{className:"sc-ev-meta"},t.isLive?le.default.createElement("span",{className:"sc-live-dot"}):null,le.default.createElement("span",{className:"sc-ev-time"},he(o),le.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",he(a))),le.default.createElement("span",{className:"sc-ev-ws",style:{color:te}},t.workspaceName)),t.partTotal>1?le.default.createElement("div",{className:"sc-ev-badges"},le.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal)):null),le.default.createElement("div",{className:"sc-ev-title"},t.title),r>=64&&t.snippet?le.default.createElement("div",{className:"sc-ev-snippet"},t.snippet):null);let G=Math.max(0,r-22),y=Math.max(1,Math.floor(G/19)),k=y===1,U=(F,Z=0)=>{let J=c&&L===F.index,Pe=!!(_&&xt(F,_)),K=["sc-msg-row"];J&&K.push("is-active"),Pe&&K.push("is-match");let W=F.isScheduled?F.triggerKind==="webhook"?B("scheduledWebhookTag"):B("scheduledCronTag"):"";return le.default.createElement("div",{key:`${t.id}-m-${F.index}`,className:K.join(" "),onMouseEnter:v=>{e.onEnterMsgTooltip(t,F,v),t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseMove:e.onMoveMsgTooltip,onMouseLeave:()=>{e.onClearMsgTooltip(),t.partTotal>1&&e.onLeaveGroup(t.groupKey)},onClick:v=>{v.stopPropagation(),e.onClearMsgTooltip();let V=v.currentTarget.closest(".sc-ev"),ce=V?V.getBoundingClientRect():v.currentTarget.getBoundingClientRect(),Ie=v.currentTarget.getBoundingClientRect();e.onOpenBlockDetail(ee,v,{left:ce.left,right:ce.right,top:Ie.top,bottom:Ie.bottom},F.index)}},I?null:le.default.createElement("span",{className:"sc-msg-time"},he(F.startMin)),W?le.default.createElement("span",{className:"sc-msg-sched-tag"},W):null,le.default.createElement("span",{className:"sc-msg-text"},F.userPreview||t.title),Z>0?le.default.createElement("button",{type:"button",className:"sc-msg-inline-more",title:B("moreMessagesShortTitle",{count:Z}),onMouseEnter:v=>{v.stopPropagation(),e.onClearMsgTooltip()},onClick:v=>{v.stopPropagation(),e.onUnlockCardScroll(t.id)}},"+",Z):null)},Y=[];if(A)Y=N.map(F=>U(F,0));else if(k)Y=[U(N[0],N.length-1)];else{let F=N.length>y,Z=F?Math.max(1,y-1):N.length;if(Y=N.slice(0,Z).map(J=>U(J,0)),F){let J=N.length-Z;Y.push(le.default.createElement("button",{key:`${t.id}-more`,type:"button",className:"sc-msg-more",title:B("unlockCardScrollTitle",{count:N.length}),onClick:Pe=>{Pe.stopPropagation(),e.onUnlockCardScroll(t.id)}},B("moreMessagesTall",{count:J})))}}return le.default.createElement("div",{className:R.join(" "),style:j,onClick:F=>{F.stopPropagation(),e.onOpenBlockDetail(ee,F,null,1)}},le.default.createElement("div",{className:"sc-ev-top"},le.default.createElement("div",{className:"sc-ev-meta"},t.isLive?le.default.createElement("span",{className:"sc-live-dot"}):null,le.default.createElement("span",{className:"sc-ev-time"},he(o),le.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",he(a))),le.default.createElement("span",{className:"sc-ev-ws",style:{color:te}},t.workspaceName)),t.partTotal>1||O||A?le.default.createElement("div",{className:"sc-ev-badges"},t.partTotal>1?le.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal):null,O||A?le.default.createElement("button",{type:"button",className:`sc-ev-pill sc-ev-count-pill${A?" is-scroll-on":""}`,title:A?B("lockCardScrollTitle"):B("unlockCardScrollTitle",{count:N.length}),onClick:F=>{F.stopPropagation(),e.onToggleCardScroll(t.id)}},A?B("msgCountScrollOn",{count:N.length}):B("msgCountUnit",{count:N.length})):null):null),le.default.createElement("div",{className:`sc-msg-list${A?" is-scroll":""}`,onScroll:e.onClearMsgTooltip},Y))}var H=Ot(Ht("react"),1);function Kr(e){let t=String(e||"").split(/[\\/]/);return t[t.length-1]||e}function qr(e){if(!e||e<=0)return"";let t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}function No(e){let{locale:t,block:n,pos:o,dragged:a,highlightMsgIndex:l,detail:r,detailLoading:i,detailError:h,workspace:g,wsColorMap:f,theme:b,popRef:c}=e,T=H.default.useMemo(()=>He(t),[t]),L=H.default.useRef(null),[O,I]=H.default.useState(""),[A,_]=H.default.useState(null);if(H.default.useEffect(()=>{if(!n||l<=0)return;let y=L.current;if(!y)return;let k=y.querySelector(`[data-sc-turn-idx="${l}"]`);k&&typeof k.scrollIntoView=="function"&&k.scrollIntoView({block:"nearest",behavior:"smooth"})},[n?.id,l,r?.turns?.length]),H.default.useEffect(()=>{_(null)},[n?.id]),H.default.useEffect(()=>{if(!A)return;let y=()=>_(null),k=U=>{U.key==="Escape"&&(U.preventDefault(),U.stopImmediatePropagation(),_(null))};return window.addEventListener("pointerdown",y),window.addEventListener("keydown",k,!0),()=>{window.removeEventListener("pointerdown",y),window.removeEventListener("keydown",k,!0)}},[A]),!n||!o)return null;let B=nt(g||{id:n.workspaceId,path:n.workspacePath},f,b),N=r?.session?r.session.archived:n.archived,P=n.startMin,R=n.endMin,j=r?.turns&&r.turns.length>0?r.turns:(n.messages||[]).map(y=>({index:y.index,turn:y.turn,endTurn:y.endTurn,turnSpan:y.turnSpan,seq:y.seq,startSeq:y.startSeq,endSeq:y.endSeq,ts:y.startTs,endTs:y.endTs,triggerKind:y.triggerKind,isScheduled:y.isScheduled,isFallback:y.isFallback,userText:y.userPreview,replyPreview:y.replyPreview,files:y.files,fileCount:y.fileCount,foldedCount:y.foldedCount,foldedKinds:y.foldedKinds,isInFlight:y.isInFlight})),ee=r?.files&&r.files.length>0?r.files:n.files||[],te=y=>{let k=yn(y,n.workspacePath);typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(k).catch(()=>{}),I(y),setTimeout(()=>{I(U=>U===y?"":U)},1500)},G=["sc-pop"];return!a&&o.placement==="right"&&G.push("is-right"),!a&&o.placement==="left"&&G.push("is-left"),H.default.createElement("div",{ref:c,className:G.join(" "),style:{left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,maxHeight:`${o.maxHeight}px`,"--sc-pop-bar":B.barCss,"--sc-pop-text":B.textCss},onClick:y=>y.stopPropagation()},!a&&(o.placement==="right"||o.placement==="left")?H.default.createElement("span",{className:"sc-pop-caret",style:{top:`${o.caretTop}px`},"aria-hidden":"true"}):null,H.default.createElement("div",{className:"sc-pop-head",title:T("popoverDraggingHint"),onPointerDown:e.onStartDrag},H.default.createElement("div",{className:"sc-pop-head-top"},H.default.createElement("div",{className:"sc-pop-ws-pill"},H.default.createElement("span",{className:"sc-pop-ws-dot"}),H.default.createElement("span",null,n.workspaceName)),H.default.createElement("div",{className:"sc-pop-badges"},n.isLive?H.default.createElement("span",{className:"sc-badge is-live"},T("liveBadge")):null,N?H.default.createElement("span",{className:"sc-badge"},T("archivedBadge")):null,n.isSidechat?H.default.createElement("span",{className:"sc-badge"},T("sidechatBadge")):null,n.isSubagent?H.default.createElement("span",{className:"sc-badge"},T("subagentBadge")):null,n.isInternal?H.default.createElement("span",{className:"sc-badge"},T("internalBadge")):null,n.sharedForkCount>0?H.default.createElement("span",{className:"sc-badge is-warn",title:T("forkSharedTitle",{count:n.sharedForkCount})},T("forkSharedBadge",{count:n.sharedForkCount})):null)),H.default.createElement("div",{className:"sc-pop-title"},n.sessionTitle||n.title),H.default.createElement("div",{className:"sc-pop-meta"},n.date," ",It(n.date,t)," \xB7 ",he(P),"\u2013",he(R)," (",Ue(n.durationMin,t),") \xB7"," ",T("turnCountUnit",{count:n.turnCount}))),H.default.createElement("div",{ref:L,className:"sc-pop-body"},H.default.createElement("div",null,H.default.createElement("div",{className:"sc-pop-sec-label"},T("popoverMessagesHeader",{count:j.length})),i&&j.length===0?H.default.createElement("div",{className:"sc-settings-desc"},T("popoverLoading")):h&&j.length===0?H.default.createElement("div",{className:"sc-err-bar"},h):j.length===0?H.default.createElement("div",{className:"sc-settings-desc"},T("popoverNoMessages")):H.default.createElement("div",{className:"sc-pop-turns"},j.map(y=>{let k=l>0&&y.index===l,U=y.isScheduled?y.triggerKind==="webhook"?T("scheduledWebhookTag"):T("scheduledCronTag"):"";return H.default.createElement("div",{key:`${y.index}-${y.seq}`,"data-sc-turn-idx":y.index,className:`sc-pop-turn${k?" is-highlighted":""}`},H.default.createElement("div",{className:"sc-pop-turn-head"},H.default.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},H.default.createElement("span",{className:"sc-pop-turn-idx"},"#",y.index),H.default.createElement("span",null,qr(y.ts)),U?H.default.createElement("span",{className:"sc-msg-sched-tag"},U):null),y.foldedCount>0?H.default.createElement("span",{className:"sc-badge",title:T("foldedWakeupTooltip",{count:y.foldedCount})},T("foldedWakeupBadge",{count:y.foldedCount})):null),H.default.createElement("div",{className:"sc-pop-turn-user"},y.userText||n.sessionTitle),y.replyPreview?H.default.createElement("div",{className:"sc-pop-turn-reply"},y.replyPreview):null)}))),ee.length>0?H.default.createElement("div",null,H.default.createElement("div",{className:"sc-pop-sec-label"},T("popoverFilesHeader",{count:ee.length})),H.default.createElement("div",{className:"sc-file-chips"},ee.map(y=>{let k=O===y;return H.default.createElement("div",{key:y,className:"sc-file-chip",onContextMenu:U=>{U.preventDefault(),U.stopPropagation();let Y=typeof window<"u"?window.innerWidth:1280,F=typeof window<"u"?window.innerHeight:800,Z=Math.max(8,Math.min(Y-204,U.clientX)),J=Math.max(8,Math.min(F-132,U.clientY));_({file:y,x:Z,y:J})}},H.default.createElement("button",{type:"button",className:"sc-file-chip-main",title:`${y}
${T("fileOpenSidebarTitle")}`,onClick:()=>e.onPreviewFile(n,y)},ne("file",12),H.default.createElement("span",null,Kr(y))),H.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:T("fileOpenOsTitle"),"aria-label":T("fileOpenOsTitle"),onClick:()=>e.onOpenFileOs(n,y)},ne("external",11)),H.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:T(k?"fileCopiedToast":"fileCopyPathTitle"),"aria-label":T("fileCopyPathTitle"),onClick:()=>te(y)},ne(k?"check":"copy",11)))}))):null),H.default.createElement("div",{className:"sc-pop-foot"},H.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:()=>e.onOpenChat(n)},ne("external",13),H.default.createElement("span",null,T("popoverOpenChat"))),H.default.createElement("button",{type:"button",className:"sc-btn",onClick:()=>N?e.onUnarchiveSession(n.sessionId):e.onArchiveSession(n.sessionId)},ne(N?"unarchive":"archive",13),H.default.createElement("span",null,T(N?"popoverUnarchive":"popoverArchive")))),A?H.default.createElement("div",{className:"sc-ctx-menu",style:{left:`${A.x}px`,top:`${A.y}px`},onPointerDown:y=>y.stopPropagation(),onClick:y=>y.stopPropagation()},H.default.createElement("button",{type:"button",onClick:()=>{let y=A.file;_(null),e.onPreviewFile(n,y)}},ne("file",13),H.default.createElement("span",null,T("fileMenuPreview"))),H.default.createElement("button",{type:"button",onClick:()=>{let y=A.file;_(null),e.onOpenFileOs(n,y)}},ne("external",13),H.default.createElement("span",null,T("fileMenuOpenOs"))),H.default.createElement("button",{type:"button",onClick:()=>{let y=A.file;_(null),te(y)}},ne("copy",13),H.default.createElement("span",null,T("fileMenuCopyPath")))):null)}var S=Ot(Ht("react"),1);function Po(e){let{locale:t,theme:n,collapsed:o,miniYear:a,miniMonth:l,miniAnim:r,onMiniAnimEnd:i,todayIso:h,focusedDate:g,visibleDates:f,monthPips:b,agendaDates:c,agendaBlocksByDate:T,selectedBlockId:L,selectedMsgIndex:O,query:I,workspaces:A,activeWorkspaceIds:_,wsDurationById:B,visibleWorkspaces:N,scheduleUi:P,sortOpen:R,swatchOpenFor:j,swatchAnchorTop:ee,agendaScrollRef:te,dockSegRef:G,dockThumbRef:y}=e,k=S.default.useMemo(()=>He(t),[t]),U=S.default.useMemo(()=>new Map(A.map(m=>[m.id,m])),[A]),Y=P.wsColorMap||{},F=P.sideTab||"agenda",Z=P.agendaGranularity||"block",J=S.default.useMemo(()=>Ms(a,l),[a,l]),Pe=ko(a,l,t),K=S.default.useMemo(()=>new Set(f),[f]),W=(ut[t]||ut.zh).weekdayShort,v=[1,2,3,4,5,6,0],V=S.default.useMemo(()=>new Set(P.span==="week"?P.hiddenWeekdays:[]),[P.span,P.hiddenWeekdays]),ce=Yn("sc-slide",r),Ie=I.trim(),Le=(m,$,ae=!1)=>{let be=U.get(m.workspaceId)||{id:m.workspaceId,path:m.workspacePath},we=nt(be,Y,n),rt=we.barCss,ve=!!$,fe=ve?`${m.id}#${$.index}`:m.id,ke=ve?m.id===L&&O===$.index:m.id===L,re=ve?!!$.isInFlight:!!m.isLive,Ve=ve?he($.startMin):`${he(m.startMin)}\u2013${he(m.endMin)}`,Ge=ve&&$.userPreview||m.title,_e=ve&&$.isScheduled?$.triggerKind==="webhook"?k("scheduledWebhookTag"):k("scheduledCronTag"):"";return S.default.createElement("button",{key:fe,type:"button",className:`sc-agenda-item${ke?" is-selected":""}${ae?" is-match":""}`,style:{"--sc-ag-bar":rt},"data-sc-agenda-id":m.id,onClick:Et=>{Et.stopPropagation(),e.onSelectAgendaBlock(m,Et,ve?$.index:0)}},S.default.createElement("div",{className:"sc-agenda-item-top"},S.default.createElement("span",{className:"sc-agenda-item-left"},S.default.createElement("span",{className:"sc-agenda-item-time"},re?S.default.createElement("span",{className:"sc-live-dot"}):null,Ve),!ve&&m.messageCount>1?S.default.createElement("span",{className:"sc-agenda-count-tag"},k("msgCountUnit",{count:m.messageCount})):null,_e?S.default.createElement("span",{className:"sc-agenda-trigger-tag"},_e):null),S.default.createElement("span",{className:"sc-agenda-item-ws",style:{color:we.textCss}},m.workspaceName)),S.default.createElement("div",{className:"sc-agenda-item-title"},Ge))},pt=P.wsShowAll?A:A.filter(m=>_.has(m.id)),Te=yo(pt,P.wsSortKey,P.wsSortDir),Ke=Te.length>0&&Te.every(m=>N[m.id]!==!1),ue=j&&U.get(j)||null,pe=ue?nt(ue,Y,n):null,gt=ue?ks(ue):"teal",[st,de]=S.default.useState(""),[_t,Ee]=S.default.useState(!1),ot=S.default.useRef(null),xe=S.default.useRef("");return S.default.useEffect(()=>{let m=xe.current!==j;xe.current=j;let $=typeof document<"u"&&ot.current!==null&&document.activeElement===ot.current;(m||!$)&&(de(pe?pe.hexPreview:""),Ee(!1))},[j,pe?.hexPreview]),S.default.createElement("aside",{className:`sc-side${o?" is-collapsed":""}`},S.default.createElement("div",{className:"sc-side-inner"},S.default.createElement("div",{className:"sc-mini"},S.default.createElement("div",{className:"sc-mini-head"},S.default.createElement("div",{className:`sc-mini-title${ce?` ${ce}`:""}`},S.default.createElement("span",null,Pe.month),S.default.createElement("span",{className:"sc-mini-year"},Pe.year)),S.default.createElement("div",{className:"sc-mini-nav"},S.default.createElement("button",{type:"button",title:k("prevMonth"),"aria-label":k("prevMonth"),onClick:m=>{m.stopPropagation(),e.onMiniPrev()}},ne("prev",13)),S.default.createElement("button",{type:"button",title:k("nextMonth"),"aria-label":k("nextMonth"),onClick:m=>{m.stopPropagation(),e.onMiniNext()}},ne("next",13)))),S.default.createElement("div",{className:"sc-mini-dow"},v.map((m,$)=>{let ae=[];return $>=5&&ae.push("is-wknd"),V.has(m)&&ae.push("is-hidden-dow"),S.default.createElement("span",{key:m,className:ae.join(" ")},W[m])})),S.default.createElement("div",{className:`sc-mini-grid${ce?` ${ce}`:""}`,onAnimationEnd:m=>{m.target===m.currentTarget&&i()}},J.map((m,$)=>{let ae=K.has(m.iso),be=$>0&&$%7!==0&&K.has(J[$-1].iso),we=$<J.length-1&&$%7!==6&&K.has(J[$+1].iso),rt=m.iso===h,ve=m.iso===g,fe=["sc-mini-cell"];m.inMonth||fe.push("is-out"),ae&&fe.push("in-range"),ae&&!be&&!we?fe.push("range-solo"):ae&&!be?fe.push("range-start"):ae&&!we&&fe.push("range-end"),rt&&fe.push("is-today"),ve&&fe.push("is-focused");let ke=(b[m.iso]||[]).slice(0,3);return S.default.createElement("button",{key:m.iso,type:"button",className:fe.join(" "),onClick:re=>{re.stopPropagation(),e.onSelectMiniDate(m.iso)}},S.default.createElement("span",{className:"sc-mini-day"},m.day),S.default.createElement("span",{className:"sc-mini-pips"},ke.map(re=>{let Ve=U.get(re.workspaceId),Ge=nt(Ve||{id:re.workspaceId,defaultSwatch:re.swatch},Y,n);return S.default.createElement("span",{key:re.workspaceId,className:"sc-mini-pip",style:{background:Ge.barCss}})})))}))),S.default.createElement("div",{className:"sc-side-body"},F==="agenda"?S.default.createElement("div",{ref:te,className:"sc-agenda-scroll",onScroll:e.onAgendaScroll},c.map(m=>{let $=T.get(m)||[],ae=Pt($),be=m===h,we=m===g,rt=["sc-agenda-day"];be&&rt.push("is-today"),we&&rt.push("is-focused");let ve=[];if(Z==="message"){let fe=[];for(let ke of $){let re=ke.messages&&ke.messages.length>0?ke.messages:[],Ve=Ie?re.filter(_e=>xt(_e,Ie)):re,Ge=Ve.length>0?Ve:re;for(let _e of Ge)fe.push({block:ke,msg:_e,isMatch:!!(Ie&&xt(_e,Ie))})}fe.sort((ke,re)=>ke.msg.startMin-re.msg.startMin||ke.msg.seq-re.msg.seq||ke.msg.index-re.msg.index),ve=fe.map(ke=>Le(ke.block,ke.msg,ke.isMatch))}else ve=$.map(fe=>Le(fe));return S.default.createElement("div",{key:m,className:rt.join(" "),"data-sc-date":m},S.default.createElement("div",{className:"sc-agenda-head"},S.default.createElement("div",{className:"sc-agenda-title"},S.default.createElement("span",{className:"sc-agenda-main"},So(m,h,t)),S.default.createElement("span",{className:"sc-agenda-sub"},Vn(m))),S.default.createElement("span",{className:"sc-agenda-dur"},ae.netMinutes>0?Ue(ae.netMinutes,t):"\u2014")),ve.length>0?ve:S.default.createElement("div",{className:"sc-agenda-empty"},k(Ie?"agendaNoMatch":"agendaEmptyDay")))})):S.default.createElement("div",{className:"sc-filter-pane",onClick:m=>m.stopPropagation()},S.default.createElement("div",{className:"sc-sec"},S.default.createElement("div",{className:"sc-sec-head"},S.default.createElement("button",{type:"button",className:"sc-sec-toggle",onClick:e.onToggleWsSection},S.default.createElement("span",{className:`sc-sec-chev${P.wsSectionCollapsed?" is-closed":""}`},"\u25BE"),S.default.createElement("span",null,k("filterWorkspaces")," (",Te.length,")")),S.default.createElement("div",{className:"sc-sec-actions"},S.default.createElement("button",{type:"button",className:`sc-micro-btn${P.wsShowAll?" on":""}`,onClick:e.onToggleWsShowAll},P.wsShowAll?k("filterShowAll"):k("filterActiveOnly")),S.default.createElement("button",{type:"button",className:`sc-micro-btn${R?" on":""}`,title:k("filterSort"),onClick:e.onToggleSortOpen},ne("sort",11)),S.default.createElement("button",{type:"button",className:"sc-link-btn",onClick:()=>e.onToggleAllWorkspaces(!Ke,Te)},k(Ke?"deselectAll":"selectAll")),R?S.default.createElement("div",{className:"sc-sort-menu",onClick:m=>m.stopPropagation()},[{key:"updatedAt",label:k("sortUpdatedAt")},{key:"createdAt",label:k("sortCreatedAt")},{key:"name",label:k("sortName")}].map(m=>{let $=P.wsSortKey===m.key;return S.default.createElement("button",{key:m.key,type:"button",className:$?"on":"",onClick:()=>e.onSelectSort(m.key)},S.default.createElement("span",null,m.label),$?S.default.createElement("span",null,P.wsSortDir==="asc"?"\u2191":"\u2193"):null)})):null)),P.wsSectionCollapsed?null:S.default.createElement("div",{className:"sc-ws-scroll"},Te.length===0?S.default.createElement("div",{className:"sc-ws-empty"},k("noActiveWorkspaces")):Te.map(m=>{let $=N[m.id]!==!1,ae=nt(m,Y,n),be=B.get(m.id)||0;return S.default.createElement("div",{key:m.id,className:`sc-ws-row${$?"":" is-unchecked"}`,onClick:()=>e.onToggleWorkspace(m.id)},S.default.createElement("span",{className:`sc-check${$?" is-checked":""}`,style:{"--sc-chk":ae.barCss}},$?ne("check",9):null),S.default.createElement("button",{type:"button",className:"sc-swatch-dot",style:{background:ae.barCss},title:k("changeSwatchTitle"),onClick:we=>{we.stopPropagation(),e.onToggleSwatchFor(m.id,we)}}),S.default.createElement("span",{className:"sc-ws-name",title:m.path||m.name},m.name),S.default.createElement("span",{className:"sc-ws-dur"},be>0?Ue(be,t):""),S.default.createElement("button",{type:"button",className:"sc-ws-solo",onClick:we=>{we.stopPropagation(),e.onSoloWorkspace(m)}},k("soloAction")))})))),S.default.createElement("div",{className:"sc-dock-wrap"},S.default.createElement("div",{ref:G,className:"sc-dock",onClick:m=>m.stopPropagation()},S.default.createElement("span",{ref:y,className:"sc-seg-thumb","aria-hidden":"true"}),S.default.createElement("button",{type:"button",className:F==="agenda"?"on":"","data-sc-side-tab":"agenda",onClick:()=>e.onSetSideTab("agenda")},ne("list",12),S.default.createElement("span",null,k("dockAgenda"))),S.default.createElement("button",{type:"button",className:F==="filter"?"on":"","data-sc-side-tab":"filter",onClick:()=>e.onSetSideTab("filter")},ne("filter",12),S.default.createElement("span",null,k("dockFilter")))),F==="agenda"?S.default.createElement("button",{type:"button",className:`sc-gran-btn${Z==="message"?" is-msg":""}`,title:k(Z==="block"?"granularityToMessage":"granularityToBlock"),"aria-label":k(Z==="block"?"granularityToMessage":"granularityToBlock"),"aria-pressed":Z==="message",onClick:m=>{m.stopPropagation(),e.onToggleAgendaGranularity()}},ne(Z==="message"?"messages":"blocks",14)):null)),ue&&pe?S.default.createElement("div",{className:"sc-swatch-pop",style:{top:`${Math.max(12,Math.round(ee))}px`,left:"26px"},onClick:m=>m.stopPropagation()},S.default.createElement("div",{className:"sc-swatch-grid"},uo.map(m=>{let $=!pe.isCustom&&m.key===pe.value;return S.default.createElement("button",{key:m.key,type:"button",className:`sc-swatch-opt${$?" on":""}`,style:{background:`var(${m.cssVar})`},title:go(m.key,t),onClick:()=>e.onPickWorkspaceSwatch(ue.id,m.key)},$?ne("check",10):null)})),S.default.createElement("div",{className:"sc-swatch-sep"}),S.default.createElement("div",{className:"sc-swatch-custom-row"},S.default.createElement("label",{className:`sc-swatch-native-wrap${pe.isCustom?" is-custom":""}`,style:{background:pe.barCss},title:k("customColorPickTitle")},S.default.createElement("input",{type:"color",className:"sc-swatch-native-input","aria-label":k("customColorPickTitle"),value:pe.hexPreview,onChange:m=>{let $=rn(m.target.value);$&&(de($),Ee(!1),e.onPickWorkspaceSwatch(ue.id,$,{keepOpen:!0}))}})),S.default.createElement("input",{ref:ot,type:"text",className:`sc-swatch-hex-input${_t?" is-invalid":""}`,"aria-label":k("customColorHexAria"),maxLength:12,spellCheck:!1,placeholder:"#5da89a",value:st,onChange:m=>{let $=m.target.value;de($),Ee(!1);let ae=$.trim();if(/^#?[0-9a-fA-F]{6}$/.test(ae)){let be=rn(ae);be&&be!==pe.hexPreview&&e.onPickWorkspaceSwatch(ue.id,be,{keepOpen:!0})}},onBlur:()=>{let m=rn(st);m?(de(m),Ee(!1),m!==pe.hexPreview&&e.onPickWorkspaceSwatch(ue.id,m,{keepOpen:!0})):(de(pe.hexPreview),Ee(!1))},onKeyDown:m=>{if(m.key==="Enter"){m.preventDefault();let $=rn(st);$?(de($),Ee(!1),$===pe.hexPreview?e.onCloseSwatch():e.onPickWorkspaceSwatch(ue.id,$,{keepOpen:!1})):Ee(!0)}}})),S.default.createElement("div",{className:"sc-swatch-foot"},S.default.createElement("button",{type:"button",className:"sc-swatch-reset",disabled:!pe.isOverridden,onClick:()=>e.onResetWorkspaceSwatch(ue.id)},S.default.createElement("span",{className:"sc-swatch-reset-dot",style:{background:`var(--sc-ws-${gt})`}}),S.default.createElement("span",null,k("resetDefaultColor"))))):null))}var x=Ot(Ht("react"),1);var Io="dsh.session-cal.ui.v1",cn=240,Qn=560,Eo=360,jr=200,Ur=200,Ns=Object.freeze({span:"3day",layoutMode:"vertical",transposedTableWidth:Eo,hiddenWeekdays:Object.freeze([]),gapMinutes:30,showNight:!1,includeArchived:!0,hideShortBlocks:!1,showMessageBadge:!0,hideWeekMsgTime:!0,includeSidechat:!1,includeSubagent:!1,includeInternal:null,sideCollapsed:null,sideTab:"agenda",agendaGranularity:"block",wsSectionCollapsed:!1,wsSortKey:"updatedAt",wsSortDir:"desc",wsShowAll:!1,wsColorMap:Object.freeze({}),hiddenWorkspaceIds:Object.freeze([])});function Vr(e){if(!Array.isArray(e))return[];let t=new Set;for(let n of e){let o=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN;if(!(!Number.isInteger(o)||o<0||o>6)&&(t.add(o),t.size>=6))break}return Array.from(t).sort((n,o)=>n-o)}function Gr(e){let t=Number(e);return!Number.isFinite(t)||t<=0?Eo:Math.max(cn,Math.min(Qn,Math.round(t)))}function Yr(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let o of e){if(t.length>=Ur)break;let a=String(o||"").trim();!a||n.has(a)||(n.add(a),t.push(a))}return t}function Xr(e){let t={};if(!e||typeof e!="object"||Array.isArray(e))return t;let n=e,o=0;for(let a of Object.keys(n)){if(o>=jr)break;let l=String(a||"").trim();if(!l)continue;let r=ws(n[a]);r&&(t[l]=r,o+=1)}return t}function Tn(e){let t=e&&typeof e=="object"&&!Array.isArray(e)?e:{},n=Math.floor(Number(t.gapMinutes)||0),o=t.span==="day"||t.span==="week"||t.span==="3day"?t.span:"3day",a=t.layoutMode==="transposed"?"transposed":"vertical",l=Gr(t.transposedTableWidth),r=Vr(t.hiddenWeekdays),i=n===15||n===60?n:30,h=t.sideTab==="filter"?"filter":"agenda",g=t.agendaGranularity==="message"?"message":"block",f=t.wsSortKey==="createdAt"||t.wsSortKey==="name"||t.wsSortKey==="updatedAt"?t.wsSortKey:"updatedAt",b=t.wsSortDir==="asc"?"asc":"desc";return{span:o,layoutMode:a,transposedTableWidth:l,hiddenWeekdays:r,gapMinutes:i,showNight:t.showNight===!0,includeArchived:t.includeArchived!==!1,hideShortBlocks:t.hideShortBlocks===!0,showMessageBadge:t.showMessageBadge!==!1,hideWeekMsgTime:t.hideWeekMsgTime!==!1,includeSidechat:t.includeSidechat===!0,includeSubagent:t.includeSubagent===!0,includeInternal:typeof t.includeInternal=="boolean"?t.includeInternal:null,sideCollapsed:typeof t.sideCollapsed=="boolean"?t.sideCollapsed:null,sideTab:h,agendaGranularity:g,wsSectionCollapsed:t.wsSectionCollapsed===!0,wsSortKey:f,wsSortDir:b,wsShowAll:t.wsShowAll===!0,wsColorMap:Xr(t.wsColorMap),hiddenWorkspaceIds:Yr(t.hiddenWorkspaceIds)}}function Ao(e){if(!e||typeof e.getItem!="function")return Tn(Ns);try{let t=e.getItem(Io);return Tn(t?JSON.parse(t):Ns)}catch{return Tn(Ns)}}function Bo(e,t){let n=Tn(t);if(!e||typeof e.setItem!="function")return n;try{e.setItem(Io,JSON.stringify(n))}catch{}return n}var Cn="cubic-bezier(0.32, 0.72, 0, 1)";function Es(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qr(e){let t=Number.isFinite(e)&&e>0?e:600;return Math.min(Math.max(Math.round(t*.55),180),320)}function Jr(e,t){if(!Number.isFinite(e)||Math.abs(e)<1)return 0;let n=Number.isFinite(t)&&t>0?t:240;return Math.max(-n,Math.min(n,e))}function Zr(e){let t=Math.max(0,e.stickyHeadH),n=Math.max(0,e.shellHeight-t);if(n<12)return null;let o=Math.max(0,Math.round(e.anchorBottomRelShell-t)),a=n-o;if(a<12)return null;let l=typeof e.gapHeight=="number"&&Number.isFinite(e.gapHeight)&&e.gapHeight>0?Math.min(e.sliceHeight,e.gapHeight):e.sliceHeight,r=Math.round(Math.min(l,e.maxGlide,a));return r<12?null:{top:o,height:r}}function Do(e){let t=Math.max(0,e.stickyHeadH)+6,n=Math.max(t+24,e.viewportHeight-10),o=e.targetRelTop+Math.max(24,e.targetHeight),a=0;if(e.targetRelTop<t)a=e.targetRelTop-t;else if(o>n)a=Math.min(e.targetRelTop-t,o-n);else return null;let l=Math.max(0,e.maxScrollTop),r=Math.max(0,Math.min(l,Math.round(e.currentScrollTop+a)));return Math.abs(r-e.currentScrollTop)>=1?r:null}function Ps(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):e.replace(/["\\]/g,"\\$&")}function ea(e){return e.hasAttribute("id")&&e.removeAttribute("id"),e.removeAttribute("data-sc-tp-flip"),e.removeAttribute("data-sc-tp-blk-row"),e.removeAttribute("data-sc-tp-msg-bid"),e.removeAttribute("data-sc-tp-msg-idx"),e.querySelectorAll("[id]").forEach(t=>t.removeAttribute("id")),e}function Ft(e){for(;e.length>0;){let t=e.pop();if(t){t.onfinish=null,t.oncancel=null;try{t.cancel()}catch{}}}}function Gt(e,t){if(t.current){let n=t.current;t.current=null,n()}if(e)for(;e.firstChild;)e.removeChild(e.firstChild)}function Is(e,t){if(!t)return;e.push(t);let n=()=>{let o=e.indexOf(t);o>=0&&e.splice(o,1)};t.onfinish=n,t.oncancel=n}function ta(e,t,n,o){let a=o.kind==="day"?`[data-sc-tp-day="${Ps(o.id)}"] .sc-tp-row`:`[data-sc-tp-blk="${Ps(o.id)}"] .sc-tp-row.is-msg`,l=e.querySelectorAll(a);if(l.length===0)return null;let r=n.top+34,i=n.bottom,h=[],g=1/0,f=-1/0,b=1/0;for(let T=0;T<l.length&&h.length<12;T+=1){let L=l[T],O=L.getBoundingClientRect();O.height<=0||O.bottom<=r+1||O.top>=i-1||(h.length===0&&(b=O.top),g=Math.min(g,Math.max(r,O.top)),f=Math.max(f,Math.min(i,O.bottom)),h.push(ea(L.cloneNode(!0))))}if(h.length===0||!Number.isFinite(g)||!Number.isFinite(b))return null;let c=Math.round(f-g);return c<12?null:{width:e.clientWidth||Math.round(n.width),height:c,firstRowTopRelShell:Math.round(b-t.top),nodes:h}}function Lo(e,t,n,o,a,l){if(Ft(o),Gt(a,l),Es()||!e||typeof e.getBoundingClientRect!="function")return null;let r=e.getBoundingClientRect(),i=t&&typeof t.getBoundingClientRect=="function"?t.getBoundingClientRect():r,h=r.height||e.clientHeight||600,g=new Map,f=e.querySelectorAll("[data-sc-tp-flip]");for(let L=0;L<f.length;L+=1){let O=f[L],I=O.getAttribute("data-sc-tp-flip");if(!I)continue;let A=O.getBoundingClientRect();if(A.height<=0)continue;let _=A.top-r.top;if(_>h*2)break;A.bottom-r.top<-h||g.set(I,_)}let b=n.anchorKey||"",c=b&&g.has(b)?g.get(b)??null:null,T=n.mode==="collapse"&&n.veilTarget?ta(e,i,r,n.veilTarget):null;return{mode:n.mode,anchorKey:b,anchorOrigTop:c,beforeScrollTop:e.scrollTop||0,before:g,veilSlice:T}}function Wo(e,t,n,o,a,l){if(!e||!o||Es()||typeof e.getBoundingClientRect!="function")return;Ft(a);let r=e.getBoundingClientRect(),i=t&&typeof t.getBoundingClientRect=="function"?t.getBoundingClientRect():r,h=r.height||e.clientHeight||600,g=i.height||t&&t.clientHeight||h,f=Qr(h),b=null,c=null;if(o.anchorKey){let B=e.querySelector(`[data-sc-tp-flip="${Ps(o.anchorKey)}"]`);if(B){let N=B.getBoundingClientRect();N.height>0&&(b=N.top-r.top,c=N.bottom-i.top)}}let T=o.anchorOrigTop!==null&&b!==null&&b-o.anchorOrigTop>2,L=(e.scrollTop||0)<o.beforeScrollTop-2,O=[],I,A=!1,_=e.querySelectorAll("[data-sc-tp-flip]");for(let B=0;B<_.length;B+=1){let N=_[B],P=N.getAttribute("data-sc-tp-flip");if(!P)continue;let R=o.before.get(P);if(R!==void 0&&(A=!0),typeof N.animate!="function")continue;let j=N.getBoundingClientRect();if(j.height<=0)continue;let ee=j.top-r.top,te=j.bottom-r.top;if(ee>h+80)break;if(!(te<-80)){if(O.length>=48)break;if(R!==void 0){let G=R-ee,y=Jr(G,f);y!==0&&(O.push({el:N,kind:"shift",dy:y}),I===void 0&&G>4&&c!==null&&j.top-i.top>=c-2&&(I=G))}else if(o.mode==="expand"||o.mode==="expand-all")O.push({el:N,kind:"reveal",dy:0});else if(o.mode==="collapse"||o.mode==="collapse-all"){let G=(T||L)&&!A?-f:f;O.push({el:N,kind:"shift",dy:G})}}}for(let B=0;B<O.length;B+=1){let N=O[B];if(N.kind==="shift"){let P=N.el.animate([{transform:`translate3d(0, ${N.dy.toFixed(1)}px, 0)`},{transform:"translate3d(0, 0, 0)"}],{duration:230,easing:Cn});Is(a,P)}else{let P=N.el.animate([{opacity:0,transform:"translate3d(0, -10px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:200,easing:Cn});Is(a,P)}}if(o.mode==="collapse"&&o.veilSlice&&n&&!T&&c!==null){let B=Zr({anchorBottomRelShell:c,stickyHeadH:34,shellHeight:g,sliceHeight:o.veilSlice.height,maxGlide:f,gapHeight:I});if(B&&typeof document<"u"){let N=document.createElement("div");if(typeof N.animate=="function"){Gt(n,l),N.className="sc-tp-veil-slice",N.style.top=`${B.top}px`,N.style.width=`${o.veilSlice.width}px`,N.style.height=`${B.height}px`;let P=document.createElement("div");P.className="sc-tp-veil-inner";let R=34+B.top,j=Math.round(Math.min(0,o.veilSlice.firstRowTopRelShell-R));j!==0&&(P.style.transform=`translate3d(0, ${j}px, 0)`);for(let U=0;U<o.veilSlice.nodes.length;U+=1)P.appendChild(o.veilSlice.nodes[U]);N.appendChild(P),n.appendChild(N);let ee=null,te=null,G=null,y=!1,k=()=>{if(!y){if(y=!0,ee&&(clearTimeout(ee),ee=null),te){te.onfinish=null,te.oncancel=null;try{te.cancel()}catch{}te=null}if(G){try{G.cancel()}catch{}G=null}N.parentNode&&N.parentNode.removeChild(N),l.current===k&&(l.current=null)}};l.current=k,te=N.animate([{clipPath:"inset(0 0 0 0)",opacity:.96},{clipPath:"inset(0 0 100% 0)",opacity:0}],{duration:220,easing:Cn,fill:"forwards"}),typeof P.animate=="function"&&(G=P.animate([{transform:`translate3d(0, ${j}px, 0)`},{transform:`translate3d(0, ${j-8}px, 0)`}],{duration:220,easing:Cn,fill:"forwards"})),te.onfinish=k,te.oncancel=k,ee=setTimeout(k,320)}}}}function Ho(e,t,n){if(!e||Es()||typeof e.getBoundingClientRect!="function")return;Ft(n);let a=(t<0?-1:1)*36,l=e.getBoundingClientRect(),r=l.height||e.clientHeight||600,i=[],h=e.querySelectorAll("[data-sc-tp-flip]");for(let g=0;g<h.length&&i.length<48;g+=1){let f=h[g];if(typeof f.animate!="function")continue;let b=f.getBoundingClientRect();if(b.height<=0)continue;let c=b.top-l.top,T=b.bottom-l.top;if(c>r+60)break;T<-40||i.push(f)}for(let g=0;g<i.length;g+=1){let f=i[g].animate([{opacity:.78,transform:`translate3d(0, ${a}px, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:200,easing:Cn});Is(n,f)}}var sa=380,Oo=typeof window<"u"?x.default.useLayoutEffect:x.default.useEffect,oa=5.5;function As(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):e.replace(/["\\]/g,"\\$&")}function ra(e,t,n){let o=n>0?n:t>0?t:1e3,a=Math.min(Qn,Math.max(cn,Math.floor(o*.55)));return Math.max(cn,Math.min(a,Math.round(e)))}function Jn(e,t,n,o){if(!e)return{relX:0,hoverMin:n.startMinBound,hits:[]};let a=e.getBoundingClientRect(),l=Math.max(0,Math.min(a.width,t-a.left)),r=a.width>0?l/a.width:0,i=n.startMinBound+r*n.totalMin,h=a.width>0?4/a.width*n.totalMin:3,g=fo(o,i,h,{startMin:n.startMinBound,endMin:n.endMinBound});return{relX:l,hoverMin:i,hits:g}}function $o(e,t,n){e&&e.classList.remove("has-hit"),t&&(t.style.display="none"),n()}function zo(e,t,n){if(t===n)return!0;let o=zt(e.id,0);if(!!t[o]!=!!n[o])return!1;let a=e.messages||[];for(let l=0;l<a.length;l+=1){let r=zt(e.id,a[l].index||l+1);if(!!t[r]!=!!n[r])return!1}return!0}function aa(e,t){return e.block===t.block&&e.locale===t.locale&&e.barCss===t.barCss&&e.bgCss===t.bgCss&&e.textCss===t.textCss&&e.axis===t.axis&&e.isToday===t.isToday&&e.isExpanded===t.isExpanded&&e.showMessageBadge===t.showMessageBadge&&e.trimmedQuery===t.trimmedQuery&&e.isParentSelected===t.isParentSelected&&e.selectedMsgForBlock===t.selectedMsgForBlock&&e.hasOpenOverlay===t.hasOpenOverlay&&e.actionsRef===t.actionsRef&&zo(t.block,e.scrubHighlights,t.scrubHighlights)}var ia=x.default.memo(function(t){let{block:n,locale:o,barCss:a,bgCss:l,textCss:r,axis:i,isToday:h,isExpanded:g,showMessageBadge:f,trimmedQuery:b,isParentSelected:c,selectedMsgForBlock:T,hasOpenOverlay:L,scrubHighlights:O,actionsRef:I}=t,A=x.default.useMemo(()=>He(o),[o]),_=n.messages||[],B=_.length>=2,N=B?null:_[0]||Ss(n),P=x.default.useRef(null),R=x.default.useRef(null),j=x.default.useRef(0),ee=n.endMin>i.startMinBound&&n.startMin<i.endMinBound,te=Math.max(i.startMinBound,n.startMin),G=Math.min(i.endMinBound,n.endMin),y=(te-i.startMinBound)/i.totalMin*100,k=Math.max(.9,(G-te)/i.totalMin*100),U=!!O[zt(n.id,0)],Y=["sc-tp-row"];g&&Y.push("is-blk-expanded"),c&&Y.push("is-selected"),U&&Y.push("is-scrub-hl");let F=()=>$o(P.current,R.current,I.current.hideScrubTip),Z=K=>{if(!B)return;if(g){F();return}let{relX:W,hoverMin:v,hits:V}=Jn(P.current,K.clientX,i,[n]);V.length>0?(P.current&&P.current.classList.add("has-hit"),R.current&&(R.current.style.display="block",R.current.style.left=`${W}px`),I.current.showScrubTip(n.date,v,V,K,A("tpScrubBlockScope",{workspace:n.workspaceName}))):F()},J=K=>{if(!B)return;if(g){if(K.stopPropagation(),L){I.current.onDismissOverlays();return}I.current.onCollapseBlockFromEmptyTrack(n);return}let{hits:W}=Jn(P.current,K.clientX,i,[n]);W.length!==0&&(K.stopPropagation(),F(),I.current.onScrubClickHits(n.date,W))},Pe={"--sc-ev-bar":a,"--sc-ev-bg":l,"--sc-ev-text":r};return x.default.createElement("div",{className:`sc-tp-blk-group${g?" is-expanded":""}`,"data-sc-tp-blk":n.id,"data-sc-tp-multi":B?"1":"0"},x.default.createElement("div",{className:Y.join(" "),style:Pe,"data-sc-tp-blk-row":n.id,"data-sc-tp-flip":`blk:${n.id}`},x.default.createElement("div",{className:"sc-tp-cell-left",title:A(B?"tpToggleBlockTitle":"tpOpenSingleBlockTitle"),onClick:K=>{K.stopPropagation();let W=I.current;if(B){let v=W.nowFn();if(v-j.current<sa){j.current=0,W.onOpenSessionChat(n);return}j.current=v,W.onToggleBlockExpand(n,g)}else W.onOpenBlockDetail(n,K,null,1)}},n.isLive?x.default.createElement("span",{className:"sc-live-dot"}):x.default.createElement("span",{className:"sc-tp-ws-dot"}),x.default.createElement("span",{className:"sc-tp-row-time"},he(n.startMin)),x.default.createElement("span",{className:"sc-tp-row-mid"},x.default.createElement("span",{className:"sc-tp-row-title"},n.title),B?x.default.createElement("span",{className:"sc-tp-row-exp-meta"},x.default.createElement("span",null,"\u2013",he(n.endMin)),x.default.createElement("span",{className:"sc-tp-row-exp-dur"},Ue(Math.max(1,n.endMin-n.startMin),o))):null),x.default.createElement("span",{className:"sc-tp-row-ws"},n.workspaceName),n.partTotal>1?x.default.createElement("span",{className:"sc-tp-part-pill"},n.partIdx,"/",n.partTotal):null,B?x.default.createElement("span",{className:`sc-tp-count-pill${!f&&!g?" is-hidden-opt":""}`},x.default.createElement("span",null,A("msgCountUnit",{count:n.messageCount||_.length})),x.default.createElement("span",{className:"sc-tp-count-chev"},"\u25BE")):null),x.default.createElement("div",{ref:P,className:"sc-tp-cell-right",onMouseMove:B?Z:void 0,onMouseLeave:B?F:void 0,onClick:B?J:void 0},h&&i.showNowLine?x.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${i.nowPct}%`}}):null,ee?x.default.createElement("div",{className:"sc-tp-bar",style:{left:`${y}%`,width:`${k}%`},onMouseEnter:!B&&N?K=>I.current.onEnterMsgTooltip(n,N,K):void 0,onMouseMove:!B&&N?K=>I.current.onMoveMsgTooltip(K):void 0,onMouseLeave:!B&&N?()=>I.current.onClearMsgTooltip():void 0,onClick:B?void 0:K=>{K.stopPropagation(),I.current.onClearMsgTooltip(),I.current.onOpenBlockDetail(n,K,null,1)}}):null,B?x.default.createElement("div",{ref:R,className:"sc-tp-scrub-line"}):null)),B&&g?_.map((K,W)=>{let v=K.index||W+1,V=!!(b&&xt(K,b)),ce=Math.max(K.endMin||K.startMin+5,K.startMin+4),Ie=Math.max(i.startMinBound,K.startMin),Le=Math.min(i.endMinBound,ce),pt=K.startMin<=i.endMinBound&&ce>=i.startMinBound,Te=(Ie-i.startMinBound)/i.totalMin*100,Ke=Math.max(.8,(Le-Ie)/i.totalMin*100),ue=T===v,pe=!!O[zt(n.id,v)],gt=["sc-tp-row","is-msg"];V&&gt.push("is-match"),ue&&gt.push("is-selected"),pe&&gt.push("is-scrub-hl");let st=K.isScheduled?K.triggerKind==="webhook"?A("scheduledWebhookTag"):A("scheduledCronTag"):"";return x.default.createElement("div",{key:`${n.id}#${v}:${K.seq}`,className:gt.join(" "),style:Pe,"data-sc-tp-msg-bid":n.id,"data-sc-tp-msg-idx":v,"data-sc-tp-flip":`msg:${n.id}#${v}`},x.default.createElement("div",{className:"sc-tp-cell-left",onMouseEnter:de=>I.current.onEnterMsgTooltip(n,K,de),onMouseMove:de=>I.current.onMoveMsgTooltip(de),onMouseLeave:()=>I.current.onClearMsgTooltip(),onClick:de=>{de.stopPropagation(),I.current.onClearMsgTooltip(),I.current.onOpenBlockDetail(n,de,null,v)}},x.default.createElement("span",{className:"sc-tp-msg-idx",style:{color:r}},"#",v),x.default.createElement("span",{className:"sc-tp-row-time"},he(K.startMin)),st?x.default.createElement("span",{className:"sc-tp-sched-tag"},st):null,x.default.createElement("span",{className:"sc-tp-row-title"},K.userPreview||n.title),K.foldedCount>0?x.default.createElement("span",{className:"sc-tp-wakeup-tag",title:A("foldedWakeupTooltip",{count:K.foldedCount})},A("foldedWakeupBadge",{count:K.foldedCount})):null),x.default.createElement("div",{className:"sc-tp-cell-right"},h&&i.showNowLine?x.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${i.nowPct}%`}}):null,pt?x.default.createElement("div",{className:"sc-tp-msg-span",style:{left:`${Te}%`,width:`${Ke}%`},onMouseEnter:de=>I.current.onEnterMsgTooltip(n,K,de),onMouseMove:de=>I.current.onMoveMsgTooltip(de),onMouseLeave:()=>I.current.onClearMsgTooltip(),onClick:de=>{de.stopPropagation(),I.current.onClearMsgTooltip(),I.current.onOpenBlockDetail(n,de,null,v)}}):null))}):null)},aa);function la(e,t){if(e.iso!==t.iso||e.dayBlocks!==t.dayBlocks||e.locale!==t.locale||e.theme!==t.theme||e.wsById!==t.wsById||e.wsColorMap!==t.wsColorMap||e.todayIso!==t.todayIso||e.isFocused!==t.isFocused||e.isCollapsed!==t.isCollapsed||e.isTempRevealed!==t.isTempRevealed||e.axis!==t.axis||e.showMessageBadge!==t.showMessageBadge||e.trimmedQuery!==t.trimmedQuery||e.hasOpenOverlay!==t.hasOpenOverlay||e.actionsRef!==t.actionsRef)return!1;if(t.isCollapsed)return!0;let n=t.dayBlocks,o=e.selectedBlockId!==t.selectedBlockId||e.selectedMsgIndex!==t.selectedMsgIndex,a=e.expandedBlocks!==t.expandedBlocks,l=e.searchCollapsedBlocks!==t.searchCollapsedBlocks,r=e.scrubHighlights!==t.scrubHighlights;if(!o&&!a&&!l&&!r)return!0;for(let i=0;i<n.length;i+=1){let h=n[i];if(o&&(e.selectedBlockId===h.id||t.selectedBlockId===h.id)||a&&!!e.expandedBlocks[h.id]!=!!t.expandedBlocks[h.id]||l&&!!e.searchCollapsedBlocks[h.id]!=!!t.searchCollapsedBlocks[h.id]||r&&!zo(h,e.scrubHighlights,t.scrubHighlights))return!1}return!0}var ca=x.default.memo(function(t){let{iso:n,dayBlocks:o,locale:a,theme:l,wsById:r,wsColorMap:i,todayIso:h,isFocused:g,isCollapsed:f,isTempRevealed:b,axis:c,showMessageBadge:T,trimmedQuery:L,selectedBlockId:O,selectedMsgIndex:I,hasOpenOverlay:A,expandedBlocks:_,searchCollapsedBlocks:B,scrubHighlights:N,actionsRef:P}=t,R=x.default.useMemo(()=>He(a),[a]),j=x.default.useRef(null),ee=x.default.useRef(null),G=Se(n).getDay(),y=n===h,k=G===0||G===6,U=It(n,a),Y=x.default.useMemo(()=>Pt(o),[o]),F=x.default.useMemo(()=>ho(o,c.startMinBound,c.endMinBound,oa),[o,c.startMinBound,c.endMinBound]),Z=()=>$o(j.current,ee.current,P.current.hideScrubTip),J=W=>{if(!f){Z();return}let{relX:v,hoverMin:V,hits:ce}=Jn(j.current,W.clientX,c,o);ce.length>0?(j.current&&j.current.classList.add("has-hit"),ee.current&&(ee.current.style.display="block",ee.current.style.left=`${v}px`),P.current.showScrubTip(n,V,ce,W)):Z()},Pe=W=>{if(!f){if(W.stopPropagation(),A){P.current.onDismissOverlays();return}P.current.onCollapseDayFromEmptyTrack(n);return}let{hits:v}=Jn(j.current,W.clientX,c,o);v.length!==0&&(W.stopPropagation(),Z(),P.current.onScrubClickHits(n,v))},K=["sc-tp-day-head"];return k&&K.push("is-weekend"),y&&K.push("is-today"),g&&K.push("is-focused"),x.default.createElement("div",{className:`sc-tp-day-group${f?" is-day-collapsed":""}`,"data-sc-tp-day":n},x.default.createElement("div",{className:K.join(" "),"data-sc-tp-flip":`day:${n}`},x.default.createElement("div",{className:"sc-tp-day-left",title:R("tpToggleDayTitle"),onClick:W=>{W.stopPropagation(),P.current.onToggleDayCollapse(n,f)}},x.default.createElement("div",{className:"sc-tp-day-id"},x.default.createElement("span",{className:"sc-tp-day-wd"},y?`${R("today")} \xB7 ${U}`:U),x.default.createElement("span",{className:"sc-tp-day-md"},Vn(n)),b?x.default.createElement("span",{className:"sc-temp-tag"},x.default.createElement("span",null,R("tempRevealedTag")),x.default.createElement("button",{type:"button",className:"sc-temp-x",title:R("tempRehideTitle"),"aria-label":R("tempRehideTitle"),onClick:W=>{W.stopPropagation(),P.current.onRehideTempDate(n)}},"\xD7")):null),x.default.createElement("div",{className:"sc-tp-day-right-meta"},x.default.createElement("span",{className:"sc-tp-day-collapsed-tag"},R("tpDayCollapsedTag")),x.default.createElement("span",{className:"sc-tp-day-stat"},Y.netMinutes>0?Ue(Y.netMinutes,a):"0m"," \xB7"," ",R("tpDayBlocksCount",{count:o.length})))),x.default.createElement("div",{ref:j,className:"sc-tp-day-right",onMouseMove:J,onMouseLeave:Z,onClick:Pe},o.filter(W=>W.endMin>c.startMinBound&&W.startMin<c.endMinBound).map(W=>{let v=r.get(W.workspaceId)||{id:W.workspaceId,path:W.workspacePath},V=nt(v,i,l),ce=Math.max(c.startMinBound,W.startMin),Ie=Math.min(c.endMinBound,W.endMin),Le=(ce-c.startMinBound)/c.totalMin*100,pt=Math.max(.8,(Ie-ce)/c.totalMin*100);return x.default.createElement("span",{key:W.id,className:"sc-tp-day-summary-seg",style:{left:`${Le}%`,width:`${pt}%`,"--sc-ev-bar":V.barCss}})}),F.map(W=>x.default.createElement("span",{key:`${W.startMin}-${W.endMin}`,className:"sc-tp-day-dur-lbl",style:{left:`calc(${W.endPct}% + 6px)`}},Ue(W.durationMin,a))),y&&c.showNowLine?x.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${c.nowPct}%`}}):null,x.default.createElement("div",{ref:ee,className:"sc-tp-scrub-line"}))),f?null:o.length===0?x.default.createElement("div",{className:"sc-tp-row is-empty","data-sc-tp-flip":`empty:${n}`},x.default.createElement("div",{className:"sc-tp-cell-left is-empty"},R(L?"agendaNoMatch":"tpDayEmpty")),x.default.createElement("div",{className:"sc-tp-cell-right"},y&&c.showNowLine?x.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${c.nowPct}%`}}):null)):o.map(W=>{let v=r.get(W.workspaceId)||{id:W.workspaceId,path:W.workspacePath},V=nt(v,i,l),ce=(W.messages||[]).length>=2,Ie=!!(ce&&L&&(W.messages||[]).some(Ke=>xt(Ke,L))),Le=ce&&(!!_[W.id]||Ie&&!B[W.id]),pt=W.id===O&&(!ce||I===0),Te=W.id===O?I:0;return x.default.createElement(ia,{key:W.id,block:W,locale:a,barCss:V.barCss,bgCss:V.bgCss,textCss:V.textCss,axis:c,isToday:y,isExpanded:Le,showMessageBadge:T,trimmedQuery:L,isParentSelected:pt,selectedMsgForBlock:Te,hasOpenOverlay:A,scrubHighlights:N,actionsRef:P})}))},la);function Fo(e){let{locale:t,theme:n,visibleDates:o,blocksByDay:a,wsById:l,wsColorMap:r,todayIso:i,focusedDate:h,startHour:g,endHour:f,showNight:b,showNowLine:c,nowMinutes:T,isWeekSpan:L,hiddenWeekdaySet:O,tempRevealedSet:I,showMessageBadge:A,trimmedQuery:_,selectedBlockId:B,selectedMsgIndex:N,hasOpenOverlay:P,collapsedDays:R,expandedBlocks:j,searchCollapsedBlocks:ee,scrubHighlights:te,tableWidth:G,stageWidth:y,scrollTarget:k,stageRef:U,scrubTipRef:Y,gridAnimCls:F,onGridAnimEnd:Z,onScrollCanvas:J,onProgrammaticScroll:Pe,onSuppressStageClick:K,onDismissOverlays:W,onCommitTableWidth:v,onToggleDayCollapse:V,onCollapseDayFromEmptyTrack:ce,onToggleBlockExpand:Ie,onCollapseBlockFromEmptyTrack:Le,onBatchToggleBlocks:pt,onScrubClickHits:Te,onRehideTempDate:Ke,onOpenBlockDetail:ue,onOpenSessionChat:pe,onEnterMsgTooltip:gt,onMoveMsgTooltip:st,onClearMsgTooltip:de}=e,_t=e.now||Date.now,Ee=x.default.useMemo(()=>He(t),[t]),ot=x.default.useRef(null),xe=x.default.useRef(null),m=x.default.useRef(null),$=x.default.useRef(null),ae=x.default.useRef([]),be=x.default.useRef(null),we=x.default.useRef(null),rt=x.default.useRef(0),ve=x.default.useRef(""),[fe,ke]=x.default.useState(0),re=Math.max(1,f-g),Ve=g*60,Ge=f*60,_e=re*60,Et=(T-Ve)/_e*100,Yt=x.default.useMemo(()=>({hrs:re,startMinBound:Ve,endMinBound:Ge,totalMin:_e,showNowLine:c,nowPct:Et,headGridStyle:{gridTemplateColumns:`repeat(${re}, minmax(0, 1fr))`}}),[re,Ve,Ge,_e,c,Et]),wt=ra(G,y,fe),Ye=x.default.useCallback(E=>{we.current=Lo(xe.current,ot.current,E,ae.current,m.current,be)},[]);x.default.useEffect(()=>{let E=xe.current;if(!E||typeof window>"u")return;let ie=()=>{let se=Math.round(E.clientWidth||0);se>0&&ke(Ce=>Ce===se?Ce:se)};if(ie(),typeof ResizeObserver=="function"){let se=new ResizeObserver(ie);return se.observe(E),()=>se.disconnect()}return window.addEventListener("resize",ie),()=>window.removeEventListener("resize",ie)},[]),x.default.useEffect(()=>()=>{$.current&&$.current(),Ft(ae.current),Gt(m.current,be);let E=Y.current;E&&E.classList.remove("is-show")},[Y]),Oo(()=>{we.current=null,Ft(ae.current),Gt(m.current,be)},[o,g,f,_]),Oo(()=>{let E=xe.current,ie=ot.current,se=m.current;if(!E)return;let Ce=0,it=1;if(k&&k.seq&&k.seq!==rt.current){rt.current=k.seq,Ft(ae.current);let Be=null;if(k.blockId&&k.msgIdx&&k.msgIdx>0&&(Be=E.querySelector(`[data-sc-tp-msg-bid="${As(k.blockId)}"][data-sc-tp-msg-idx="${k.msgIdx}"]`)),!Be&&k.blockId&&(Be=E.querySelector(`[data-sc-tp-blk-row="${As(k.blockId)}"]`)),!Be&&k.dayIso&&(Be=E.querySelector(`[data-sc-tp-day="${As(k.dayIso)}"] > .sc-tp-day-head`)),Be&&typeof Be.getBoundingClientRect=="function"){let bt=E.getBoundingClientRect(),qe=Be.getBoundingClientRect(),Oe=bt.height||E.clientHeight||600,Xe=Math.max(0,(E.scrollHeight||0)-(E.clientHeight||Oe)),$e=E.scrollTop||0,De=Do({currentScrollTop:$e,targetRelTop:qe.top-bt.top,targetHeight:qe.height||Be.offsetHeight||33,viewportHeight:Oe,stickyHeadH:34,maxScrollTop:Xe});De!==null&&(Pe(320),E.scrollTop=De,Ce=Math.abs(De-$e),it=De>=$e?1:-1)}}let Ne=we.current;Ne?(we.current=null,Wo(E,ie,se,Ne,ae.current,be)):Ce>=24&&Ho(E,it,ae.current)},[R,j,ee,k,Pe]);let Rt=x.default.useCallback(()=>{ve.current="";let E=Y.current;E&&E.classList.remove("is-show")},[Y]),Xt=x.default.useCallback((E,ie,se,Ce,it="")=>{let Ne=Y.current;if(!Ne||se.length===0){Rt();return}let Be=he(ie),bt=`${E}|${it}|${Be}|${se.map(lt=>`${lt.block.id}#${lt.msgIdx}:${lt.viaGap?1:0}`).join(",")}`;if(bt!==ve.current){ve.current=bt;let lt=document.createDocumentFragment(),Zt=document.createElement("div");Zt.className="sc-scrub-tip-head";let en=document.createElement("span");en.textContent=it?`${it} \xB7 ${Be}`:`${E} ${It(E,t)} \xB7 ${Be}`;let ht=document.createElement("span");ht.className="sc-scrub-tip-cnt",ht.textContent=Ee("tpScrubActiveMsgs",{count:se.length}),Zt.append(en,ht),lt.appendChild(Zt);let Re=document.createElement("div");Re.className="sc-scrub-tip-list";for(let ze of se){let St=l.get(ze.block.workspaceId)||{id:ze.block.workspaceId,path:ze.block.workspacePath},Je=nt(St,r,n),me=document.createElement("div");me.className="sc-scrub-tip-item";let Mt=document.createElement("span");Mt.className="sc-scrub-tip-dot",Mt.style.background=Je.barCss;let je=document.createElement("div");je.className="sc-scrub-tip-body";let Tt=document.createElement("div");Tt.className="sc-scrub-tip-meta";let Q=document.createElement("span");Q.className="sc-scrub-tip-ws",Q.style.color=Je.textCss,Q.textContent=ze.block.workspaceName;let gn=document.createElement("span");if(gn.textContent=`#${ze.msgIdx} \xB7 ${he(ze.msg.startMin)}\u2013${he(Math.max(ze.msg.endMin||ze.msg.startMin+5,ze.msg.startMin+1))}`,Tt.append(Q,gn),ze.viaGap){let Ze=document.createElement("span");Ze.className="sc-scrub-tip-gap",Ze.textContent=Ee("tpScrubGapTag"),Tt.appendChild(Ze)}let Ct=document.createElement("div");Ct.className="sc-scrub-tip-title",Ct.textContent=ze.msg.userPreview||ze.block.title,je.append(Tt,Ct),me.append(Mt,je),Re.appendChild(me)}lt.appendChild(Re);let tn=document.createElement("div");tn.className="sc-scrub-tip-hint",tn.textContent=se.length>1?Ee("tpScrubHintMulti",{count:se.length}):Ee("tpScrubHintSingle"),lt.appendChild(tn),Ne.replaceChildren(lt)}Ne.classList.add("is-show");let qe=U.current?.getBoundingClientRect()||{left:0,top:0,width:window.innerWidth||1e3,height:window.innerHeight||680},Oe=Ne.offsetWidth||320,Xe=Ne.offsetHeight||120,$e=Ce.clientX-qe.left,De=Ce.clientY-qe.top,kt=$e+14;kt+Oe>qe.width-10&&(kt=Math.max(10,$e-Oe-14));let Qe=De+14;Qe+Xe>qe.height-10&&(Qe=Math.max(10,De-Xe-12)),Ne.style.left=`${Math.round(kt)}px`,Ne.style.top=`${Math.round(Qe)}px`},[Rt,t,Y,U,Ee,n,l,r]),Ae=(E,ie)=>{Ye({mode:ie?"expand":"collapse",anchorKey:`day:${E}`,veilTarget:ie?null:{kind:"day",id:E}}),V(E)},dn=E=>{Ye({mode:"collapse",anchorKey:`day:${E}`,veilTarget:{kind:"day",id:E}}),ce(E)},un=(E,ie)=>{Ye({mode:ie?"collapse":"expand",anchorKey:`blk:${E.id}`,veilTarget:ie?{kind:"block",id:E.id}:null}),Ie(E,ie)},Qt=E=>{Ye({mode:"collapse",anchorKey:`blk:${E.id}`,veilTarget:{kind:"block",id:E.id}}),Le(E)},Jt=(E,ie)=>{Ye({mode:"expand",anchorKey:`day:${E}`,veilTarget:null}),Te(E,ie)},At=x.default.useRef({showScrubTip:Xt,hideScrubTip:Rt,onDismissOverlays:W,onToggleDayCollapse:Ae,onCollapseDayFromEmptyTrack:dn,onToggleBlockExpand:un,onCollapseBlockFromEmptyTrack:Qt,onScrubClickHits:Jt,onRehideTempDate:Ke,onOpenBlockDetail:ue,onOpenSessionChat:pe,onEnterMsgTooltip:gt,onMoveMsgTooltip:st,onClearMsgTooltip:de,nowFn:_t});At.current={showScrubTip:Xt,hideScrubTip:Rt,onDismissOverlays:W,onToggleDayCollapse:Ae,onCollapseDayFromEmptyTrack:dn,onToggleBlockExpand:un,onCollapseBlockFromEmptyTrack:Qt,onScrubClickHits:Jt,onRehideTempDate:Ke,onOpenBlockDetail:ue,onOpenSessionChat:pe,onEnterMsgTooltip:gt,onMoveMsgTooltip:st,onClearMsgTooltip:de,nowFn:_t};let at=[],pn=0;for(let E of o){let ie=a.get(E)||[];for(let se of ie)if((se.messages||[]).length>=2){at.push(se.id);let Ce=!!(_&&(se.messages||[]).some(Ne=>xt(Ne,_)));(!!j[se.id]||Ce&&!ee[se.id])&&(pn+=1)}}let Bt=at.length>0&&pn===at.length,In=E=>{if(E.button!==0)return;E.preventDefault(),E.stopPropagation(),$.current&&$.current(),Ft(ae.current),Gt(m.current,be);let ie=ot.current,se=xe.current,Ce=E.currentTarget;if(!ie||!se)return;Ce.classList.add("is-dragging");let it=E.clientX,Ne=wt,Be=se.clientWidth||fe||y||1e3,bt=Math.min(Qn,Math.max(cn,Math.floor(Be*.55))),qe=Ne,Oe=!1,Xe=kt=>{let Qe=kt.clientX-it;!Oe&&Math.abs(Qe)>2&&(Oe=!0),qe=Math.max(cn,Math.min(bt,Math.round(Ne+Qe))),ie.style.setProperty("--sc-tp-cols",`${qe}px minmax(0, 1fr)`)},$e=()=>{Ce.classList.remove("is-dragging"),window.removeEventListener("pointermove",Xe),window.removeEventListener("pointerup",De),window.removeEventListener("pointercancel",De),window.removeEventListener("blur",De),$.current===$e&&($.current=null)},De=()=>{Oe&&(K(220),v(qe)),$e()};$.current=$e,window.addEventListener("pointermove",Xe),window.addEventListener("pointerup",De),window.addEventListener("pointercancel",De),window.addEventListener("blur",De)},En=x.default.useMemo(()=>Array.from({length:re},(E,ie)=>{let se=g+ie,Ce=!b||se%2===0;return x.default.createElement("div",{key:se,className:"sc-tp-hcell"},Ce?`${String(se).padStart(2,"0")}${b?"":":00"}`:"")}),[re,g,b]);return x.default.createElement("div",{ref:ot,className:"sc-tp-shell",style:{"--sc-tp-cols":`${wt}px minmax(0, 1fr)`,"--sc-tp-hrs":String(re)}},x.default.createElement("div",{ref:xe,className:"sc-tp-scroll",onScroll:()=>{Gt(m.current,be),Rt(),J()}},x.default.createElement("div",{className:"sc-tp-head"},x.default.createElement("div",{className:"sc-tp-th-left"},x.default.createElement("span",{className:"sc-tp-th-label"},Ee("tpHeaderTitle")),at.length>0?x.default.createElement("button",{type:"button",className:`sc-tp-batch-btn${Bt?" on":""}`,onClick:E=>{E.stopPropagation(),Ye({mode:Bt?"collapse-all":"expand-all"}),pt(!Bt,at)}},Ee(Bt?"tpCollapseAllMsgs":"tpExpandAllMsgs")):null,x.default.createElement("div",{className:"sc-tp-resize-handle",title:Ee("tpResizeTitle"),onPointerDown:In,onClick:E=>E.stopPropagation()})),x.default.createElement("div",{className:"sc-tp-th-hours",style:Yt.headGridStyle},En,c?x.default.createElement("div",{className:"sc-tp-now-head",style:{left:`${Et}%`}},he(T)):null)),x.default.createElement("div",{className:`sc-tp-body${F?` ${F}`:""}`,onAnimationEnd:E=>{E.target===E.currentTarget&&Z()}},o.map(E=>{let ie=Se(E).getDay(),se=L&&O.has(ie)&&I.has(E),Ce=a.get(E)||[];return x.default.createElement(ca,{key:E,iso:E,dayBlocks:Ce,locale:t,theme:n,wsById:l,wsColorMap:r,todayIso:i,isFocused:E===h,isCollapsed:!!R[E],isTempRevealed:se,axis:Yt,showMessageBadge:A,trimmedQuery:_,selectedBlockId:B,selectedMsgIndex:N,hasOpenOverlay:P,expandedBlocks:j,searchCollapsedBlocks:ee,scrubHighlights:te,actionsRef:At})}))),x.default.createElement("div",{ref:m,className:"sc-tp-veil-layer","aria-hidden":"true"}))}var D=Ot(Ht("react"),1);function Zn(e){let{rpc:t,locale:n,onSettingsChanged:o}=e,a=Xn(),l=e.theme||a,r=D.default.useMemo(()=>He(n),[n]),[i,h]=D.default.useState(!0),[g,f]=D.default.useState(!1),[b,c]=D.default.useState(!1),[T,L]=D.default.useState(""),[O,I]=D.default.useState(""),[A,_]=D.default.useState(""),[B,N]=D.default.useState(""),[P,R]=D.default.useState({hiddenWorkspaceIds:[],hiddenPathPrefixes:[],hiddenTitleKeywords:[],hideInternalByDefault:!0}),[j,ee]=D.default.useState([]),[te,G]=D.default.useState(null),y=D.default.useRef(!0),k=D.default.useRef(!1);D.default.useEffect(()=>(y.current=!0,()=>{y.current=!1}),[]);let U=D.default.useCallback(()=>{h(!0),I(""),t("settingsGet",{}).then(v=>{y.current&&(h(!1),v&&v.ok?(R(v.settings),ee(Array.isArray(v.knownWorkspaces)?v.knownWorkspaces:[]),G(v.cacheStats||null)):I(v?.error||"Failed to load settings"))}).catch(v=>{y.current&&(h(!1),I(String(v?.message||v)))})},[t]);D.default.useEffect(()=>{U()},[U]);let Y=v=>{k.current||(k.current=!0,f(!0),I(""),L(""),R(v),t("settingsSave",{settings:v}).then(V=>{k.current=!1,y.current&&(f(!1),V&&V.ok?(R(V.settings),ee(Array.isArray(V.knownWorkspaces)?V.knownWorkspaces:[]),G(V.cacheStats||null),L(r("settingsSaved")),o&&o()):I(V?.error||"Failed to save settings"))}).catch(V=>{k.current=!1,y.current&&(f(!1),I(String(V?.message||V)))}))},F=v=>{if(k.current)return;let V=new Set(P.hiddenWorkspaceIds);V.has(v)?V.delete(v):V.add(v),Y({...P,hiddenWorkspaceIds:Array.from(V)})},Z=()=>{if(k.current)return;let v=A.trim();v&&(_(""),Y({...P,hiddenPathPrefixes:[...P.hiddenPathPrefixes,v]}))},J=v=>{k.current||Y({...P,hiddenPathPrefixes:P.hiddenPathPrefixes.filter(V=>V!==v)})},Pe=()=>{if(k.current)return;let v=B.trim();v&&(N(""),Y({...P,hiddenTitleKeywords:[...P.hiddenTitleKeywords||[],v]}))},K=v=>{k.current||Y({...P,hiddenTitleKeywords:(P.hiddenTitleKeywords||[]).filter(V=>V!==v)})},W=()=>{c(!0),I(""),L(""),t("cacheReset",{}).then(v=>{y.current&&(c(!1),v&&v.ok?(v.cacheStats&&G(v.cacheStats),L(r("settingsRebuildDone")),o&&o()):I(v?.error||"Cache reset failed"))}).catch(v=>{y.current&&(c(!1),I(String(v?.message||v)))})};return D.default.createElement("div",{className:"sc-settings-root","data-sc-theme":l},D.default.createElement("p",{className:"sc-settings-desc"},r("settingsSubtitle")),O?D.default.createElement("div",{className:"sc-err-bar"},O):null,T?D.default.createElement("div",{className:"sc-settings-status"},T):null,D.default.createElement("div",{className:"sc-settings-section"},D.default.createElement("div",{className:"sc-settings-sec-title"},r("settingsKnownTitle")),i?D.default.createElement("div",{className:"sc-settings-desc"},r("syncBannerLoading")):j.length===0?D.default.createElement("div",{className:"sc-settings-desc"},r("settingsNoKnownWorkspaces")):D.default.createElement("div",{className:"sc-settings-ws-list"},j.map(v=>{let V=P.hiddenWorkspaceIds.includes(v.id);return D.default.createElement("label",{key:v.id,className:"sc-settings-ws-item"},D.default.createElement("input",{type:"checkbox",checked:V,disabled:g,onChange:()=>F(v.id)}),D.default.createElement("div",{className:"sc-settings-ws-info"},D.default.createElement("div",{className:"sc-settings-ws-name"},D.default.createElement("span",null,v.name),v.isInternal?D.default.createElement("span",{className:"sc-badge"},r("internalBadge")):null,v.hiddenByPrefix?D.default.createElement("span",{className:"sc-badge is-warn"},r("settingsHiddenByPrefixTag")):null),v.path?D.default.createElement("div",{className:"sc-settings-ws-path"},v.path):null))}))),D.default.createElement("div",{className:"sc-settings-section"},D.default.createElement("div",{className:"sc-settings-sec-title"},r("settingsPrefixTitle")),D.default.createElement("div",{className:"sc-settings-desc"},r("settingsPrefixDesc")),D.default.createElement("div",{className:"sc-prefix-form"},D.default.createElement("input",{type:"text",className:"sc-input",placeholder:r("settingsPrefixPlaceholder"),value:A,onChange:v=>_(v.target.value),onKeyDown:v=>{v.key==="Enter"&&(v.preventDefault(),Z())}}),D.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:g||!A.trim(),onClick:Z},ne("plus",13),D.default.createElement("span",null,r("settingsAddPrefix")))),P.hiddenPathPrefixes.length===0?D.default.createElement("div",{className:"sc-settings-desc"},r("settingsNoPrefixes")):D.default.createElement("div",{className:"sc-prefix-list"},P.hiddenPathPrefixes.map(v=>D.default.createElement("div",{key:v,className:"sc-prefix-row"},D.default.createElement("span",null,v),D.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:g,onClick:()=>J(v)},ne("trash",11),D.default.createElement("span",null,r("settingsRemovePrefix"))))))),D.default.createElement("div",{className:"sc-settings-section"},D.default.createElement("div",{className:"sc-settings-sec-title"},r("settingsKeywordTitle")),D.default.createElement("div",{className:"sc-settings-desc"},r("settingsKeywordDesc")),D.default.createElement("div",{className:"sc-prefix-form"},D.default.createElement("input",{type:"text",className:"sc-input",placeholder:r("settingsKeywordPlaceholder"),value:B,onChange:v=>N(v.target.value),onKeyDown:v=>{v.key==="Enter"&&(v.preventDefault(),Pe())}}),D.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:g||!B.trim(),onClick:Pe},ne("plus",13),D.default.createElement("span",null,r("settingsAddKeyword")))),(P.hiddenTitleKeywords||[]).length===0?D.default.createElement("div",{className:"sc-settings-desc"},r("settingsNoKeywords")):D.default.createElement("div",{className:"sc-prefix-list"},(P.hiddenTitleKeywords||[]).map(v=>D.default.createElement("div",{key:v,className:"sc-prefix-row"},D.default.createElement("span",null,v),D.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:g,onClick:()=>K(v)},ne("trash",11),D.default.createElement("span",null,r("settingsRemovePrefix"))))))),D.default.createElement("div",{className:"sc-settings-section"},D.default.createElement("div",{className:"sc-settings-sec-title"},r("settingsInternalTitle")),D.default.createElement("label",{className:"sc-opts-check"},D.default.createElement("span",null,r("settingsInternalToggle")),D.default.createElement("input",{type:"checkbox",checked:P.hideInternalByDefault,disabled:g,onChange:()=>Y({...P,hideInternalByDefault:!P.hideInternalByDefault})}))),D.default.createElement("div",{className:"sc-settings-section"},D.default.createElement("div",{className:"sc-settings-sec-title"},r("settingsCacheTitle")),D.default.createElement("div",{className:"sc-settings-desc"},te?r("settingsCacheMeta",{sessions:te.sessionCount,turns:te.turnCount,size:so(te.dbBytes)}):"\u2014"),te?.dbPath?D.default.createElement("div",{className:"sc-settings-ws-path"},te.dbPath):null,D.default.createElement("div",null,D.default.createElement("button",{type:"button",className:"sc-btn sc-btn-danger",disabled:b,onClick:W},ne("refresh",13),D.default.createElement("span",null,r(b?"settingsRebuildingCache":"settingsRebuildCache"))))))}var da=480,ua=1200,pa=15e3,_o=150,ga=1200,ha=40,fa=500,ma=1500,ba=380,va=760;function ya(){let e=-new Date().getTimezoneOffset(),t=e>=0?"+":"-",n=Math.floor(Math.abs(e)/60);return`GMT${t}${n}`}function Ro(e){if(!e||typeof Element>"u"||!(e instanceof Element))return!1;let t=e.tagName?e.tagName.toUpperCase():"";return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable?!0:!!(e.closest&&e.closest('[contenteditable="true"]'))}function xa(e){if(typeof document>"u")return!1;let t=document.querySelectorAll('[role="dialog"], [aria-modal="true"]');for(let n of t)if(!e||!e.contains(n))return!0;return!1}function Nn(e){let t=/^(\d{4})-(\d{2})-\d{2}$/.exec(String(e||""));if(!t){let n=new Date;return{year:n.getFullYear(),month0:n.getMonth()}}return{year:Number(t[1]),month0:Number(t[2])-1}}function Ko(e){let{ctx:t,rpc:n,locale:o,externalRefreshSeq:a=0,onSettingsChanged:l}=e,r=e.now||Date.now,i=d.default.useMemo(()=>He(o),[o]),h=d.default.useRef(null),g=Xn(h),f=kn(r()),b=Nn(f),[c,T]=d.default.useState(()=>Ao(typeof window<"u"?window.localStorage:null)),[L,O]=d.default.useState(f),[I,A]=d.default.useState(f),[_,B]=d.default.useState([]),[N,P]=d.default.useState(b.year),[R,j]=d.default.useState(b.month0),[ee,te]=d.default.useState(""),[G,y]=d.default.useState(""),[k,U]=d.default.useState(!1),[Y,F]=d.default.useState(!1),[Z,J]=d.default.useState(""),[Pe,K]=d.default.useState(260),[W,v]=d.default.useState(!1),[V,ce]=d.default.useState({}),[Ie,Le]=d.default.useState({}),[pt,Te]=d.default.useState({}),[Ke,ue]=d.default.useState({}),pe=d.default.useCallback(()=>ue(s=>Object.keys(s).length>0?{}:s),[]),[gt,st]=d.default.useState(null),[de,_t]=d.default.useState(""),[Ee,ot]=d.default.useState({}),[xe,m]=d.default.useState(null),[$,ae]=d.default.useState(0),[be,we]=d.default.useState({dir:"",seq:0}),[rt,ve]=d.default.useState({dir:"",seq:0}),[fe,ke]=d.default.useState(""),[re,Ve]=d.default.useState(0),[Ge,_e]=d.default.useState(null),[Et,Yt]=d.default.useState(!1),[wt,Ye]=d.default.useState({blockId:"",data:null,loading:!1,error:""}),[Rt,Xt]=d.default.useState(0),[Ae,dn]=d.default.useState({ok:!0,available:!0,partial:!1,syncedCount:0,totalCandidates:0,revision:0,workspaces:[],blocks:[],monthPips:{}}),[un,Qt]=d.default.useState(!1),[Jt,At]=d.default.useState(""),at=d.default.useRef(null),pn=d.default.useRef(null),Bt=d.default.useRef(null),In=d.default.useRef(null),En=d.default.useRef(null),E=d.default.useRef(null),ie=d.default.useRef(null),se=d.default.useRef(null),Ce=d.default.useRef(null),it=d.default.useRef(null),Ne=d.default.useRef({left:0,top:0}),Be=d.default.useRef(null),bt=d.default.useRef(0),qe=d.default.useRef(null),Oe=d.default.useRef(0),Xe=d.default.useRef(!1),$e=d.default.useRef(0),De=d.default.useRef(null),kt=d.default.useRef(!1),Qe=d.default.useRef({id:"",msgIndex:0,ts:0}),lt=d.default.useRef(void 0),Zt=d.default.useRef(0),en=d.default.useRef(0),ht=d.default.useRef({iso:f,subOffset:0,guardMs:240}),Re=d.default.useRef({iso:f,subOffset:0,monthKey:`${b.year}-${b.month0}`,settleOnNextLayout:!1}),tn=d.default.useRef(""),ze=d.default.useRef(0),St=d.default.useRef(null),Je=d.default.useRef(null),me=d.default.useCallback(s=>{T(u=>Bo(typeof window<"u"?window.localStorage:null,{...u,...s}))},[]),Mt=()=>at.current&&typeof at.current.getBoundingClientRect=="function"?at.current.getBoundingClientRect():{left:0,top:0,width:1e3,height:680},je=d.default.useMemo(()=>new Set(c.hiddenWeekdays),[c.hiddenWeekdays]),Tt=d.default.useMemo(()=>new Set(_),[_]),Q=d.default.useMemo(()=>an(L,c.span,f,{hiddenWeekdays:c.hiddenWeekdays,tempRevealedDates:_}),[L,c.span,f,c.hiddenWeekdays,_]),gn=Q.join(","),Ct=d.default.useCallback(s=>{bt.current+=1,st({...s,seq:bt.current})},[]),Ze=d.default.useMemo(()=>mo(Q,N,R),[gn,N,R]),Uo=`${Ze.rangeStartMs}:${Ze.rangeEndMs}:${Ze.monthStartMs}:${Ze.monthEndMs}:${Ze.tzOffsetMin}`,Bs=d.default.useRef(Ze);Bs.current=Ze;let ns=d.default.useRef({visibleStartMs:Ze.rangeStartMs,visibleEndMs:Ze.rangeEndMs});if(Q.length>0){let s=Se(Q[0]),u=Se(Q[Q.length-1]);ns.current={visibleStartMs:s.getTime(),visibleEndMs:new Date(u.getFullYear(),u.getMonth(),u.getDate()+1).getTime()-1}}let hn=d.default.useMemo(()=>{let s={};for(let u of c.hiddenWorkspaceIds)u&&(s[u]=!1);return s},[c.hiddenWorkspaceIds]),nn=c.sideCollapsed===null?$>0&&$<va:c.sideCollapsed===!0;Gn(In,En,c.span,o),Gn(E,ie,c.sideTab,`${nn?"c":"o"}:${o}`),Gn(se,Ce,String(c.gapMinutes),`${k?"open":"closed"}:${o}`);let Dt=s=>{s&&we(u=>({dir:s,seq:u.seq+1}))},An=s=>{s&&ve(u=>({dir:s,seq:u.seq+1}))},Fe=d.default.useCallback(()=>{$e.current+=1,ke(""),Ve(0),De.current=null,_e(null),Yt(!1),m(null),Ye({blockId:"",data:null,loading:!1,error:""}),Qe.current={id:"",msgIndex:0,ts:0}},[]);d.default.useEffect(()=>{ot(s=>Object.keys(s).length>0?{}:s),m(null)},[gn,c.span]),d.default.useEffect(()=>{Te(s=>Object.keys(s).length>0?{}:s)},[G]),d.default.useEffect(()=>()=>{St.current&&St.current(),Je.current&&clearTimeout(Je.current)},[]),d.default.useEffect(()=>{let s=at.current;if(!s||typeof window>"u")return;let u=()=>{let p=Math.round(s.clientWidth||0);p>0&&ae(w=>w===p?w:p)};if(u(),typeof ResizeObserver=="function"){let p=new ResizeObserver(u);return p.observe(s),()=>p.disconnect()}return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]),d.default.useEffect(()=>{let s=!1,u=0,p=-1,w=Bs.current,q=!0,C=()=>{if(s)return;Je.current&&(clearTimeout(Je.current),Je.current=null);let oe=Oe.current+1;Oe.current=oe,Xe.current=!0;let ge=q?fa:ma;q=!1,Qt(!0),n("schedule",{rangeStartMs:w.rangeStartMs,rangeEndMs:w.rangeEndMs,monthStartMs:w.monthStartMs,monthEndMs:w.monthEndMs,visibleStartMs:ns.current.visibleStartMs,visibleEndMs:ns.current.visibleEndMs,tzOffsetMin:w.tzOffsetMin,gapMinutes:c.gapMinutes,includeArchived:c.includeArchived,hideShortBlocks:c.hideShortBlocks,includeSidechat:c.includeSidechat,includeSubagent:c.includeSubagent,includeInternal:c.includeInternal,budgetMs:ge}).then(z=>{if(oe===Oe.current&&(Xe.current=!1),!(s||oe!==Oe.current)&&(Qt(!1),At(""),z&&typeof z=="object")){z.partial!==!0&&Re.current&&(Re.current={...Re.current,settleOnNextLayout:!0}),typeof z.hideInternalByDefault=="boolean"&&lt.current!==void 0&&lt.current!==z.hideInternalByDefault&&me({includeInternal:null}),typeof z.hideInternalByDefault=="boolean"&&(lt.current=z.hideInternalByDefault),dn(z);let dt=Number(z.syncedCount)||0;if(z.partial===!0&&u<ha){let ye=_o;dt>p?(p=dt,u=0):(u+=1,ye=Math.min(ga,_o*(u+1))),Je.current=setTimeout(()=>{Je.current=null,C()},ye)}}}).catch(z=>{oe===Oe.current&&(Xe.current=!1),!s&&oe===Oe.current&&(Qt(!1),At(String(z?.message||z||"Load failed").slice(0,160)))})};C();let X=setInterval(()=>{typeof document<"u"&&document.hidden||Xe.current||C()},pa);return()=>{s=!0,Xe.current=!1,Je.current&&(clearTimeout(Je.current),Je.current=null),clearInterval(X)}},[n,Uo,c.gapMinutes,c.includeArchived,c.hideShortBlocks,c.includeSidechat,c.includeSubagent,c.includeInternal,a,Rt]);let Ds=ro(t),Ls=d.default.useCallback(()=>{ms(t)},[t]);d.default.useEffect(()=>{let s=u=>{if(u.key!=="Escape"||u.defaultPrevented||u.isComposing)return;if(W){v(!1);return}if(k||Y||Z){U(!1),F(!1),J("");return}if(fe){Fe();return}if(Object.keys(Ke).length>0){ue({});return}let p=typeof document<"u"?document.activeElement:null;Ro(u.target)||Ro(p)||xa(h.current)||ms(t)&&u.preventDefault()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[t,W,k,Y,Z,fe,Ke,Fe]);let Bn=(s,u={})=>{let p=Bt.current;if(!p)return!1;let w=p.querySelector(`[data-sc-date="${s}"]`);return w?(Zt.current=r()+(u.guardMs??240),p.scrollTop=Math.max(0,w.offsetTop+Math.max(0,Number(u.subOffset)||0)),!0):!1},ss=(s,u={})=>{let p=u.subOffset??0,w=u.guardMs??240;if(ht.current={iso:s,subOffset:p,guardMs:w},u.willChangeMonth){let q=Nn(s);Re.current={iso:s,subOffset:p,monthKey:`${q.year}-${q.month0}`,settleOnNextLayout:!1}}else Re.current=null;!u.willChangeMonth&&Bn(s,{subOffset:p,guardMs:w})&&(ht.current=null)},Ws=s=>{let u=N*12+R+s,p=Math.floor(u/12),w=(u%12+12)%12,q=b.year===p&&b.month0===w?f:`${p}-${String(w+1).padStart(2,"0")}-01`;ht.current={iso:q,subOffset:0,guardMs:250},Re.current={iso:q,subOffset:0,monthKey:`${p}-${w}`,settleOnNextLayout:!1},An(s>0?"next":"prev"),P(p),j(w)},Hs=(s,u={})=>{if(Fe(),ue({}),B(Un({current:_,anchorDate:L,targetIso:s,span:c.span,hiddenWeekdays:je,allowReveal:u.allowTempReveal!==!1})),Q.includes(s))u.fadeIfSameWindow&&Dt("fade");else{let X=Q[Q.length-1]||"";Dt(s>X?"next":"prev")}A(s),O(c.span==="3day"?Vt(s,f):s);let p=Nn(s),w=N*12+R,q=p.year*12+p.month0,C=q!==w;C&&An(q>w?"next":"prev"),P(p.year),j(p.month0),u.syncAgenda!==!1&&ss(s,{willChangeMonth:C}),c.layoutMode==="transposed"&&Ct({dayIso:s})},Os=s=>{let u=c.span==="day"?s:c.span==="week"?s*7:s*3,p=Ut(L,u),w=c.span==="3day"?Vt(p,f):p,q=an(w,c.span,f,{hiddenWeekdays:c.hiddenWeekdays}),C=s>0?q[0]:q[q.length-1];Fe(),ue({}),B([]),Dt(s>0?"next":"prev"),O(w),A(C);let X=Nn(C),oe=N*12+R,ge=X.year*12+X.month0,z=ge!==oe;z&&An(ge>oe?"next":"prev"),P(X.year),j(X.month0),ss(C,{willChangeMonth:z})},et=Array.isArray(Ae.blocks)?Ae.blocks:[],Dn=Array.isArray(Ae.workspaces)?Ae.workspaces:[],fn=d.default.useMemo(()=>new Map(Dn.map(s=>[s.id,s])),[Dn]),Lt=d.default.useMemo(()=>({visibleDates:Q,visibleWorkspaces:hn,includeArchived:c.includeArchived,hideShortBlocks:c.hideShortBlocks,query:G}),[Q,hn,c.includeArchived,c.hideShortBlocks,G]),Vo=d.default.useMemo(()=>bo(et,Lt),[et,Lt]),mn=d.default.useMemo(()=>ln(et,Lt),[et,Lt]),os=d.default.useMemo(()=>{let s=new Map;for(let u of Q)s.set(u,[]);for(let u of mn){let p=s.get(u.date);p&&p.push(u)}for(let u of s.values())u.sort((p,w)=>p.startMin-w.startMin||p.endMin-w.endMin);return s},[Q,mn]),Ln=d.default.useMemo(()=>Pt(mn),[mn]),Go=d.default.useMemo(()=>{let s=new Map;for(let p of ln(et,{...Lt,ignoreWorkspaceVisibility:!0})){let w=s.get(p.workspaceId)||[];w.push(p),s.set(p.workspaceId,w)}let u=new Map;for(let[p,w]of s.entries())u.set(p,Pt(w).netMinutes);return u},[et,Lt]),Yo=d.default.useMemo(()=>vo(et,{visibleWorkspaces:hn,includeArchived:c.includeArchived,hideShortBlocks:c.hideShortBlocks,query:G},fn),[et,hn,c.includeArchived,c.hideShortBlocks,G,fn]),sn=d.default.useMemo(()=>Ts(N,R,Q),[N,R,Q]),Xo=`${sn[0]||""}:${sn[sn.length-1]||""}`,Kt=d.default.useMemo(()=>ln(et,{...Lt,visibleDates:sn}),[et,Lt,sn]),$s=d.default.useMemo(()=>{let s=new Map;for(let u of Kt){let p=s.get(u.date)||[];p.push(u),s.set(u.date,p)}for(let u of s.values())u.sort((p,w)=>p.startMin-w.startMin||p.endMin-w.endMin);return s},[Kt]),rs=`${Xo}|${Ae.revision}|${Kt.length}|${c.agendaGranularity}`;(typeof window<"u"?d.default.useLayoutEffect:d.default.useEffect)(()=>{if(c.sideTab!=="agenda")return;let s=tn.current;tn.current=rs;let u=ht.current;if(u&&u.iso&&Bn(u.iso,u)){ht.current=null;return}let p=Re.current;p&&p.iso&&p.monthKey===`${N}-${R}`&&s!==rs&&Bn(p.iso,{subOffset:p.subOffset,guardMs:120})&&p.settleOnNextLayout&&(Re.current=null)},[rs,c.sideTab,N,R]);let zs=d.default.useRef("");d.default.useEffect(()=>{let s=G.trim();if(s&&s!==zs.current&&Kt.length>0){let u=Kt[Kt.length-1];u?.date&&ss(u.date,{willChangeMonth:!1})}zs.current=s},[G,Kt]);let Wn=De.current,tt=fe&&(et.find(s=>s.id===fe)||Wn&&et.find(s=>s.sessionId===Wn.sessionId&&s.endSeq>=Wn.startSeq&&s.startSeq<=Wn.endSeq))||null,ct=tt?tt.id:"",as=(s,u,p=null,w=0)=>{if(!s)return;J(""),F(!1);let q=r();if(Qe.current.id===s.id&&Qe.current.msgIndex===w&&q-Qe.current.ts<ba){Qe.current={id:"",msgIndex:0,ts:0},xn(t,s.sessionId);return}Qe.current={id:s.id,msgIndex:w,ts:q};let C=Mt(),X=p||(u&&u.currentTarget&&typeof u.currentTarget.getBoundingClientRect=="function"?u.currentTarget.getBoundingClientRect():{left:C.left+120,right:C.left+320,top:C.top+120,bottom:C.top+180}),oe=xo(X,C,p?null:u&&typeof u.clientX=="number"?u.clientX:null);De.current={sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq},ke(s.id),Ve(w),ue({}),_e(oe),Yt(!1),m(null);let ge=$e.current+1;$e.current=ge,Ye({blockId:s.id,data:null,loading:!0,error:""}),n("scheduleDetail",{sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq}).then(z=>{ge===$e.current&&(z&&z.ok?Ye({blockId:s.id,data:z,loading:!1,error:""}):Ye({blockId:s.id,data:null,loading:!1,error:z?.error||i("popoverLoadError")}))}).catch(z=>{ge===$e.current&&Ye({blockId:s.id,data:null,loading:!1,error:String(z?.message||z)})})},Qo=s=>{if(s.button!==0||!Ge)return;let u=s.target;if(u&&u.closest("button, input, a"))return;St.current&&St.current();let p=s.clientX,w=s.clientY,q=Ge.left,C=Ge.top,X=q,oe=C,ge=!1,z=Mt(),dt=Number(z.width)||1e3,ye=Number(z.height)||680,We=Wt=>{let $n=Wt.clientX-p,zn=Wt.clientY-w;!ge&&(Math.abs($n)>3||Math.abs(zn)>3)&&(ge=!0,Yt(!0)),X=Math.round(Math.max(8,Math.min(dt-120,q+$n))),oe=Math.round(Math.max(8,Math.min(ye-80,C+zn)));let vn=qe.current;vn&&(vn.style.left=`${X}px`,vn.style.top=`${oe}px`)},Nt=()=>{window.removeEventListener("pointermove",We),window.removeEventListener("pointerup",vt),window.removeEventListener("pointercancel",vt),window.removeEventListener("blur",vt),St.current===Nt&&(St.current=null)},vt=()=>{ge&&(ze.current=r()+260,_e(Wt=>Wt&&{...Wt,left:X,top:oe})),Nt()};St.current=Nt,window.addEventListener("pointermove",We),window.addEventListener("pointerup",vt),window.addEventListener("pointercancel",vt),window.addEventListener("blur",vt)},Jo=s=>{if(r()<Zt.current)return;Re.current=null;let u=s.currentTarget||Bt.current;if(!u)return;let p=u.querySelectorAll("[data-sc-date]"),w=u.scrollTop,q=w+4,C="",X=null;for(let ye=0;ye<p.length;ye+=1){let We=p[ye];if(We.offsetTop<=q)C=We.getAttribute("data-sc-date")||"",X=We;else break}if(!C)return;let oe=Nn(C),ge=oe.year!==N||oe.month0!==R;if(C===I&&!ge)return;ct&&Fe(),C!==I&&A(C);let z=Se(C).getDay(),dt=($s.get(C)||[]).length>0;if(c.span==="week"){let ye=on(L)===on(C),We=je.has(z),Nt=Un({current:_,anchorDate:L,targetIso:C,span:"week",hiddenWeekdays:je,allowReveal:dt});if(ye)Nt.length!==_.length&&B(Nt);else{let vt=Q[Q.length-1]||"";Dt(C>vt?"next":"prev"),O(C),B(Nt)}c.layoutMode==="transposed"&&(!We||dt||Tt.has(C))&&Ct({dayIso:C})}else{if(!Q.includes(C)){let ye=Q[Q.length-1]||"";Dt(C>ye?"next":"prev"),O(c.span==="3day"?Vt(C,f):C)}c.layoutMode==="transposed"&&Ct({dayIso:C})}if(ge){let ye=X?Math.max(0,w-X.offsetTop):0;ht.current={iso:C,subOffset:ye,guardMs:140},Re.current={iso:C,subOffset:ye,monthKey:`${oe.year}-${oe.month0}`,settleOnNextLayout:!1},An(oe.year*12+oe.month0>N*12+R?"next":"prev"),P(oe.year),j(oe.month0)}},Fs=()=>{xe&&m(null),!(r()<en.current)&&ct&&Fe()},is=s=>{if(B([]),ue({}),me({hiddenWeekdays:s}),c.span==="week"){let u=an(L,"week",f,{hiddenWeekdays:s});u.includes(I)||A(jn(I,u)),tt&&!u.includes(tt.date)&&Fe()}},_s=s=>{let u=_.filter(w=>w!==s);B(u);let p=an(L,c.span,f,{hiddenWeekdays:c.hiddenWeekdays,tempRevealedDates:u});I===s&&!p.includes(s)&&A(jn(s,p)),tt&&tt.date===s&&Fe()},Zo=d.default.useCallback((s=450)=>{en.current=r()+s},[r]),er=d.default.useCallback((s=220)=>{ze.current=r()+s},[r]),tr=()=>{k&&U(!1),Y&&F(!1),Z&&J(""),ct&&Fe()},nr=s=>{A(s),!V[s]&&tt&&tt.date===s&&Fe(),ce(p=>{let w={...p};return w[s]?delete w[s]:w[s]=!0,w})},sr=s=>{A(s),pe(),ce(u=>u[s]?u:{...u,[s]:!0})},Rs=(s,u)=>{A(s.date),pe(),Le(p=>{if(!p[s.id])return p;let w={...p};return delete w[s.id],w}),G.trim()&&Te(p=>p[s.id]?p:{...p,[s.id]:!0}),u&&ct===s.id&&re>0&&Fe()},or=(s,u)=>{if(u){Rs(s,!0);return}A(s.date),pe(),Le(p=>p[s.id]?p:{...p,[s.id]:!0}),Te(p=>{if(!p[s.id])return p;let w={...p};return delete w[s.id],w})},rr=s=>{Rs(s,!1)},ar=(s,u)=>{if(pe(),s)Te(p=>Object.keys(p).length>0?{}:p),Le(p=>{let w={...p};for(let q of u)w[q]=!0;return w});else{if(Le(p=>Object.keys(p).length>0?{}:p),G.trim()){let p={};for(let w of u)p[w]=!0;Te(p)}ct&&re>0&&u.includes(ct)&&Fe()}},ir=(s,u)=>{if(u.length===0)return;A(s),Fe(),ce(C=>{if(!C[s])return C;let X={...C};return delete X[s],X});let p={},w=[],q=null;for(let C of u)(C.block.messages||[]).length>=2?(w.push(C.block.id),p[zt(C.block.id,C.msgIdx)]=!0,q||(q={dayIso:s,blockId:C.block.id,msgIdx:C.msgIdx})):(p[zt(C.block.id,0)]=!0,q||(q={dayIso:s,blockId:C.block.id}));w.length>0&&(Le(C=>{let X={...C};for(let oe of w)X[oe]=!0;return X}),Te(C=>{let X=!1,oe={...C};for(let ge of w)oe[ge]&&(delete oe[ge],X=!0);return X?oe:C})),ue(p),q&&Ct(q)},Ks=(s,u,p)=>{let w=Cs(p.clientX,p.clientY,Mt());Ne.current=w,m({block:s,msg:u,left:w.left,top:w.top})},qs=s=>{let u=Cs(s.clientX,s.clientY,Mt());Ne.current=u;let p=it.current;p&&(p.style.left=`${u.left}px`,p.style.top=`${u.top}px`)},lr=s=>{m(null),ot(u=>{let p={...u};return p[s]?delete p[s]:p[s]=!0,p})},cr=s=>{m(null),ot(u=>u[s]?u:{...u,[s]:!0})},ls=(s,u)=>{Ye(p=>p.data&&p.data.session&&p.data.session.id===s?{...p,data:{...p.data,session:{...p.data.session,archived:u}}}:p),dn(p=>({...p,blocks:p.blocks.map(w=>w.sessionId===s?{...w,archived:u}:w)}))},js=(s,u)=>{ls(s,u),n(u?"sessionArchive":"sessionUnarchive",{sessionId:s}).then(p=>{p&&p.ok===!1&&(ls(s,!u),At(String(p.error||"Archive action failed").slice(0,160)))}).catch(p=>{ls(s,!u),At(String(p?.message||p||"Archive action failed").slice(0,160))}).finally(()=>Xt(p=>p+1))},dr=s=>js(s,!0),ur=s=>js(s,!1),pr=(s,u)=>{let p=yn(u,s.workspacePath);n("openPath",{path:p,sessionId:s.sessionId}).catch(()=>{})},gr=(s,u)=>{ao(t,{sessionId:s.sessionId,filePath:u,workspacePath:s.workspacePath,fallbackOpenPath:p=>n("openPath",{path:p,sessionId:s.sessionId})}).catch(()=>{})};if(Ae.available===!1)return d.default.createElement("div",{ref:h,className:"sc-root","data-sc-theme":g},d.default.createElement("div",{className:"sc-unavailable"},d.default.createElement("div",{className:"sc-unavailable-card"},d.default.createElement("div",{className:"sc-unavailable-title"},i("unavailableTitle")),d.default.createElement("div",{className:"sc-unavailable-desc"},i("unavailableDesc")),Ds?d.default.createElement("div",{className:"sc-unavailable-actions"},d.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:Ls},i("closePanelAction"))):null)));let Us=mn.filter(s=>s.startMin<da||s.endMin>ua),hr=!c.showNight&&Us.length>0,ft=c.showNight?0:8,qt=c.showNight?24:20,Vs=(qt-ft)*mt,cs=Ue(Ln.netMinutes,o),fr=Ln.overlapMinutes>0?i("netTooltipParallel",{net:cs,raw:Ue(Ln.rawMinutes,o),overlap:Ue(Ln.overlapMinutes,o)}):i("netTooltipSimple",{net:cs}),Gs=new Date(r()),bn=Gs.getHours()*60+Gs.getMinutes(),Hn=Q.includes(f)&&bn>=ft*60&&bn<=qt*60,ds=(bn-ft*60)/60*mt,Ys=`54px repeat(${Q.length}, minmax(0, 1fr))`,On=c.span==="week",us=On&&c.hiddenWeekdays.length>0,mr=us?Q.filter(s=>je.has(Se(s).getDay())&&Tt.has(s)).length:0,br=k||Y||!!Z||!!ct,vr=(ut[o]||ut.zh).weekdayShort,yr=[1,2,3,4,5,6,0],Xs=7-c.hiddenWeekdays.length,xr=c.hiddenWeekdays.length===2&&je.has(6)&&je.has(0),wr=c.hiddenWeekdays.length===0,Qs=[],Js=[];for(let s=ft;s<=qt;s+=1){let u=(s-ft)*mt,p=Hn&&Math.abs(u-ds)<13;Qs.push(d.default.createElement("div",{key:`h-${s}`,className:"sc-hour-lbl",style:p?{top:`${u}px`,opacity:.16}:{top:`${u}px`}},String(s).padStart(2,"0"),":00")),s<qt&&Js.push(d.default.createElement("div",{key:`half-${s}`,className:"sc-half-line",style:{top:`${10+u+mt/2}px`}}))}let Zs=G.trim(),ps=Yn("sc-slide",be),eo=c.includeInternal!==null?c.includeInternal:Ae.hideInternalByDefault===!1,gs=wt.blockId!==""&&(wt.blockId===ct||!!(tt&&wt.data?.session?.id===tt.sessionId));return d.default.createElement("div",{ref:h,className:"sc-root","data-sc-theme":g},d.default.createElement("div",{ref:at,className:"sc-stage",onClick:()=>{r()<ze.current||(k&&U(!1),Y&&F(!1),Z&&J(""),ct?Fe():Object.keys(Ke).length>0&&ue({}))}},d.default.createElement(Po,{locale:o,theme:g,collapsed:nn,miniYear:N,miniMonth:R,miniAnim:rt,onMiniAnimEnd:()=>ve({dir:"",seq:0}),todayIso:f,focusedDate:I,visibleDates:Q,monthPips:Yo,agendaDates:sn,agendaBlocksByDate:$s,selectedBlockId:ct,selectedMsgIndex:re,query:G,workspaces:Dn,activeWorkspaceIds:Vo,wsDurationById:Go,visibleWorkspaces:hn,scheduleUi:c,sortOpen:Y,swatchOpenFor:Z,swatchAnchorTop:Pe,agendaScrollRef:Bt,dockSegRef:E,dockThumbRef:ie,onMiniPrev:()=>Ws(-1),onMiniNext:()=>Ws(1),onSelectMiniDate:s=>Hs(s,{syncAgenda:!0,allowTempReveal:!0}),onAgendaScroll:Jo,onSelectAgendaBlock:(s,u,p=0)=>{if(Re.current=null,A(s.date),B(Un({current:_,anchorDate:L,targetIso:s.date,span:c.span,hiddenWeekdays:je,allowReveal:!0})),!Q.includes(s.date)){let q=Q[Q.length-1]||"";Dt(s.date>q?"next":"prev"),O(c.span==="3day"?Vt(s.date,f):s.date)}if(c.layoutMode==="transposed"){ce(C=>{if(!C[s.date])return C;let X={...C};return delete X[s.date],X});let q=(s.messages||[]).length>=2;q&&(Le(C=>C[s.id]?C:{...C,[s.id]:!0}),Te(C=>{if(!C[s.id])return C;let X={...C};return delete X[s.id],X})),Ct(p>0&&q?{dayIso:s.date,blockId:s.id,msgIdx:p}:{dayIso:s.date,blockId:s.id})}else{let q=pn.current;if(q){let C=(Math.max(ft*60,s.startMin)-ft*60)/60*mt;en.current=r()+450,q.scrollTop=Math.max(0,C-80)}}let w=u.currentTarget.getBoundingClientRect();as(s,u,w,p)},onSetSideTab:s=>{J(""),F(!1),s==="agenda"&&(ht.current={iso:I,subOffset:0,guardMs:240}),me({sideTab:s})},onToggleAgendaGranularity:()=>me({agendaGranularity:c.agendaGranularity==="message"?"block":"message"}),onToggleWsSection:()=>{J(""),F(!1),me({wsSectionCollapsed:!c.wsSectionCollapsed})},onToggleSortOpen:()=>{J(""),U(!1),F(s=>!s)},onSelectSort:s=>{c.wsSortKey===s?me({wsSortDir:c.wsSortDir==="asc"?"desc":"asc"}):me({wsSortKey:s,wsSortDir:s==="name"?"asc":"desc"}),F(!1)},onToggleWsShowAll:()=>{J(""),F(!1),me({wsShowAll:!c.wsShowAll})},onToggleAllWorkspaces:(s,u)=>{let p=new Set(c.hiddenWorkspaceIds);for(let w of u)s?p.delete(w.id):p.add(w.id);me({hiddenWorkspaceIds:Array.from(p)})},onToggleWorkspace:s=>{let u=new Set(c.hiddenWorkspaceIds);u.has(s)?u.delete(s):u.add(s),me({hiddenWorkspaceIds:Array.from(u)})},onSoloWorkspace:s=>{let u=new Set(c.hiddenWorkspaceIds);for(let p of Dn)p.id===s.id?u.delete(p.id):u.add(p.id);me({hiddenWorkspaceIds:Array.from(u)})},onToggleSwatchFor:(s,u)=>{if(F(!1),U(!1),Z===s){J("");return}let p=u.currentTarget.getBoundingClientRect(),w=Mt(),q=p.bottom-w.top+4;K(Math.max(12,Math.min(Math.max(24,(Number(w.height)||680)-236),q))),J(s)},onPickWorkspaceSwatch:(s,u,p)=>{c.wsColorMap[s]!==u&&me({wsColorMap:{...c.wsColorMap,[s]:u}}),p?.keepOpen||J("")},onResetWorkspaceSwatch:s=>{if(Object.prototype.hasOwnProperty.call(c.wsColorMap,s)){let u={...c.wsColorMap};delete u[s],me({wsColorMap:u})}J("")},onCloseSwatch:()=>J("")}),d.default.createElement("div",{className:"sc-main"},d.default.createElement("div",{className:"sc-bar"},d.default.createElement("div",{className:"sc-bar-left"},d.default.createElement("button",{type:"button",className:`sc-icon-btn${nn?"":" on"}`,title:i(nn?"expandSidebar":"collapseSidebar"),"aria-label":i(nn?"expandSidebar":"collapseSidebar"),onClick:s=>{s.stopPropagation(),J(""),F(!1),me({sideCollapsed:!nn})}},ne("sidebar",14)),d.default.createElement("div",{className:"sc-nav-capsule"},d.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:i("prevPeriod"),"aria-label":i("prevPeriod"),onClick:s=>{s.stopPropagation(),Os(-1)}},ne("prev",13)),d.default.createElement("button",{type:"button",onClick:s=>{s.stopPropagation(),Hs(f,{syncAgenda:!0,fadeIfSameWindow:!0,allowTempReveal:!0})}},i("today")),d.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:i("nextPeriod"),"aria-label":i("nextPeriod"),onClick:s=>{s.stopPropagation(),Os(1)}},ne("next",13))),d.default.createElement("div",{className:"sc-range-title"},wo(Q,o)),us?d.default.createElement("button",{type:"button",className:"sc-days-pill",title:i("weekDaysPillTitle"),onClick:s=>{s.stopPropagation(),F(!1),J(""),U(!0)}},mr>0?i("weekDaysPillWithTemp",{count:Q.length}):i("weekDaysPill",{count:Q.length})):null,d.default.createElement("div",{className:"sc-net-stat",title:fr},d.default.createElement("span",{className:"sc-net-lbl"},i("netLabel")),d.default.createElement("strong",null,cs)),Ae.partial||un?d.default.createElement("span",{className:"sc-sync-pill"},Ae.partial?i("syncingProgress",{synced:Ae.syncedCount,total:Ae.totalCandidates}):i("syncingShort")):null),d.default.createElement("div",{className:"sc-bar-center"},d.default.createElement("div",{ref:In,className:"sc-seg",onClick:s=>s.stopPropagation()},d.default.createElement("span",{ref:En,className:"sc-seg-thumb","aria-hidden":"true"}),[{key:"day",label:i("spanDay")},{key:"3day",label:i("span3Day")},{key:"week",label:i("spanWeek")}].map(s=>d.default.createElement("button",{key:s.key,type:"button",className:c.span===s.key?"on":"",onClick:()=>{Fe(),ue({}),B([]),s.key!==c.span&&Dt("fade");let u=s.key==="3day"?Vt(I,f):I;if(O(u),s.key==="week"&&c.hiddenWeekdays.length>0){let p=an(u,"week",f,{hiddenWeekdays:c.hiddenWeekdays});p.includes(I)||A(jn(I,p))}me({span:s.key})}},s.label)))),d.default.createElement("div",{className:"sc-bar-right"},d.default.createElement("div",{className:"sc-search-wrap",onClick:s=>s.stopPropagation()},ne("search",12),d.default.createElement("input",{type:"search",className:"sc-search",placeholder:i("searchPlaceholder"),value:ee,onCompositionStart:()=>{kt.current=!0},onCompositionEnd:s=>{kt.current=!1;let u=s.currentTarget.value;te(u),y(u)},onChange:s=>{let u=s.currentTarget.value;te(u),kt.current||y(u)}})),d.default.createElement("div",{className:"sc-bar-actions"},d.default.createElement("button",{type:"button",className:`sc-icon-btn${c.layoutMode==="transposed"?" on":""}`,title:c.layoutMode==="transposed"?i("layoutToVertical"):i("layoutToTransposed"),"aria-label":c.layoutMode==="transposed"?i("layoutToVertical"):i("layoutToTransposed"),"aria-pressed":c.layoutMode==="transposed",onClick:s=>{s.stopPropagation(),Fe(),pe(),st(null),Dt("fade"),me({layoutMode:c.layoutMode==="transposed"?"vertical":"transposed"})}},ne("transpose",14)),d.default.createElement("div",{className:"sc-pop-anchor"},d.default.createElement("button",{type:"button",className:`sc-icon-btn${k?" on":""}`,title:i("options"),"aria-label":i("options"),onClick:s=>{s.stopPropagation(),F(!1),J(""),U(u=>!u)}},ne("sliders",13),us?d.default.createElement("span",{className:"sc-opts-dot","aria-hidden":"true"}):null),k?d.default.createElement("div",{className:"sc-opts-pop",onClick:s=>s.stopPropagation()},d.default.createElement("div",null,d.default.createElement("div",{className:"sc-opts-title"},d.default.createElement("span",null,i("optionsWeekdaysTitle")),d.default.createElement("span",{className:"sc-opts-title-sub"},On?i("optionsWeekdaysCount",{count:Xs}):i("optionsWeekdaysOnlyWeek"))),d.default.createElement("div",{className:"sc-dow-grid"},yr.map(s=>{let u=!je.has(s),p=u&&Xs<=1;return d.default.createElement("button",{key:s,type:"button",className:`sc-dow-btn${u?" on":""}`,disabled:p,title:p?i("keepAtLeastOneWeekday"):void 0,onClick:()=>{let w=new Set(c.hiddenWeekdays);w.has(s)?w.delete(s):7-w.size>1&&w.add(s),is(Array.from(w).sort((q,C)=>q-C))}},vr[s])})),d.default.createElement("div",{className:"sc-dow-presets"},d.default.createElement("button",{type:"button",className:`sc-dow-preset${xr?" on":""}`,onClick:()=>is([0,6])},i("presetWorkweek")),d.default.createElement("button",{type:"button",className:`sc-dow-preset${wr?" on":""}`,onClick:()=>is([])},i("presetFullWeek")))),d.default.createElement("div",{className:"sc-opts-divider"}),d.default.createElement("div",null,d.default.createElement("div",{className:"sc-opts-title"},i("optionsGapTitle")),d.default.createElement("div",{ref:se,className:"sc-seg compact"},d.default.createElement("span",{ref:Ce,className:"sc-seg-thumb","aria-hidden":"true"}),[15,30,60].map(s=>d.default.createElement("button",{key:s,type:"button",className:c.gapMinutes===s?"on":"",onClick:()=>me({gapMinutes:s})},s,"m")))),d.default.createElement("div",null,d.default.createElement("div",{className:"sc-opts-title"},i("optionsDisplayTitle")),[{key:"includeArchived",label:i("optIncludeArchived")},{key:"hideShortBlocks",label:i("optHideShortBlocks")},{key:"showMessageBadge",label:i("optShowMessageBadge")},{key:"hideWeekMsgTime",label:i("optHideWeekMsgTime")},{key:"includeSidechat",label:i("optIncludeSidechat")},{key:"includeSubagent",label:i("optIncludeSubagent")},{key:"includeInternal",label:i("optIncludeInternal")},{key:"showNight",label:i("optShowNight")}].map(s=>{let u=s.key==="includeInternal"?eo:!!c[s.key];return d.default.createElement("label",{key:s.key,className:"sc-opts-check"},d.default.createElement("span",null,s.label),d.default.createElement("input",{type:"checkbox",checked:u,onChange:()=>me(s.key==="includeInternal"?{includeInternal:!eo}:{[s.key]:!c[s.key]})}))})),d.default.createElement("div",{className:"sc-opts-divider"}),d.default.createElement("button",{type:"button",className:"sc-opts-settings-btn",onClick:()=>{U(!1),v(!0)}},ne("settings",13),d.default.createElement("span",null,i("manageHiddenWorkspaces")))):null),Ds?d.default.createElement(d.default.Fragment,null,d.default.createElement("span",{className:"sc-bar-sep","aria-hidden":"true"}),d.default.createElement("button",{type:"button",className:"sc-icon-btn sc-close-btn",title:i("closePanelTitle"),"aria-label":i("closePanelTitle"),onClick:s=>{s.stopPropagation(),Ls()}},ne("close",13))):null))),Jt?d.default.createElement("div",{className:"sc-err-bar",role:"alert"},d.default.createElement("span",null,i("loadErrorPrefix"),Jt),d.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:()=>{At(""),Xt(s=>s+1)}},i("retry"))):null,!Jt&&et.length===0&&(un||Ae.partial)?d.default.createElement("div",{className:"sc-banner"},d.default.createElement("span",null,Ae.partial&&Ae.totalCandidates>0?i("syncBannerFull",{synced:Ae.syncedCount,total:Ae.totalCandidates}):i("syncBannerLoading"))):null,hr?d.default.createElement("div",{className:"sc-banner"},d.default.createElement("span",null,i("nightBanner",{count:Us.length})),d.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:s=>{s.stopPropagation(),me({showNight:!0})}},i("expand24h"))):null,c.layoutMode==="transposed"?d.default.createElement(Fo,{locale:o,theme:g,visibleDates:Q,blocksByDay:os,wsById:fn,wsColorMap:c.wsColorMap,todayIso:f,focusedDate:I,startHour:ft,endHour:qt,showNight:c.showNight,showNowLine:Hn,nowMinutes:bn,isWeekSpan:On,hiddenWeekdaySet:je,tempRevealedSet:Tt,showMessageBadge:c.showMessageBadge,trimmedQuery:Zs,selectedBlockId:ct,selectedMsgIndex:re,hasOpenOverlay:br,collapsedDays:V,expandedBlocks:Ie,searchCollapsedBlocks:pt,scrubHighlights:Ke,tableWidth:c.transposedTableWidth,stageWidth:$,scrollTarget:gt,stageRef:at,scrubTipRef:Be,gridAnimCls:ps,onGridAnimEnd:()=>we({dir:"",seq:0}),onScrollCanvas:Fs,onProgrammaticScroll:Zo,onSuppressStageClick:er,onDismissOverlays:tr,onCommitTableWidth:s=>me({transposedTableWidth:s}),onToggleDayCollapse:nr,onCollapseDayFromEmptyTrack:sr,onToggleBlockExpand:or,onCollapseBlockFromEmptyTrack:rr,onBatchToggleBlocks:ar,onScrubClickHits:ir,onRehideTempDate:_s,onOpenBlockDetail:as,onOpenSessionChat:s=>xn(t,s.sessionId),onEnterMsgTooltip:Ks,onMoveMsgTooltip:qs,onClearMsgTooltip:()=>m(null),now:r}):d.default.createElement("div",{ref:pn,className:"sc-cal-scroll",onScroll:Fs},d.default.createElement("div",{className:"sc-col-headers",style:{gridTemplateColumns:Ys}},d.default.createElement("div",{className:"sc-gutter-head"},ya()),Q.map(s=>{let u=os.get(s)||[],p=Pt(u),w=Number(s.slice(8,10)),q=It(s,o),C=Se(s).getDay(),X=C===0||C===6,oe=s===f,ge=s===I,z=On&&je.has(C)&&Tt.has(s),dt=Math.min(100,Math.round(p.netMinutes/480*100)),ye=["sc-day-head"];return X&&ye.push("is-weekend"),oe&&ye.push("is-today"),ge&&ye.push("is-focused"),d.default.createElement("div",{key:s,className:ye.join(" "),onClick:We=>{We.stopPropagation(),A(s),Bn(s)}},d.default.createElement("div",{className:"sc-day-head-inner"},d.default.createElement("div",{className:"sc-day-left"},d.default.createElement("span",{className:"sc-day-wd"},q),d.default.createElement("span",{className:"sc-day-num"},w)),d.default.createElement("div",{className:"sc-day-right"},d.default.createElement("span",{className:"sc-day-dur"},p.netMinutes>0?Ue(p.netMinutes,o):"\u2014"),d.default.createElement("div",{className:"sc-day-bar-track"},d.default.createElement("div",{className:"sc-day-bar-fill",style:{width:`${dt}%`}})))),z?d.default.createElement("div",{className:"sc-day-temp-row"},d.default.createElement("span",{className:"sc-temp-tag"},d.default.createElement("span",null,i("tempRevealedTag")),d.default.createElement("button",{type:"button",className:"sc-temp-x",title:i("tempRehideTitle"),"aria-label":i("tempRehideTitle"),onClick:We=>{We.stopPropagation(),_s(s)}},"\xD7"))):null)})),d.default.createElement("div",{className:`sc-grid-body${ps?` ${ps}`:""}`,style:{gridTemplateColumns:Ys},onAnimationEnd:s=>{s.target===s.currentTarget&&we({dir:"",seq:0})}},Js,d.default.createElement("div",{className:"sc-gutter",style:{height:`${Vs}px`}},Qs,Hn?d.default.createElement("div",{className:"sc-now-lbl",style:{top:`${ds}px`}},he(bn)):null),Q.map(s=>{let u=new Map,p=(os.get(s)||[]).filter(z=>z.endMin>ft*60&&z.startMin<qt*60).map(z=>(u.set(z.id,{startMin:z.startMin,endMin:z.endMin}),{...z,startMin:Math.max(ft*60,z.startMin),endMin:Math.min(qt*60,z.endMin)})),w=vs(p),q=Se(s).getDay(),C=q===0||q===6,X=s===f,oe=s===I,ge=["sc-day-col"];return C&&ge.push("is-weekend"),X&&ge.push("is-today"),oe&&ge.push("is-focused"),d.default.createElement("div",{key:s,className:ge.join(" "),style:{height:`${Vs}px`,backgroundSize:`100% ${mt}px`}},X&&Hn?d.default.createElement("div",{className:"sc-now-line",style:{top:`${ds}px`}}):null,w.map(z=>{let dt=100/Math.max(1,z.totalCols),ye=z.col*dt,We=u.get(z.id),Nt=We?We.startMin:z.startMin,vt=We?We.endMin:z.endMin,Wt=(z.startMin-ft*60)/60*mt,$n=(z.endMin-z.startMin)/60*mt,zn=Math.max(Kn,Math.round($n-2)),vn=fn.get(z.workspaceId)||{id:z.workspaceId,path:z.workspacePath},hs=nt(vn,c.wsColorMap,g),to=z.id===ct,kr=!!(de&&z.groupKey===de&&!to);return d.default.createElement(Co,{key:z.id,block:z,locale:o,displayStart:Nt,displayEnd:vt,topPx:Wt,heightPx:zn,leftPct:ye,colW:dt,barCss:hs.barCss,bgCss:hs.bgCss,textCss:hs.textCss,isSelected:to,isSibling:kr,selectedMsgIndex:re,showMessageBadge:c.showMessageBadge,hideMsgTime:c.span==="week"&&c.hideWeekMsgTime,isScrollOpen:!!Ee[z.id],trimmedQuery:Zs,onOpenBlockDetail:as,onHoverGroup:_t,onLeaveGroup:Sr=>{de===Sr&&_t("")},onToggleCardScroll:lr,onUnlockCardScroll:cr,onEnterMsgTooltip:Ks,onMoveMsgTooltip:qs,onClearMsgTooltip:()=>m(null)})}))})))),d.default.createElement(No,{locale:o,block:tt,pos:Ge,dragged:Et,highlightMsgIndex:re,detail:gs?wt.data:null,detailLoading:gs&&wt.loading,detailError:gs?wt.error:"",workspace:tt&&fn.get(tt.workspaceId)||null,wsColorMap:c.wsColorMap,theme:g,popRef:qe,onStartDrag:Qo,onOpenChat:s=>xn(t,s.sessionId),onArchiveSession:dr,onUnarchiveSession:ur,onPreviewFile:gr,onOpenFileOs:pr}),d.default.createElement("div",{ref:Be,className:"sc-scrub-tip",role:"tooltip"}),xe?d.default.createElement("div",{ref:it,className:"sc-hover-tip",role:"tooltip",style:{left:`${Ne.current.left}px`,top:`${Ne.current.top}px`}},d.default.createElement("div",{className:"sc-hover-tip-meta"},"#",xe.msg.index," \xB7 ",he(xe.msg.startMin),"\u2013",he(xe.msg.endMin)," \xB7 ",xe.block.workspaceName,xe.msg.foldedCount>0?` \xB7 ${i("foldedWakeupBadge",{count:xe.msg.foldedCount})}`:""),d.default.createElement("div",{className:"sc-hover-tip-title"},xe.msg.userPreview||xe.block.title),xe.msg.replyPreview?d.default.createElement("div",{className:"sc-hover-tip-snip"},xe.msg.replyPreview):null):null,W?d.default.createElement("div",{className:"sc-modal-backdrop",onClick:s=>{s.stopPropagation(),v(!1)}},d.default.createElement("div",{className:"sc-modal-card",onClick:s=>s.stopPropagation()},d.default.createElement("div",{className:"sc-modal-head"},d.default.createElement("div",{className:"sc-modal-title"},i("settingsTitle")),d.default.createElement("button",{type:"button",className:"sc-icon-btn","aria-label":i("modalCloseAria"),onClick:()=>v(!1)},ne("close",14))),d.default.createElement("div",{className:"sc-modal-body"},d.default.createElement(Zn,{rpc:n,locale:o,theme:g,onSettingsChanged:()=>{Xt(s=>s+1),l&&l()}})))):null))}var es="dsh-session-cal-styles",qo=`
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
  --sc-bg-row-hl: rgba(255, 255, 255, 0.042);
  --sc-bg-pill: rgba(255, 255, 255, 0.075);
  --sc-bg-subtle: rgba(255, 255, 255, 0.045);
  --sc-bg-weekend: rgba(255, 255, 255, 0.018);
  --sc-bg-today-col: rgba(10, 132, 255, 0.045);
  --sc-bg-focus-col: rgba(10, 132, 255, 0.032);
  --sc-range-bg: rgba(255, 255, 255, 0.11);
  --sc-match-bg: rgba(255, 196, 0, 0.14);
  --sc-scrub-hl-bg: rgba(10, 132, 255, 0.15);

  --sc-ink-1: var(--dsw-alias-label-primary, #f1f3f6);
  --sc-ink-2: var(--dsw-alias-label-secondary, #b2b8c2);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #7c838f);
  --sc-ink-muted: var(--dsw-alias-label-caption, #666c77);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.1));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.065));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.16));
  --sc-tp-half-line: rgba(255, 255, 255, 0.028);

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

  /* 16-Color Low-Saturation Mineral Workspace Palette (Dark) */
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
  --sc-ws-coral: #db7485;
  --sc-ws-coral-bg: rgba(219, 116, 133, 0.2);
  --sc-ws-jade: #54b080;
  --sc-ws-jade-bg: rgba(84, 176, 128, 0.19);
  --sc-ws-cyan: #54aac2;
  --sc-ws-cyan-bg: rgba(84, 170, 194, 0.2);
  --sc-ws-violet: #9982e0;
  --sc-ws-violet-bg: rgba(153, 130, 224, 0.2);
  --sc-ws-amber: #cbb34c;
  --sc-ws-amber-bg: rgba(203, 179, 76, 0.19);
  --sc-ws-rose: #cf7ba8;
  --sc-ws-rose-bg: rgba(207, 123, 168, 0.2);
  --sc-ws-olive: #9fb255;
  --sc-ws-olive-bg: rgba(159, 178, 85, 0.19);
  --sc-ws-slate: #909ba8;
  --sc-ws-slate-bg: rgba(144, 155, 168, 0.2);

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
  --sc-bg-row-hl: rgba(15, 23, 42, 0.038);
  --sc-bg-pill: rgba(15, 23, 42, 0.065);
  --sc-bg-subtle: rgba(15, 23, 42, 0.04);
  --sc-bg-weekend: rgba(15, 23, 42, 0.022);
  --sc-bg-today-col: rgba(0, 122, 255, 0.04);
  --sc-bg-focus-col: rgba(0, 122, 255, 0.026);
  --sc-range-bg: rgba(15, 23, 42, 0.082);
  --sc-match-bg: rgba(217, 119, 6, 0.12);
  --sc-scrub-hl-bg: rgba(0, 122, 255, 0.11);

  --sc-ink-1: var(--dsw-alias-label-primary, #1c1c1e);
  --sc-ink-2: var(--dsw-alias-label-secondary, #48484e);
  --sc-ink-3: var(--dsw-alias-label-tertiary, #6e6e73);
  --sc-ink-muted: var(--dsw-alias-label-caption, #86868b);

  --sc-bd-1: var(--dsw-alias-border-l1, rgba(15, 23, 42, 0.12));
  --sc-bd-2: var(--dsw-alias-border-l2, rgba(15, 23, 42, 0.075));
  --sc-bd-strong: var(--dsw-alias-border-l3, rgba(15, 23, 42, 0.18));
  --sc-tp-half-line: rgba(15, 23, 42, 0.032);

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

  /* 16-Color Mineral Palette tuned for crisp contrast on Light canvas */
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
  --sc-ws-coral: #b84458;
  --sc-ws-coral-bg: rgba(184, 68, 88, 0.12);
  --sc-ws-jade: #247d50;
  --sc-ws-jade-bg: rgba(36, 125, 80, 0.12);
  --sc-ws-cyan: #1e7a94;
  --sc-ws-cyan-bg: rgba(30, 122, 148, 0.12);
  --sc-ws-violet: #664cb8;
  --sc-ws-violet-bg: rgba(102, 76, 184, 0.12);
  --sc-ws-amber: #8f7614;
  --sc-ws-amber-bg: rgba(143, 118, 20, 0.12);
  --sc-ws-rose: #9c4876;
  --sc-ws-rose-bg: rgba(156, 72, 118, 0.12);
  --sc-ws-olive: #687a20;
  --sc-ws-olive-bg: rgba(104, 122, 32, 0.12);
  --sc-ws-slate: #5a6573;
  --sc-ws-slate-bg: rgba(90, 101, 115, 0.12);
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
.sc-mini-dow span.is-hidden-dow {
  opacity: 0.42;
  text-decoration: line-through;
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
.sc-root[data-sc-theme="light"] .sc-swatch-dot {
  border-color: rgba(15, 23, 42, 0.22);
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
  padding: 9px;
  border-radius: 10px;
  background: var(--sc-pop-bg);
  box-shadow: var(--sc-pop-shadow);
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 132px;
}
.sc-swatch-grid {
  display: grid;
  grid-template-columns: repeat(4, 22px);
  justify-content: space-between;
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
.sc-swatch-sep {
  height: 1px;
  background: var(--sc-bd-2);
}
.sc-swatch-custom-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sc-swatch-native-wrap {
  position: relative;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  border-radius: 6px;
  border: 1.5px solid var(--sc-bd-strong);
  cursor: pointer;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-swatch-native-wrap.is-custom {
  border-color: var(--sc-ink-1);
}
.sc-swatch-native-input {
  position: absolute;
  inset: -4px;
  width: 32px;
  height: 32px;
  opacity: 0;
  cursor: pointer;
  border: none;
  padding: 0;
}
.sc-swatch-hex-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-1);
  font-family: var(--sc-font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  outline: none;
}
.sc-swatch-hex-input:focus {
  border-color: var(--sc-accent);
}
.sc-swatch-hex-input.is-invalid {
  border-color: var(--sc-red);
}
.sc-swatch-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sc-swatch-reset {
  width: 100%;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-2);
  background: transparent;
  color: var(--sc-ink-2);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.sc-swatch-reset:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-swatch-reset:disabled {
  opacity: 0.42;
  cursor: default;
}
.sc-swatch-reset-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  flex: 0 0 7px;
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
  position: relative;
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
.sc-opts-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 5px;
  height: 5px;
  border-radius: 99px;
  background: var(--sc-accent);
  pointer-events: none;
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
.sc-days-pill {
  flex: 0 0 auto;
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 99px;
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-accent-bd);
  color: var(--sc-accent);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease;
}
.sc-days-pill:hover {
  border-color: var(--sc-accent);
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-ink-3);
  margin-bottom: 6px;
  letter-spacing: 0.02em;
}
.sc-opts-title-sub {
  font-weight: 500;
  font-size: 10.5px;
  color: var(--sc-ink-muted);
}
.sc-dow-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 6px;
}
.sc-dow-btn {
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-3);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-dow-btn:hover:not(:disabled) {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-dow-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-dow-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}
.sc-dow-presets {
  display: flex;
  gap: 6px;
}
.sc-dow-preset {
  flex: 1 1 0;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  padding: 0 6px;
  white-space: nowrap;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-dow-preset:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-dow-preset.on {
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
  background: var(--sc-accent-soft);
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
  color: var(--sc-pop-text, var(--sc-pop-bar, var(--sc-accent)));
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

/* \u2500\u2500 Temporary Revealed Weekday Badge (Week View) \u2500\u2500 */
.sc-day-temp-row {
  padding: 0 10px 6px;
  display: flex;
  align-items: center;
}
.sc-temp-tag {
  flex: 0 0 auto;
  align-self: center;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--sc-warn);
  background: rgba(245, 158, 11, 0.14);
  border: 1px dashed rgba(245, 158, 11, 0.45);
  border-radius: 4px;
  padding: 0 5px;
  height: 17px;
  line-height: 15px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}
.sc-temp-x {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  font-weight: 700;
  font-size: 11px;
  line-height: 1;
}
.sc-temp-x:hover {
  opacity: 0.72;
}

/* \u2500\u2500 Transposed Split-Table + Synchronized Horizontal Waterfall View \u2500\u2500 */
.sc-tp-shell {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  contain: layout style;
  --sc-tp-cols: 360px minmax(0, 1fr);
  --sc-tp-hrs: 12;
}
.sc-tp-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding-bottom: 28px;
  position: relative;
}
.sc-tp-veil-layer {
  position: absolute;
  top: 34px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 12;
  pointer-events: none;
  overflow: hidden;
}
.sc-tp-veil-slice {
  position: absolute;
  left: 0;
  overflow: hidden;
  background: var(--sc-bg-base);
  will-change: clip-path, opacity;
}
.sc-tp-veil-inner {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.sc-tp-veil-inner > * {
  flex: 0 0 auto;
}
.sc-tp-scroll > * {
  flex: 0 0 auto;
}
.sc-tp-head {
  position: sticky;
  top: 0;
  z-index: 16;
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  background: var(--sc-bg-base);
  border-bottom: 1px solid var(--sc-bd-1);
  height: 34px;
}
.sc-tp-th-left {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 10px 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-ink-3);
  position: relative;
  user-select: none;
  min-width: 0;
}
.sc-tp-th-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-tp-batch-btn {
  flex: 0 0 auto;
  border: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  color: var(--sc-ink-2);
  border-radius: 5px;
  height: 21px;
  padding: 0 7px;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.sc-tp-batch-btn:hover {
  background: var(--sc-bg-hover);
  color: var(--sc-ink-1);
}
.sc-tp-batch-btn.on {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-tp-resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  right: -3px;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}
.sc-tp-resize-handle:hover,
.sc-tp-resize-handle.is-dragging {
  background: var(--sc-accent-bd);
}
.sc-tp-th-hours {
  position: relative;
  display: grid;
  height: 100%;
}
.sc-tp-hcell {
  border-right: 1px solid var(--sc-bd-2);
  padding: 9px 0 0 5px;
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
}
.sc-tp-hcell:last-child {
  border-right: none;
}
.sc-tp-now-head {
  position: absolute;
  bottom: 2px;
  transform: translateX(-50%);
  background: var(--sc-red);
  color: #ffffff;
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 4px;
  border-radius: 4px;
  z-index: 4;
  pointer-events: none;
}
.sc-tp-body {
  display: flex;
  flex-direction: column;
}
.sc-tp-body > * {
  flex: 0 0 auto;
}

/* Layout-isolated Transposed Groups (collapsed children unmounted; pure-GPU WAAPI FLIP handles motion) */
.sc-tp-day-group {
  contain: layout style;
}
.sc-tp-blk-group {
  contain: layout style;
}

/* Date Summary Row */
.sc-tp-day-head {
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  border-bottom: 1px solid var(--sc-bd-1);
  background: var(--sc-bg-subtle);
  min-height: 36px;
  position: relative;
  transition: background-color 140ms ease;
}
.sc-tp-day-head.is-weekend {
  background: var(--sc-bg-weekend);
}
.sc-tp-day-head.is-today {
  background: var(--sc-bg-today-col);
}
.sc-tp-day-head.is-focused {
  background: var(--sc-bg-focus-col);
}
.sc-tp-day-head.is-focused .sc-tp-day-left {
  box-shadow: inset 3px 0 0 var(--sc-accent);
}
.sc-tp-day-left {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  cursor: pointer;
  user-select: none;
  min-width: 0;
  transition: background-color 110ms ease;
}
.sc-tp-day-left:hover {
  background: var(--sc-bg-hover);
}
.sc-tp-day-id {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.sc-tp-day-wd {
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
}
.sc-tp-day-head.is-today .sc-tp-day-wd {
  color: var(--sc-accent);
}
.sc-tp-day-md {
  font-family: var(--sc-font-mono);
  font-size: 11px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
}
.sc-tp-day-right-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
}
.sc-tp-day-collapsed-tag {
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
  display: none;
}
.sc-tp-day-group.is-day-collapsed .sc-tp-day-collapsed-tag {
  display: inline-flex;
}
.sc-tp-day-stat {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Right Date Summary Timeline: hidden when expanded (fold hotzone), 20px summary bars + stretch durations when collapsed */
.sc-tp-day-right {
  position: relative;
  cursor: default;
  overflow: hidden;
  background-image:
    linear-gradient(to left, var(--sc-bd-2) 1px, transparent 1px),
    linear-gradient(
      to right,
      transparent calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% + 0.5px),
      transparent calc(50% + 0.5px)
    );
  background-size: calc(100% / var(--sc-tp-hrs, 12)) 100%;
  background-repeat: repeat-x;
  transition: background-color 110ms ease;
}
.sc-tp-day-right.has-hit {
  cursor: pointer;
}
.sc-tp-day-summary-seg {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 20px;
  border-radius: 5px;
  background: var(--sc-ev-bar);
  opacity: 0.34;
  pointer-events: none;
  min-width: 5px;
  transition: opacity 150ms ease;
}
.sc-tp-day-group.is-day-collapsed .sc-tp-day-right:hover .sc-tp-day-summary-seg {
  opacity: 0.48;
}
.sc-tp-day-dur-lbl {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-family: var(--sc-font-mono);
  font-size: 10px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  z-index: 5;
  transition: opacity 150ms ease;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-summary-seg,
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-dur-lbl,
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-scrub-line {
  opacity: 0;
  pointer-events: none;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-right {
  cursor: pointer;
}
.sc-tp-day-group:not(.is-day-collapsed) > .sc-tp-day-head .sc-tp-day-right:hover {
  background-color: var(--sc-bg-hover);
}
.sc-tp-scrub-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: var(--sc-accent);
  z-index: 8;
  pointer-events: none;
  display: none;
}

/* Session Block Rows & Child Message Rows */
.sc-tp-row {
  display: grid;
  grid-template-columns: var(--sc-tp-cols);
  border-bottom: 1px solid var(--sc-bd-2);
  min-height: 33px;
  transition: background-color 110ms ease;
}
.sc-tp-row:hover {
  background: var(--sc-bg-row-hl);
}
.sc-tp-row.is-empty:hover {
  background: transparent;
}
.sc-tp-row.is-selected {
  background: var(--sc-accent-soft);
}
.sc-tp-row.is-scrub-hl {
  background: var(--sc-scrub-hl-bg);
  box-shadow: inset 3px 0 0 var(--sc-ev-bar, var(--sc-accent));
}
.sc-tp-row.is-msg {
  min-height: 27px;
  background: rgba(128, 128, 144, 0.028);
}
.sc-tp-row.is-msg:hover {
  background: var(--sc-bg-row-hl);
}
.sc-tp-row.is-msg.is-selected {
  background: var(--sc-accent-soft);
}
.sc-tp-row.is-msg.is-scrub-hl {
  background: var(--sc-scrub-hl-bg);
  box-shadow: inset 3px 0 0 var(--sc-ev-bar, var(--sc-accent));
}
.sc-tp-row.is-match {
  background: var(--sc-match-bg);
}

.sc-tp-cell-left {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px 0 12px;
  border-right: 1px solid var(--sc-bd-1);
  min-width: 0;
  overflow: hidden;
  cursor: pointer;
  user-select: none;
}
.sc-tp-cell-left.is-empty {
  color: var(--sc-ink-muted);
  font-size: 11px;
  cursor: default;
}
.sc-tp-row.is-msg .sc-tp-cell-left {
  padding-left: 26px;
}
.sc-tp-ws-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--sc-ev-bar);
  flex: 0 0 7px;
}
.sc-tp-msg-idx {
  font-family: var(--sc-font-mono);
  font-size: 10px;
  font-weight: 600;
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.sc-tp-row-time {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.sc-tp-sched-tag,
.sc-tp-wakeup-tag,
.sc-tp-part-pill {
  flex: 0 0 auto;
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 4px;
  height: 15px;
  line-height: 15px;
  border-radius: 4px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
}

/* Middle slot cross-fades Title <-> End-time & Total-duration on expand with zero jump */
.sc-tp-row-mid {
  flex: 1 1 auto;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
}
.sc-tp-row-title {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: var(--sc-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity 150ms ease;
}
.sc-tp-row-exp-meta {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -5px;
  right: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms ease;
}
.sc-tp-row-exp-dur {
  font-weight: 600;
  color: var(--sc-ink-2);
  padding: 0 5px;
  height: 16px;
  line-height: 16px;
  border-radius: 4px;
  background: var(--sc-bg-subtle);
  border: 1px solid var(--sc-bd-2);
}
.sc-tp-row.is-blk-expanded .sc-tp-row-title {
  opacity: 0;
  pointer-events: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-exp-meta {
  opacity: 1;
}
.sc-tp-row.is-blk-expanded .sc-tp-bar,
.sc-tp-row.is-blk-expanded .sc-tp-scrub-line {
  opacity: 0;
  pointer-events: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-cell-right {
  cursor: pointer;
}
.sc-tp-row.is-msg .sc-tp-row-title {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--sc-ink-2);
}
.sc-tp-row-ws {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sc-ev-text, var(--sc-ev-bar));
  flex: 0 0 auto;
  max-width: 96px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-tp-count-pill {
  border: 1px solid var(--sc-bd-2);
  background: var(--sc-bg-pill);
  color: var(--sc-ink-2);
  font-family: var(--sc-font-mono);
  font-size: 9.5px;
  font-weight: 600;
  padding: 0 6px;
  height: 17px;
  line-height: 15px;
  border-radius: 99px;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}
.sc-tp-cell-left:hover .sc-tp-count-pill,
.sc-tp-row.is-blk-expanded .sc-tp-count-pill {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent-bd);
  color: var(--sc-accent);
}
.sc-tp-count-pill.is-hidden-opt {
  display: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-count-pill.is-hidden-opt {
  display: inline-flex;
}
.sc-tp-count-chev {
  display: inline-block;
  font-size: 8.5px;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-tp-row.is-blk-expanded .sc-tp-count-chev {
  transform: rotate(180deg);
}

.sc-tp-cell-right {
  position: relative;
  overflow: hidden;
  cursor: default;
  background-image:
    linear-gradient(to left, var(--sc-bd-2) 1px, transparent 1px),
    linear-gradient(
      to right,
      transparent calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% - 0.5px),
      var(--sc-tp-half-line) calc(50% + 0.5px),
      transparent calc(50% + 0.5px)
    );
  background-size: calc(100% / var(--sc-tp-hrs, 12)) 100%;
  background-repeat: repeat-x;
}
.sc-tp-cell-right.has-hit {
  cursor: pointer;
}
.sc-tp-now-v {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: var(--sc-red);
  z-index: 6;
  pointer-events: none;
}

/* Unified 9px solid rounded pill style for ALL Session Blocks (single & multi) AND Child Messages */
.sc-tp-bar,
.sc-tp-msg-span {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 9px;
  z-index: 4;
  border-radius: 99px;
  cursor: pointer;
  background: var(--sc-ev-bar);
  opacity: 0.85;
  min-width: 8px;
  transition: opacity 150ms ease, box-shadow 120ms ease;
}
.sc-tp-bar::before,
.sc-tp-msg-span::before {
  content: "";
  position: absolute;
  inset: -6px -3px;
}
.sc-tp-bar:hover,
.sc-tp-msg-span:hover,
.sc-tp-row.is-selected .sc-tp-bar,
.sc-tp-row.is-scrub-hl .sc-tp-bar,
.sc-tp-row.is-msg.is-selected .sc-tp-msg-span,
.sc-tp-row.is-msg.is-scrub-hl .sc-tp-msg-span {
  opacity: 1;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--sc-ev-bar) 36%, transparent);
}

/* Direct-DOM Transposed Scrub Tooltip (zero backdrop-filter, stage-relative) */
.sc-scrub-tip {
  position: absolute;
  z-index: 75;
  max-width: 360px;
  min-width: 230px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--sc-tip-bg);
  border: 1px solid var(--sc-bd-1);
  box-shadow: var(--sc-pop-shadow);
  pointer-events: none;
  display: none;
}
.sc-scrub-tip.is-show {
  display: block;
}
.sc-scrub-tip-head {
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--sc-ink-2);
  margin-bottom: 6px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.sc-scrub-tip-cnt {
  color: var(--sc-accent);
  white-space: nowrap;
}
.sc-scrub-tip-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.sc-scrub-tip-item {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}
.sc-scrub-tip-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  margin-top: 5px;
  flex: 0 0 7px;
}
.sc-scrub-tip-body {
  min-width: 0;
  flex: 1 1 auto;
}
.sc-scrub-tip-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  color: var(--sc-ink-3);
  font-family: var(--sc-font-mono);
  margin-bottom: 1px;
  flex-wrap: wrap;
}
.sc-scrub-tip-ws {
  font-family: var(--sc-font);
  font-weight: 700;
}
.sc-scrub-tip-gap {
  font-size: 9px;
  padding: 0 4px;
  border-radius: 3px;
  background: var(--sc-bg-pill);
  color: var(--sc-ink-3);
}
.sc-scrub-tip-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--sc-ink-1);
  line-height: 1.38;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sc-scrub-tip-hint {
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid var(--sc-bd-2);
  font-size: 10px;
  color: var(--sc-ink-3);
}
@media (prefers-reduced-motion: reduce) {
  .sc-tp-day-summary-seg,
  .sc-tp-day-dur-lbl,
  .sc-tp-row-title,
  .sc-tp-row-exp-meta,
  .sc-tp-count-chev,
  .sc-tp-bar,
  .sc-tp-msg-span {
    transition: none !important;
  }
}
`;function Pn(e){let t=jt(e,"locale");if(t&&typeof t.getLocale=="function")try{let n=t.getLocale();if(typeof n=="string")return _n(n);if(n&&typeof n=="object")return _n(n.id||n.locale)}catch{}return typeof navigator<"u"&&navigator.language?_n(navigator.language):"zh"}function jo(e){let[t,n]=Me.default.useState(()=>Pn(e));return Me.default.useEffect(()=>{let o=jt(e,"locale");if(n(Pn(e)),o&&typeof o.subscribe=="function")try{let a=o.subscribe(()=>n(Pn(e)));return typeof a=="function"?a:void 0}catch{return}},[e]),t}var ts=class extends Me.default.Component{constructor(t){super(t),this.state={hasError:!1,message:""}}static getDerivedStateFromError(t){return{hasError:!0,message:String(t?.message||t||"Render error")}}render(){return this.state.hasError?Me.default.createElement("div",{className:"sc-unavailable"},Me.default.createElement("div",{className:"sc-unavailable-card"},Me.default.createElement("div",{className:"sc-unavailable-title"},"Session Calendar Error"),Me.default.createElement("div",{className:"sc-unavailable-desc"},this.state.message))):this.props.children}};function wa(e){let t=!!(e&&e.active),n=e&&e.size||16;return Me.default.createElement("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block",flex:"0 0 auto",opacity:t?1:.86}},Me.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"3",stroke:"currentColor",strokeWidth:"1.9"}),Me.default.createElement("path",{d:"M3 9.2H21",stroke:"currentColor",strokeWidth:"1.7"}),Me.default.createElement("path",{d:"M8 2.8V6.2M16 2.8V6.2",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),Me.default.createElement("rect",{x:"6.5",y:"12",width:"4.8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.9"}),Me.default.createElement("rect",{x:"6.5",y:"16",width:"8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.65"}),Me.default.createElement("rect",{x:"13",y:"12",width:"4.5",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.75"}))}function ka(e){let t=oo(),n=new Set,o=0,a=()=>{o+=1;for(let g of n)try{g()}catch{}};e.effect(()=>{if(typeof document>"u")return;let g=document.getElementById(es);return g||(g=document.createElement("style"),g.id=es,g.setAttribute("data-sc-style","1"),document.head.appendChild(g)),g.textContent=qo,()=>{let f=document.getElementById(es);f&&f.parentNode&&f.parentNode.removeChild(f),n=new Set}});function l(){let g=jo(e),[f,b]=Me.default.useState(o);return Me.default.useEffect(()=>{let c=()=>b(o);return n.add(c),()=>{n.delete(c)}},[]),Me.default.createElement(ts,null,Me.default.createElement(Ko,{ctx:e,rpc:t,locale:g,externalRefreshSeq:f,onSettingsChanged:a}))}function r(){let g=jo(e);return Me.default.createElement(ts,null,Me.default.createElement(Zn,{rpc:t,locale:g,onSettingsChanged:a}))}let i=()=>He(Pn(e))("pluginTitle"),h=()=>He(Pn(e))("settingsTitle");e.slots.inject("main",()=>e.slots.register({name:"main",key:"session-cal"},l)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"session-cal",order:25,label:i},wa)),e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"session-cal",order:62,label:h,inject:()=>({})},r))}var Sa={inject:["slots"],apply:ka};return Er(Ma);})();

    const mod = __scModule && (__scModule.default || __scModule)
    if (mod && typeof mod.__factory === 'function') return mod.__factory(require)
    return mod
  },
})
