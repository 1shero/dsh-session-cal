window.__ModuleLoader__.load({
  id: "dsh-session-cal",
  factory: function (require) {
"use strict";var __scModule=(()=>{var Ir=Object.create;var Yn=Object.defineProperty;var Br=Object.getOwnPropertyDescriptor;var Er=Object.getOwnPropertyNames;var Lr=Object.getPrototypeOf,Ar=Object.prototype.hasOwnProperty;var _t=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Dr=(e,t)=>{for(var n in t)Yn(e,n,{get:t[n],enumerable:!0})},lo=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Er(t))!Ar.call(e,r)&&r!==n&&Yn(e,r,{get:()=>t[r],enumerable:!(o=Br(t,r))||o.enumerable});return e};var Kt=(e,t,n)=>(n=e!=null?Ir(Lr(e)):{},lo(t||!e||!e.__esModule?Yn(n,"default",{value:e,enumerable:!0}):n,e)),Wr=e=>lo(Yn({},"__esModule",{value:!0}),e);var Ia={};Dr(Ia,{default:()=>Pa});var Pe=Kt(_t("react"),1);function Xn(e){let t=String(e||"").trim().toLowerCase();return t.startsWith("en")?"en":(t.startsWith("zh"),"zh")}var Qn=Object.freeze({zh:Object.freeze({teal:"\u677E\u7EFF",ochre:"\u6696\u8D6D",indigo:"\u9752\u9EDB",terracotta:"\u8D64\u9676",moss:"\u82D4\u7EFF",plum:"\u7EDB\u7D2B",umber:"\u8336\u8910",steel:"\u94C5\u84DD",coral:"\u73CA\u745A",jade:"\u7FE1\u7FE0",cyan:"\u6CA7\u9752",violet:"\u5807\u7D2B",amber:"\u7425\u73C0",rose:"\u8537\u8587",olive:"\u6A44\u6984",slate:"\u77F3\u677F"}),en:Object.freeze({teal:"Teal",ochre:"Ochre",indigo:"Indigo",terracotta:"Terracotta",moss:"Moss",plum:"Plum",umber:"Umber",steel:"Steel",coral:"Coral",jade:"Jade",cyan:"Cyan",violet:"Violet",amber:"Amber",rose:"Rose",olive:"Olive",slate:"Slate"})}),ut={zh:{pluginTitle:"\u4F1A\u8BDD\u65E5\u7A0B",settingsTitle:"\u4F1A\u8BDD\u65E5\u7A0B",today:"\u4ECA\u5929",prevPeriod:"\u4E0A\u4E00\u5468\u671F",nextPeriod:"\u4E0B\u4E00\u5468\u671F",prevMonth:"\u4E0A\u4E2A\u6708",nextMonth:"\u4E0B\u4E2A\u6708",expandSidebar:"\u5C55\u5F00\u65E5\u5386\u4FA7\u680F",collapseSidebar:"\u6536\u8D77\u65E5\u5386\u4FA7\u680F",netLabel:"\u51C0\u6295\u5165",netTooltipSimple:"\u51C0\u6295\u5165 {net}",netTooltipParallel:"\u51C0\u6295\u5165 {net} \xB7 \u7D2F\u8BA1 {raw} \xB7 \u5E76\u884C +{overlap}",syncingShort:"\u540C\u6B65\u4E2D\u2026",syncingProgress:"\u540C\u6B65\u4E2D {synced}/{total}",syncBannerFull:"\u6B63\u5728\u5EFA\u7ACB\u65E5\u7A0B\u7D22\u5F15\uFF08{synced}/{total}\uFF09\u2026 \u9996\u6B21\u8BFB\u53D6\u5386\u53F2\u4F1A\u8BDD\u53EF\u80FD\u9700\u6570\u79D2\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u5237\u65B0",syncBannerLoading:"\u6B63\u5728\u52A0\u8F7D\u65E5\u7A0B\u2026",spanDay:"\u65E5",span3Day:"\u4E09\u5929",spanWeek:"\u5468",layoutToTransposed:"\u5207\u6362\u4E3A\u8F6C\u7F6E\u89C6\u56FE\uFF08\u65E5\u671F\u6309\u884C\u3001\u65F6\u95F4\u6309\u5217\uFF09",layoutToVertical:"\u5207\u6362\u4E3A\u6807\u51C6\u7EB5\u5217\u89C6\u56FE\uFF08\u65E5\u671F\u6309\u5217\u3001\u65F6\u95F4\u6309\u884C\uFF09",weekDaysPill:"{count}\u5929",weekDaysPillWithTemp:"{count}\u5929 \xB7 \u542B\u4E34\u65F6",weekDaysPillTitle:"\u5468\u89C6\u56FE\u5DF2\u9690\u85CF\u90E8\u5206\u661F\u671F\uFF0C\u70B9\u51FB\u6253\u5F00\u9009\u9879\u8C03\u6574",searchPlaceholder:"\u641C\u7D22\u7528\u6237\u6D88\u606F\u3001\u6807\u9898\u6216\u5DE5\u4F5C\u533A\u2026",options:"\u9009\u9879",closePanelTitle:"\u5173\u95ED\u5E76\u8FD4\u56DE\u5BF9\u8BDD (Esc)",closePanelAction:"\u8FD4\u56DE\u5BF9\u8BDD",optionsGapTitle:"\u9759\u9ED8\u5206\u6BB5\u95F4\u9694",optionsBlockLabelTitle:"\u65F6\u95F4\u5757\u9ED8\u8BA4\u6807\u7B7E",blockLabelSession:"\u4F1A\u8BDD\u6807\u9898",blockLabelWorkspace:"\u5DE5\u4F5C\u533A\u540D",optionsWeekdaysTitle:"\u5468\u89C6\u56FE\u663E\u793A\u661F\u671F",optionsWeekdaysCount:"\u5DF2\u9009 {count}/7 \u5929",optionsWeekdaysOnlyWeek:"\u4EC5\u5468\u89C6\u56FE\u751F\u6548",presetWorkweek:"\u5DE5\u4F5C\u65E5 (5\u5929)",presetFullWeek:"\u6574\u5468 (7\u5929)",keepAtLeastOneWeekday:"\u81F3\u5C11\u4FDD\u7559 1 \u5929",tempRevealedTag:"\u4E34\u65F6\u663E\u793A",tempRehideTitle:"\u7ACB\u5373\u6062\u590D\u9690\u85CF",tpHeaderTitle:"\u4F1A\u8BDD\u4E0E\u6D88\u606F",tpExpandAllMsgs:"\u5C55\u5F00\u5168\u90E8\u6D88\u606F",tpCollapseAllMsgs:"\u6536\u8D77\u5168\u90E8\u6D88\u606F",tpResizeTitle:"\u62D6\u62FD\u8C03\u6574\u5DE6\u4FA7\u5217\u8868\u5BBD\u5EA6",tpDayCollapsedTag:"\u5DF2\u6298\u53E0",tpDayBlocksCount:"{count}\u5757",tpDayEmpty:"\u5F53\u65E5\u65E0\u4F1A\u8BDD\u8BB0\u5F55",tpToggleDayTitle:"\u70B9\u51FB\u6298\u53E0/\u5C55\u5F00\u5F53\u65E5\u4F1A\u8BDD",tpToggleBlockTitle:"\u70B9\u51FB\u5C55\u5F00/\u6298\u53E0\u5757\u5185\u6D88\u606F\uFF08\u53CC\u51FB\u6253\u5F00\u5BF9\u8BDD\uFF09",tpOpenSingleBlockTitle:"\u70B9\u51FB\u67E5\u770B\u8BE6\u60C5\uFF08\u53CC\u51FB\u6253\u5F00\u5BF9\u8BDD\uFF09",tpScrubActiveMsgs:"{count} \u6761\u6D3B\u8DC3\u6D88\u606F",tpScrubGapTag:"\u95F4\u9699\u5F52\u5C5E",tpScrubHintSingle:"\u70B9\u51FB\u5C55\u5F00\u5E76\u9AD8\u4EAE\u6B64\u6D88\u606F\u884C",tpScrubHintMulti:"\u70B9\u51FB\u5C55\u5F00\u5E76\u9AD8\u4EAE\u5168\u90E8 {count} \u6761\u5E76\u884C\u6D88\u606F",optionsDisplayTitle:"\u663E\u793A\u4E0E\u8FC7\u6EE4",optIncludeArchived:"\u663E\u793A\u5DF2\u5F52\u6863\u4F1A\u8BDD",optHideShortBlocks:"\u9690\u85CF\u6781\u77ED\u5BF9\u8BDD\uFF081\u8F6E\u22642\u5206\uFF09",optShowMessageBadge:"\u5361\u7247\u663E\u793A\u6D88\u606F\u6761\u6570\u5FBD\u7AE0",optHideWeekMsgTime:"\u5468\u89C6\u56FE\u9690\u85CF\u6D88\u606F\u65F6\u95F4",optIncludeSidechat:"\u5305\u542B\u987A\u4FBF\u95EE\uFF08Sidechat\uFF09",optIncludeSubagent:"\u5305\u542B\u5B50\u667A\u80FD\u4F53",optIncludeInternal:"\u5305\u542B\u5185\u90E8 Agent \u5DE5\u4F5C\u533A",optShowNight:"\u663E\u793A 00:00\u201324:00 \u5168\u5929",manageHiddenWorkspaces:"\u7BA1\u7406\u9690\u85CF\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u8FC7\u6EE4\u2026",nightBanner:"\u5F53\u524D\u89C6\u56FE\u6709 {count} \u6761\u591C\u95F4\u8BB0\u5F55\uFF0800:00\u201308:00 \u6216 20:00\u201324:00\uFF09",expand24h:"\u5C55\u5F00 24 \u5C0F\u65F6\u89C6\u56FE",loadErrorPrefix:"\u65E5\u7A0B\u52A0\u8F7D\u5931\u8D25\uFF1A",retry:"\u91CD\u8BD5",unavailableTitle:"\u4F1A\u8BDD\u65E5\u7A0B\u6682\u4E0D\u53EF\u7528",unavailableDesc:"Host \u4F1A\u8BDD\u65E5\u7A0B\u670D\u52A1\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u3002",dockAgenda:"\u6E05\u5355",dockFilter:"\u7B5B\u9009",granularityToMessage:"\u5207\u6362\u4E3A\u9010\u6761\u7528\u6237\u6D88\u606F\u663E\u793A",granularityToBlock:"\u5207\u6362\u4E3A\u6309\u65F6\u95F4\u5757\u805A\u5408\u663E\u793A",granularityBlockBadge:"\u5757",granularityMsgBadge:"\u6761",agendaEmptyDay:"\u65E0\u8BB0\u5F55",agendaNoMatch:"\u65E0\u5339\u914D\u8BB0\u5F55",filterWorkspaces:"\u5DE5\u4F5C\u533A",filterShowAll:"\u5168\u90E8",filterActiveOnly:"\u672C\u671F",filterSort:"\u6392\u5E8F",sortUpdatedAt:"\u6309\u6700\u8FD1\u6D3B\u8DC3",sortCreatedAt:"\u6309\u521B\u5EFA\u65F6\u95F4",sortName:"\u6309\u540D\u79F0",selectAll:"\u5168\u9009",deselectAll:"\u5168\u4E0D\u9009",soloAction:"\u4EC5\u770B",noActiveWorkspaces:"\u5F53\u524D\u65F6\u95F4\u7A97\u53E3\u5185\u65E0\u6D3B\u8DC3\u5DE5\u4F5C\u533A",changeSwatchTitle:"\u5207\u6362\u5DE5\u4F5C\u533A\u989C\u8272",customColorPickTitle:"\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u5668\u9009\u62E9\u81EA\u5B9A\u4E49\u989C\u8272",customColorHexAria:"\u8F93\u5165\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C",resetDefaultColor:"\u6062\u590D\u9ED8\u8BA4",msgCountUnit:"{count}\u6761",msgCountScrollOn:"{count}\u6761 \u2195",turnCountUnit:"{count}\u8F6E",unlockCardScrollTitle:"\u70B9\u51FB\u5207\u6362\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5168\u90E8 {count} \u6761\u6D88\u606F",lockCardScrollTitle:"\u70B9\u51FB\u6536\u8D77\u5757\u5185\u6EDA\u52A8",moreMessagesTall:"+ \u5176\u4F59 {count} \u6761\u6D88\u606F",moreMessagesShortTitle:"\u70B9\u51FB\u5207\u6362\u5230\u5757\u5185\u6EDA\u52A8\u67E5\u770B\u5176\u4F59 {count} \u6761\u6D88\u606F",foldedWakeupTooltip:"\u542B {count} \u6B21\u540E\u53F0\u5524\u9192\u5DF2\u81EA\u52A8\u6298\u53E0",foldedWakeupBadge:"+{count} \u5524\u9192",scheduledCronTag:"\u5B9A\u65F6",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} \u5206\u652F",forkSharedTitle:"\u6B64\u6BB5\u5386\u53F2\u4E0E\u5176\u4ED6 {count} \u4E2A\u5206\u652F\u5171\u4EAB\uFF0C\u5DF2\u6309\u6D3B\u8DC3\u4E3B\u7EBF\u4F18\u5148\u5F52\u5C5E\u5230\u672C\u4F1A\u8BDD",liveBadge:"\u8FDB\u884C\u4E2D",archivedBadge:"\u5DF2\u5F52\u6863",sidechatBadge:"\u987A\u4FBF\u95EE",subagentBadge:"\u5B50\u667A\u80FD\u4F53",internalBadge:"\u5185\u90E8",popoverMessagesHeader:"\u65F6\u95F4\u5757\u5185\u7528\u6237\u6D88\u606F\uFF08{count}\uFF09",popoverFilesHeader:"\u6D89\u53CA\u6587\u4EF6\uFF08{count}\uFF09",popoverLoading:"\u6B63\u5728\u52A0\u8F7D\u6D88\u606F\u8BE6\u60C5\u2026",popoverLoadError:"\u52A0\u8F7D\u8BE6\u60C5\u5931\u8D25",popoverNoMessages:"\u8BE5\u65F6\u95F4\u5757\u6682\u65E0\u7528\u6237\u6D88\u606F\u6587\u672C",popoverOpenChat:"\u5728\u5BF9\u8BDD\u9875\u6253\u5F00",popoverArchive:"\u5F52\u6863\u4F1A\u8BDD",popoverUnarchive:"\u53D6\u6D88\u5F52\u6863",popoverDraggingHint:"\u6309\u4F4F\u9876\u680F\u53EF\u62D6\u52A8",fileOpenSidebarTitle:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8\uFF08\u82E5\u4E0D\u53EF\u7528\u5C06\u7528\u7CFB\u7EDF\u6253\u5F00\uFF09",fileOpenOsTitle:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileCopyPathTitle:"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",fileCopiedToast:"\u5DF2\u590D\u5236\u8DEF\u5F84",fileMenuPreview:"\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u9884\u89C8",fileMenuOpenOs:"\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",fileMenuCopyPath:"\u590D\u5236\u5B8C\u6574\u8DEF\u5F84",settingsSubtitle:"\u88AB\u6392\u9664\u7684\u5DE5\u4F5C\u533A\u4E0E\u6807\u9898\u5173\u952E\u8BCD\u4F1A\u8BDD\u4E0D\u4F1A\u51FA\u73B0\u5728\u65E5\u7A0B\u3001\u8FC7\u6EE4\u5217\u8868\u548C\u51C0\u6295\u5165\u7EDF\u8BA1\u4E2D\uFF1B\u672A\u5F52\u5C5E\u4EFB\u4F55\u5DE5\u4F5C\u533A\u7684\u6E38\u79BB/\u540E\u53F0\u4F1A\u8BDD\u5DF2\u81EA\u52A8\u6392\u9664\u3002",settingsKnownTitle:"\u5DF2\u77E5\u5DE5\u4F5C\u533A\uFF08\u52FE\u9009\u4EE5\u6C38\u4E45\u9690\u85CF\uFF09",settingsNoKnownWorkspaces:"\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u7684\u5DE5\u4F5C\u533A",settingsHiddenByPrefixTag:"\u5DF2\u88AB\u8DEF\u5F84\u89C4\u5219\u9690\u85CF",settingsPrefixTitle:"\u6309\u76EE\u5F55\u8DEF\u5F84\u524D\u7F00\u6C38\u4E45\u9690\u85CF",settingsPrefixDesc:"\u5339\u914D\u8BE5\u76EE\u5F55\u53CA\u5176\u5168\u90E8\u5B50\u76EE\u5F55\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u4E0E\u659C\u6760\u65B9\u5411\uFF09\u3002",settingsPrefixPlaceholder:"\u4F8B\u5982\uFF1AD:\\scratch \u6216 /tmp/demos",settingsAddPrefix:"\u6DFB\u52A0\u89C4\u5219",settingsRemovePrefix:"\u79FB\u9664",settingsNoPrefixes:"\u6682\u65E0\u81EA\u5B9A\u4E49\u8DEF\u5F84\u524D\u7F00\u89C4\u5219",settingsKeywordTitle:"\u6309\u4F1A\u8BDD\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4",settingsKeywordDesc:"\u4F1A\u8BDD\u6807\u9898\u6216\u9996\u6761\u6D88\u606F\u5305\u542B\u4EFB\u4E00\u5173\u952E\u8BCD\u65F6\u6C38\u4E45\u9690\u85CF\uFF08\u4E0D\u533A\u5206\u5927\u5C0F\u5199\uFF09\u3002",settingsKeywordPlaceholder:"\u4F8B\u5982\uFF1A\u6458\u8981\u5668\u3001\u6D4B\u8BD5\u3001\u9762\u5305\u673A",settingsAddKeyword:"\u6DFB\u52A0\u5173\u952E\u8BCD",settingsNoKeywords:"\u6682\u65E0\u6807\u9898\u5173\u952E\u8BCD\u8FC7\u6EE4\u89C4\u5219",settingsInternalTitle:"\u5185\u90E8\u5DE5\u4F5C\u533A\u8FC7\u6EE4",settingsInternalToggle:"\u9ED8\u8BA4\u9690\u85CF\u63D2\u4EF6\u5185\u90E8\u5DE5\u4F5C\u533A\uFF08internal-workspace/* \u7B49\uFF09",settingsCacheTitle:"\u672C\u5730 SQLite \u6D3E\u751F\u7D22\u5F15\u7F13\u5B58",settingsCacheMeta:"\u5DF2\u7D22\u5F15 {sessions} \u4E2A\u4F1A\u8BDD \xB7 {turns} \u6761\u8F6E\u6B21 \xB7 {size}",settingsRebuildCache:"\u91CD\u5EFA\u7D22\u5F15\u7F13\u5B58",settingsRebuildingCache:"\u6B63\u5728\u91CD\u5EFA\u2026",settingsRebuildDone:"\u7F13\u5B58\u5DF2\u6E05\u7A7A\uFF0C\u5C06\u5728\u4E0B\u6B21\u67E5\u770B\u65E5\u7A0B\u65F6\u81EA\u52A8\u91CD\u5EFA\u3002",settingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",settingsClose:"\u5173\u95ED",modalCloseAria:"\u5173\u95ED\u8BBE\u7F6E\u7A97\u53E3",unitHour:"h",unitMin:"m",weekdayShort:["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],weekdayFull:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"]},en:{pluginTitle:"Session Calendar",settingsTitle:"Session Calendar",today:"Today",prevPeriod:"Previous period",nextPeriod:"Next period",prevMonth:"Previous month",nextMonth:"Next month",expandSidebar:"Expand calendar sidebar",collapseSidebar:"Collapse calendar sidebar",netLabel:"Net",netTooltipSimple:"Net duration {net}",netTooltipParallel:"Net {net} \xB7 Raw {raw} \xB7 Parallel +{overlap}",syncingShort:"Syncing\u2026",syncingProgress:"Syncing {synced}/{total}",syncBannerFull:"Indexing sessions ({synced}/{total})\u2026 Initial scan may take a few seconds and refreshes automatically.",syncBannerLoading:"Loading schedule\u2026",spanDay:"Day",span3Day:"3 Days",spanWeek:"Week",layoutToTransposed:"Switch to transposed view (dates as rows, time as columns)",layoutToVertical:"Switch to standard vertical view (dates as columns, time as rows)",weekDaysPill:"{count}d",weekDaysPillWithTemp:"{count}d \xB7 temp",weekDaysPillTitle:"Some weekdays are hidden in Week view \u2014 click to configure",searchPlaceholder:"Search messages, titles, workspaces\u2026",options:"Options",closePanelTitle:"Close & return to conversation (Esc)",closePanelAction:"Back to Chat",optionsGapTitle:"Silent Gap Clustering",optionsBlockLabelTitle:"Default Block Label",blockLabelSession:"Session Title",blockLabelWorkspace:"Workspace",optionsWeekdaysTitle:"Week View Days",optionsWeekdaysCount:"{count}/7 days",optionsWeekdaysOnlyWeek:"Week view only",presetWorkweek:"Workweek (5d)",presetFullWeek:"Full week (7d)",keepAtLeastOneWeekday:"Keep at least 1 day visible",tempRevealedTag:"Temp",tempRehideTitle:"Hide again immediately",tpHeaderTitle:"Sessions & Messages",tpExpandAllMsgs:"Expand all",tpCollapseAllMsgs:"Collapse all",tpResizeTitle:"Drag to resize left table",tpDayCollapsedTag:"Folded",tpDayBlocksCount:"{count} blk",tpDayEmpty:"No sessions on this day",tpToggleDayTitle:"Click to collapse/expand day",tpToggleBlockTitle:"Click to expand/collapse messages (double-click to open chat)",tpOpenSingleBlockTitle:"Click to inspect details (double-click to open chat)",tpScrubActiveMsgs:"{count} active",tpScrubGapTag:"Gap",tpScrubHintSingle:"Click to expand & highlight this message",tpScrubHintMulti:"Click to expand & highlight all {count} parallel messages",optionsDisplayTitle:"Display & Filters",optIncludeArchived:"Show archived sessions",optHideShortBlocks:"Hide short chats (1 turn \u22642m)",optShowMessageBadge:"Show message count badge",optHideWeekMsgTime:"Hide message times in Week view",optIncludeSidechat:"Include Sidechat",optIncludeSubagent:"Include subagents",optIncludeInternal:"Include internal agent workspaces",optShowNight:"Show full 00:00\u201324:00 day",manageHiddenWorkspaces:"Manage hidden workspaces & title filters\u2026",nightBanner:"{count} night item(s) outside 08:00\u201320:00 in this view",expand24h:"Show 24-hour view",loadErrorPrefix:"Failed to load schedule: ",retry:"Retry",unavailableTitle:"Session Calendar Unavailable",unavailableDesc:"The Host schedule service is not ready yet. Please retry shortly.",dockAgenda:"Agenda",dockFilter:"Filter",granularityToMessage:"Switch to per-message Agenda",granularityToBlock:"Switch to per-block Agenda",granularityBlockBadge:"Blk",granularityMsgBadge:"Msg",agendaEmptyDay:"No records",agendaNoMatch:"No matches",filterWorkspaces:"Workspaces",filterShowAll:"All",filterActiveOnly:"Active",filterSort:"Sort",sortUpdatedAt:"Recently active",sortCreatedAt:"Created time",sortName:"Name",selectAll:"All",deselectAll:"None",soloAction:"Only",noActiveWorkspaces:"No active workspaces in this window",changeSwatchTitle:"Pick workspace color",customColorPickTitle:"Pick custom color",customColorHexAria:"Hex color code",resetDefaultColor:"Reset default",msgCountUnit:"{count}",msgCountScrollOn:"{count} \u2195",turnCountUnit:"{count}t",unlockCardScrollTitle:"Scroll inside card to view all {count} messages",lockCardScrollTitle:"Collapse in-card scroll",moreMessagesTall:"+ {count} more messages",moreMessagesShortTitle:"Click to scroll through {count} more messages",foldedWakeupTooltip:"{count} background wakeup(s) folded",foldedWakeupBadge:"+{count} auto",scheduledCronTag:"Cron",scheduledWebhookTag:"Webhook",forkSharedBadge:"+{count} fork",forkSharedTitle:"Shared with {count} other fork(s); assigned to active mainline",liveBadge:"Live",archivedBadge:"Archived",sidechatBadge:"Sidechat",subagentBadge:"Subagent",internalBadge:"Internal",popoverMessagesHeader:"User messages in block ({count})",popoverFilesHeader:"Touched files ({count})",popoverLoading:"Loading details\u2026",popoverLoadError:"Failed to load details",popoverNoMessages:"No user prompt text in this time block",popoverOpenChat:"Open in Chat",popoverArchive:"Archive",popoverUnarchive:"Unarchive",popoverDraggingHint:"Drag header to move",fileOpenSidebarTitle:"Preview in session right sidebar (falls back to OS open)",fileOpenOsTitle:"Open with default system app",fileCopyPathTitle:"Copy file path",fileCopiedToast:"Copied path",fileMenuPreview:"Preview in right sidebar",fileMenuOpenOs:"Open in OS",fileMenuCopyPath:"Copy full path",settingsSubtitle:"Excluded workspaces and title-keyword matches never appear in the calendar, filters, or net duration. Detached non-workspace sessions are automatically excluded.",settingsKnownTitle:"Known Workspaces (check to permanently hide)",settingsNoKnownWorkspaces:"No registered workspaces detected yet",settingsHiddenByPrefixTag:"Hidden by path prefix",settingsPrefixTitle:"Hide by Directory Path Prefix",settingsPrefixDesc:"Matches the directory and all subdirectories (case- and slash-insensitive).",settingsPrefixPlaceholder:"e.g. D:\\scratch or /tmp/demos",settingsAddPrefix:"Add Rule",settingsRemovePrefix:"Remove",settingsNoPrefixes:"No custom path prefix rules",settingsKeywordTitle:"Filter by Session Title Keyword",settingsKeywordDesc:"Permanently hides sessions whose title or opening prompt contains any keyword (case-insensitive).",settingsKeywordPlaceholder:"e.g. summarizer, smoke test, scratch",settingsAddKeyword:"Add Keyword",settingsNoKeywords:"No title keyword rules",settingsInternalTitle:"Internal Workspace Filtering",settingsInternalToggle:"Hide plugin internal workspaces by default (internal-workspace/*)",settingsCacheTitle:"Local SQLite Derived Index Cache",settingsCacheMeta:"{sessions} sessions \xB7 {turns} turns \xB7 {size}",settingsRebuildCache:"Rebuild Index Cache",settingsRebuildingCache:"Rebuilding\u2026",settingsRebuildDone:"Index cache cleared. It will rebuild automatically on next schedule load.",settingsSaved:"Settings saved",settingsClose:"Close",modalCloseAria:"Close settings modal",unitHour:"h",unitMin:"m",weekdayShort:["S","M","T","W","T","F","S"],weekdayFull:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}};function Ke(e){let t=ut[e]||ut.zh;return function(o,r){let l=String(t[o]??ut.zh[o]??o);return r?l.replace(/\{(\w+)\}/g,(a,i)=>r[i]!=null?String(r[i]):`{${i}}`):l}}function co(e){let t=Math.max(0,Number(e)||0);return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(2)} MB`}var Hr="/api/session-cal/rpc";function uo(e=Hr){return async function(n,o={}){let r=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:n,payload:o})}),l=null;try{l=await r.json()}catch{l=null}if(!r.ok){let a=l&&typeof l=="object"&&typeof l.error=="string"?String(l.error):`HTTP ${r.status}`;throw new Error(a)}return l}}function Xt(e,t){if(!e||typeof e.get!="function")return null;try{return e.get(t)||null}catch{return null}}function Tn(e,t){let n=String(e||"").trim();if(!n)return"";if(/^[a-zA-Z]:[\\/]/.test(n)||n.startsWith("\\\\")||n.startsWith("/"))return n;let o=String(t||"").trim().replace(/[\\/]+$/,"");if(!o)return n;let r=o.includes("\\")?"\\":"/",l=n.replace(/^\.[\\/]/,"").replace(/[\\/]+/g,r);return`${o}${r}${l}`}function Or(e,t,n){let o=String(e||"").trim(),r=String(t||"").trim().replace(/\\/g,"/").replace(/^\.\//,""),l=String(n||"").trim().replace(/\\/g,"/").replace(/\/+$/,"");if(l){let i=r.toLowerCase(),h=l.toLowerCase();i===h?r="":i.startsWith(`${h}/`)&&(r=r.slice(l.length+1))}let a=r.split("/").filter(i=>i.length>0).map(i=>encodeURIComponent(i)).join("/");return`dsh-resource://file/session/${encodeURIComponent(o)}/${a}`}function Cn(e,t){let n=String(t||"").trim();if(!n)return!1;let o=Xt(e,"uiWorkspace");if(!o||typeof o.openSession!="function")return!1;try{return o.openSession(n),!0}catch{return!1}}function po(e){let t=Xt(e,"layout");return!!(t&&typeof t.selectPanel=="function")}function Ms(e){let t=Xt(e,"layout");if(!t||typeof t.selectPanel!="function")return!1;try{return t.selectPanel(null),(t.panelInfo&&typeof t.panelInfo.getSnapshot=="function"?t.panelInfo.getSnapshot()?.activePanelId:void 0)==="session-cal"&&t.selectPanel("conversation"),!0}catch{try{return t.selectPanel("conversation"),!0}catch{return!1}}}function Ss(e){if(typeof e=="string")return e.trim();if(e&&typeof e=="object"){let t=e;return String(t.sessionId||t.id||"").trim()}return""}function $r(e,t,n=4e3){return!e||typeof e.getSnapshot!="function"?new Promise(o=>setTimeout(()=>o(!0),120)):Ss(e.getSnapshot())===t?Promise.resolve(!0):typeof e.subscribe!="function"?new Promise(o=>setTimeout(()=>o(!0),180)):new Promise(o=>{let r=!1,l,a=h=>{if(!r){if(r=!0,clearTimeout(i),typeof l=="function")try{l()}catch{}o(h)}},i=setTimeout(()=>{a(Ss(e.getSnapshot?.())===t)},n);try{l=e.subscribe(()=>{Ss(e.getSnapshot?.())===t&&a(!0)})}catch{a(!1)}})}async function go(e,t){let n=String(t.sessionId||"").trim(),o=Tn(t.filePath,t.workspacePath),r=Xt(e,"sidebarRight");if(n&&r&&typeof r.openResource=="function"&&Cn(e,n)&&await $r(r.mounted,n,t.waitTimeoutMs??4e3))try{let i=Or(n,t.filePath,t.workspacePath);return await Promise.resolve(r.openResource(i)),{ok:!0,via:"sidebarRight"}}catch{}if(o&&typeof t.fallbackOpenPath=="function")try{return await t.fallbackOpenPath(o),{ok:!0,via:"hostOpenPath"}}catch{return{ok:!1,via:"none"}}return{ok:!1,via:"none"}}var c=Kt(_t("react"),1);var Wa=Object.freeze({"runtime-context":!0,"repeat-tool-reminder":!0,"goal-continuation":!0,"background-command-completed":!0,"team-member-completed":!0,"session-compaction":!0,"system-reminder":!0}),Ha=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0}),Oa=Object.freeze({"agent-message":!0,cron:!0,schedule:!0,webhook:!0}),$a=Object.freeze({"subagent-settled":!0,"tool-jobs":!0,goal:!0,"agent-message":!0}),za=Object.freeze({cron:!0,schedule:!0,webhook:!0});var Nn=Object.freeze(["teal","ochre","indigo","terracotta","moss","plum","umber","steel","coral","jade","cyan","violet","amber","rose","olive","slate"]);var qa=Object.freeze([15,30,60]),bt=64,Jn=42;var zr=6e4;function Ts(e){let t=String(e||"").trim().toLowerCase(),n=2166136261;for(let r=0;r<t.length;r+=1)n^=t.charCodeAt(r),n=Math.imul(n,16777619);let o=(n>>>0)%Nn.length;return Nn[o]}function Fr(e){return typeof e=="number"&&Number.isFinite(e)?Math.max(-840,Math.min(840,Math.round(e))):new Date().getTimezoneOffset()}function Pn(e,t){let n=Fr(t),o=new Date(e-n*zr),r=o.getUTCFullYear(),l=String(o.getUTCMonth()+1).padStart(2,"0"),a=String(o.getUTCDate()).padStart(2,"0");return`${r}-${l}-${a}`}function Et(e){let t=Array.isArray(e)?e:[];if(t.length===0)return{netMinutes:0,rawMinutes:0,overlapMinutes:0};let n=new Map,o=0;for(let l of t){if(!l||!l.date)continue;let a=Math.max(0,Math.min(1440,Number(l.startMin)||0)),i=Math.max(a+1,Math.min(1440,Number(l.endMin)||a+1));o+=i-a;let h=n.get(l.date);h||(h=[],n.set(l.date,h)),h.push([a,i])}let r=0;for(let l of n.values()){l.sort((h,g)=>h[0]-g[0]||h[1]-g[1]);let a=l[0][0],i=l[0][1];for(let h=1;h<l.length;h+=1){let[g,m]=l[h];g<=i?m>i&&(i=m):(r+=i-a,a=g,i=m)}r+=i-a}return{netMinutes:Math.round(r),rawMinutes:Math.round(o),overlapMinutes:Math.max(0,Math.round(o-r))}}function Cs(e,t={}){let n=Array.isArray(e)?e.slice():[];if(n.length===0)return[];let o=t.pxPerHour||bt,l=(t.minBlockPx||Jn)/o*60,a=b=>Math.max(b.endMin,b.startMin+l);n.sort((b,d)=>b.startMin-d.startMin||a(d)-a(b)||b.id.localeCompare(d.id));let i=[],h=[n[0]],g=a(n[0]);for(let b=1;b<n.length;b+=1){let d=n[b];if(d.startMin<g){h.push(d);let C=a(d);C>g&&(g=C)}else i.push(h),h=[d],g=a(d)}i.push(h);let m=[];for(let b of i){let d=[],C=[];for(let D of b){let $=-1;for(let P=0;P<d.length;P+=1)if(d[P]<=D.startMin){$=P;break}$===-1?($=d.length,d.push(a(D))):d[$]=a(D),C.push({block:D,col:$})}let L=Math.max(1,d.length);for(let D of C)m.push({...D.block,col:D.col,totalCols:L})}return m}function ho(e,t){let n=new Map;for(let r of e){if(!r||!r.date||!r.workspaceId)continue;let l=n.get(r.date);l||(l=new Map,n.set(r.date,l)),l.set(r.workspaceId,(l.get(r.workspaceId)||0)+Math.max(1,r.durationMin||1))}let o={};for(let[r,l]of n.entries()){let a=Array.from(l.entries()).sort((i,h)=>h[1]-i[1]||i[0].localeCompare(h[0])).slice(0,3).map(([i])=>({workspaceId:i,swatch:t&&t.get(i)||Ts(i)}));a.length>0&&(o[r]=a)}return o}var bo=Object.freeze(Nn.map(e=>Object.freeze({key:e,cssVar:`--sc-ws-${e}`,bgVar:`--sc-ws-${e}-bg`}))),_r=Object.freeze({dark:Object.freeze({teal:"#5da89a",ochre:"#d49c54",indigo:"#7c92e6",terracotta:"#d47b66",moss:"#84b36d",plum:"#b482cc",umber:"#b38e72",steel:"#7ba3c4",coral:"#db7485",jade:"#54b080",cyan:"#54aac2",violet:"#9982e0",amber:"#cbb34c",rose:"#cf7ba8",olive:"#9fb255",slate:"#909ba8"}),light:Object.freeze({teal:"#2d7d70",ochre:"#a86c1c",indigo:"#465cc2",terracotta:"#b54d38",moss:"#4d8038",plum:"#824d9e",umber:"#855e42",steel:"#3f6f96",coral:"#b84458",jade:"#247d50",cyan:"#1e7a94",violet:"#664cb8",amber:"#8f7614",rose:"#9c4876",olive:"#687a20",slate:"#5a6573"})});function Ps(e){return typeof e=="string"&&Nn.includes(e)}function gn(e){if(typeof e!="string")return null;let t=e.trim().toLowerCase(),n=t.startsWith("#")?t.slice(1):t;return/^[0-9a-f]{6}$/.test(n)?`#${n}`:/^[0-9a-f]{3}$/.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`:null}function Is(e){if(typeof e!="string")return null;let t=e.trim().toLowerCase();return Ps(t)?t:gn(t)}function vo(e){let t=Number.parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function fo(e,t,n){let o=l=>Math.max(0,Math.min(255,Math.round(l))),r=l=>o(l).toString(16).padStart(2,"0");return`#${r(e)}${r(t)}${r(n)}`}function Ns(e,t,n){let o=r=>{let l=r/255;return l<=.03928?l/12.92:((l+.055)/1.055)**2.4};return .2126*o(e)+.7152*o(t)+.0722*o(n)}function mo(e,t,n){let o=e/255,r=t/255,l=n/255,a=Math.max(o,r,l),i=Math.min(o,r,l),h=(a+i)/2;if(a===i)return[0,0,h];let g=a-i,m=h>.5?g/(2-a-i):g/(a+i),b=0;return a===o?b=(r-l)/g+(r<l?6:0):a===r?b=(l-o)/g+2:b=(o-r)/g+4,[b/6,m,h]}function Zn(e,t,n){if(t===0){let a=n*255;return[a,a,a]}let o=(a,i,h)=>{let g=h;return g<0&&(g+=1),g>1&&(g-=1),g<1/6?a+(i-a)*6*g:g<1/2?i:g<2/3?a+(i-a)*(2/3-g)*6:a},r=n<.5?n*(1+t):n+t-n*t,l=2*n-r;return[o(l,r,e+1/3)*255,o(l,r,e)*255,o(l,r,e-1/3)*255]}function Kr(e,t){let[n,o,r]=vo(e),l=Ns(n,o,r);if(t==="dark"&&l<.14){let[a,i,h]=mo(n,o,r),g=h,m=.92,b=Zn(a,i,m);for(let d=0;d<10;d+=1){let C=(g+m)/2,L=Zn(a,i,C);Ns(L[0],L[1],L[2])>=.22?(b=L,m=C):g=C}return fo(b[0],b[1],b[2])}if(t==="light"&&l>.62){let[a,i,h]=mo(n,o,r),g=.12,m=h,b=Zn(a,i,g);for(let d=0;d<10;d+=1){let C=(g+m)/2,L=Zn(a,i,C);Ns(L[0],L[1],L[2])<=.26?(b=L,g=C):m=C}return fo(b[0],b[1],b[2])}return e}function yo(e,t="zh"){return Qn[t]&&Qn[t][e]||Qn.zh[e]||e}function Bs(e){return e&&e.defaultSwatch&&Ps(e.defaultSwatch)?e.defaultSwatch:Ts(String(e&&(e.path||e.id)||""))}function Ve(e,t,n="dark"){let o=String(e&&e.id||""),r=o&&t&&Object.prototype.hasOwnProperty.call(t,o)?Is(t[o]):null,l=r||Bs(e),a=r!==null;if(Ps(l)){let b=`var(--sc-ws-${l})`;return{value:l,isCustom:!1,isOverridden:a,barCss:b,bgCss:`var(--sc-ws-${l}-bg)`,textCss:b,hexPreview:_r[n][l]}}let[i,h,g]=vo(l);return{value:l,isCustom:!0,isOverridden:a,barCss:l,bgCss:`rgba(${i}, ${h}, ${g}, ${n==="light"?.12:.2})`,textCss:Kr(l,n),hexPreview:l}}function Ne(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!t){let n=new Date;return new Date(n.getFullYear(),n.getMonth(),n.getDate())}return new Date(Number(t[1]),Number(t[2])-1,Number(t[3]))}function In(e){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${o}`}function Qt(e,t){let n=Ne(e);return n.setDate(n.getDate()+Math.trunc(Number(t)||0)),In(n)}function Bn(e,t){let n=Ne(e),o=Ne(t),r=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),l=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate());return Math.round((r-l)/864e5)}function pn(e){let t=Ne(e),n=t.getDay(),o=n===0?-6:1-n;return t.setDate(t.getDate()+o),In(t)}function Jt(e,t){let n=Bn(e,t),o=Math.ceil(n/3);return Qt(t,o*3)}function hn(e,t,n,o){let r=e||n||Pn(Date.now());if(t==="day")return[r];if(t==="week"){let i=pn(r),h=Array.from({length:7},(L,D)=>Qt(i,D)),g=o?.hiddenWeekdays,m=g instanceof Set?g:Array.isArray(g)?new Set(g):null;if(!m||m.size===0)return h;let b=o?.tempRevealedDates,d=b instanceof Set?b:Array.isArray(b)?new Set(b):null,C=h.filter(L=>{if(d&&d.has(L))return!0;let D=Ne(L).getDay();return!m.has(D)});return C.length>0?C:h}let a=Jt(r,n||r);return[Qt(a,-2),Qt(a,-1),a]}function es(e,t){if(!Array.isArray(t)||t.length===0||t.includes(e))return e;let n=t[0],o=Math.abs(Bn(n,e));for(let r=1;r<t.length;r+=1){let l=t[r],a=Math.abs(Bn(l,e));a<o&&(o=a,n=l)}return n}function Rr(e,t,n){let o=[];for(let l of e){if(!l||l.endMin<=t||l.startMin>=n)continue;let a=Math.max(t,l.startMin),i=Math.min(n,l.endMin);i>a&&o.push([a,i])}if(o.length===0)return[];o.sort((l,a)=>l[0]-a[0]||l[1]-a[1]);let r=[{startMin:o[0][0],endMin:o[0][1]}];for(let l=1;l<o.length;l+=1){let a=r[r.length-1];o[l][0]<=a.endMin?a.endMin=Math.max(a.endMin,o[l][1]):r.push({startMin:o[l][0],endMin:o[l][1]})}return r}function xo(e,t,n,o=5.5){let r=Math.max(1,n-t),l=Rr(e,t,n),a=[];for(let i=0;i<l.length;i+=1){let h=l[i],g=(h.endMin-t)/r*100;(i+1<l.length?(l[i+1].startMin-t)/r*100:100)-g<o||a.push({startMin:h.startMin,endMin:h.endMin,durationMin:h.endMin-h.startMin,endPct:g})}return a}function qt(e,t){return`${e}#${t}`}function ts(e){let{current:t,anchorDate:n,targetIso:o,span:r,hiddenWeekdays:l,allowReveal:a}=e,i=pn(n)===pn(o);return a&&r==="week"&&l.has(Ne(o).getDay())?i?t.includes(o)?t.slice():[...t,o]:[o]:i?t.slice():[]}function En(e){return{index:1,turn:e.firstTurn||1,endTurn:e.firstTurn||1,turnSpan:Math.max(1,e.turnCount||1),seq:e.firstSeq||e.startSeq,startSeq:e.startSeq,endSeq:e.endSeq,startTs:e.startTs,endTs:e.endTs,startMin:e.startMin,endMin:e.endMin,triggerKind:"human",isScheduled:!1,isFallback:!0,userPreview:e.title||e.sessionTitle||"",replyPreview:e.snippet||"",foldedCount:e.foldedWakeupCount||0,foldedKinds:[],files:e.files||[],fileCount:e.fileCount||0,isInFlight:e.isLive}}function wo(e,t,n,o){let r=Math.max(0,Number(n)||0),l=[];for(let a of e){if(!a||o&&(a.endMin<=o.startMin||a.startMin>=o.endMin))continue;let i=o?Math.max(o.startMin,a.startMin):a.startMin,h=o?Math.min(o.endMin,a.endMin):a.endMin;if(i-r>t||h+r<t)continue;let g=Array.isArray(a.messages)&&a.messages.length>0?a.messages:[En(a)],m=[];for(let b=0;b<g.length;b+=1){let d=g[b],C=d.startMin,L=Math.max(d.endMin||d.startMin+5,d.startMin+2);C-r<=t&&L+r>=t&&m.push({block:a,msg:d,msgIdx:d.index||b+1,viaGap:!1})}if(m.length>0)l.push(...m);else{let b=0;for(let C=0;C<g.length&&g[C].startMin<=t;C+=1)b=C;let d=g[b];l.push({block:a,msg:d,msgIdx:d.index||b+1,viaGap:!0})}}return l.sort((a,i)=>a.msg.startMin-i.msg.startMin||a.block.startMin-i.block.startMin||a.msgIdx-i.msgIdx),l}function Es(e,t){let o=new Date(e,t,1).getDay(),r=o===0?6:o-1,l=new Date(e,t,1-r),a=[];for(let i=0;i<42;i+=1){let h=new Date(l.getFullYear(),l.getMonth(),l.getDate()+i),g=h.getDay();a.push({iso:In(h),day:h.getDate(),inMonth:h.getMonth()===t&&h.getFullYear()===e,isWeekend:g===0||g===6})}return a}function Ls(e,t,n=[]){let o=new Date(e,t,1),r=new Date(e,t+1,0),l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-21),a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+35),i=In(l),h=In(a);for(let b of n)b&&(b<i&&(i=b),b>h&&(h=b));let g=Math.min(180,Math.max(1,Bn(h,i)+1)),m=[];for(let b=0;b<g;b+=1)m.push(Qt(i,b));return m}function ko(e,t,n){let o=Ls(t,n,e),r=Es(t,n),l=o[0]||e[0]||Pn(Date.now()),a=o[o.length-1]||e[e.length-1]||l,i=r[0].iso,h=r[r.length-1].iso,g=b=>Ne(b).getTime(),m=b=>{let d=Ne(b);return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime()-1};return{rangeStartMs:g(l),rangeEndMs:m(a),monthStartMs:g(i),monthEndMs:m(h),tzOffsetMin:new Date().getTimezoneOffset()}}function kt(e,t){let n=String(t||"").trim().toLowerCase();return n?`${e.userPreview||""}
${e.replyPreview||""}`.toLowerCase().includes(n):!0}function qr(e,t){let n=String(t||"").trim().toLowerCase();if(!n||`${e.title||""}
${e.sessionTitle||""}
${e.workspaceName||""}
${e.snippet||""}`.toLowerCase().includes(n))return!0;if(Array.isArray(e.messages)){for(let r of e.messages)if(kt(r,n))return!0}return!1}function fn(e,t={}){let n=Array.isArray(e)?e:[],o=Array.isArray(t.visibleDates)?new Set(t.visibleDates):null,r=t.ignoreWorkspaceVisibility?null:t.visibleWorkspaces||null,l=t.includeArchived!==!1,a=t.hideShortBlocks===!0,i=String(t.query||"").trim();return n.filter(h=>!(!h||o&&!o.has(h.date)||!l&&h.archived||a&&!h.isLive&&(h.turnCount||0)<=1&&(h.durationMin||0)<=2||r&&h.workspaceId&&r[h.workspaceId]===!1||i&&!qr(h,i)))}function So(e,t={}){let n=fn(e,{...t,ignoreWorkspaceVisibility:!0}),o=new Set;for(let r of n)r.workspaceId&&o.add(r.workspaceId);return o}function Mo(e,t={},n){let o=fn(e,{...t,visibleDates:void 0}),r=null;if(n&&n.size>0){r=new Map;for(let[l,a]of n.entries())a&&a.defaultSwatch&&r.set(l,a.defaultSwatch)}return ho(o,r)}function To(e,t="updatedAt",n="desc"){let o=Array.isArray(e)?e.slice():[],r=n==="asc"?1:-1;return o.sort((l,a)=>{if(t==="name"){let i=String(l.name||"").localeCompare(String(a.name||""),void 0,{sensitivity:"base"});if(i!==0)return i*r}else if(t==="createdAt"){let i=(Number(l.createdAt)||0)-(Number(a.createdAt)||0);if(i!==0)return i*r}else{let i=(Number(l.updatedAt)||0)-(Number(a.updatedAt)||0);if(i!==0)return i*r}return String(l.id||"").localeCompare(String(a.id||""))}),o}var jr=392,Ur=300,Vr=420,wt=10,Rt=12;function Co(e,t,n){let o=Number(t.left)||0,r=Number(t.top)||0,l=Math.max(320,Number(t.width)||(Number(t.right)||1e3)-o),a=Math.max(260,Number(t.height)||(Number(t.bottom)||680)-r),i=(Number(e.left)||o)-o,h=e.right!=null?Number(e.right)-o:i+(Number(e.width)||160),g=(Number(e.top)||r)-r,m=e.bottom!=null?Number(e.bottom)-r:g+(Number(e.height)||44),b=(g+m)/2,d=Math.min(jr,l-Rt*2),C=Math.max(220,Math.min(540,a-Rt*2)),L=Math.min(Vr,C),D=l-h-Rt,$=i-Rt,P="right",W=d,_=h+wt;if(D>=d+wt)P="right",W=d,_=h+wt;else if($>=d+wt)P="left",W=d,_=i-W-wt;else if(Math.max(D,$)>=Ur+wt)D>=$?(P="right",W=Math.min(d,Math.floor(D-wt)),_=h+wt):(P="left",W=Math.min(d,Math.floor($-wt)),_=i-W-wt);else{P="center",W=d;let j=typeof n=="number"&&Number.isFinite(n)?n-o:l/2;_=Math.max(Rt,Math.min(l-W-Rt,j-W/2))}let k=b-L*.36;k=Math.max(Rt,Math.min(a-L-Rt,k));let T=Math.max(22,Math.min(L-22,b-k));return{left:Math.round(_),top:Math.round(k),width:Math.round(W),placement:P,caretTop:Math.round(T),maxHeight:Math.round(C)}}function As(e,t,n){let o=Number(n.left)||0,r=Number(n.top)||0,l=Math.max(300,Number(n.width)||1e3),a=Math.max(240,Number(n.height)||680),i=290,h=98,g=e-o,m=t-r,b=g+14;b+i>l-10&&(b=Math.max(10,g-i-14));let d=m+14;return d+h>a-10&&(d=Math.max(10,m-h-12)),{left:Math.round(b),top:Math.round(d)}}function ue(e){let t=Math.max(0,Math.min(1440,Math.round(Number(e)||0))),n=Math.floor(t/60),o=t%60;return`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function Ge(e,t="zh"){let n=Math.max(0,Math.round(Number(e)||0));if(n===0)return"0m";let o=Math.floor(n/60),r=n%60;return o===0?`${r}m`:r===0?`${o}h`:`${o}h ${r}m`}function Lt(e,t="zh"){let n=Ne(e);return(ut[t]||ut.zh).weekdayFull[n.getDay()]||""}function No(e,t="zh"){if(!Array.isArray(e)||e.length===0)return"";let n=Ne(e[0]),o=Ne(e[e.length-1]),r=n.getFullYear(),l=n.getMonth()+1,a=n.getDate(),i=o.getFullYear(),h=o.getMonth()+1,g=o.getDate();if(t==="en"){let m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return e.length===1?`${m[l-1]} ${a}, ${r}`:r===i&&l===h?`${m[l-1]} ${a}\u2013${g}, ${r}`:r===i?`${m[l-1]} ${a} \u2013 ${m[h-1]} ${g}, ${r}`:`${m[l-1]} ${a}, ${r} \u2013 ${m[h-1]} ${g}, ${i}`}return e.length===1?`${r}\u5E74${l}\u6708${a}\u65E5`:r===i&&l===h?`${r}\u5E74${l}\u6708${a}\u65E5\u2013${g}\u65E5`:r===i?`${r}\u5E74${l}\u6708${a}\u65E5\u2013${h}\u6708${g}\u65E5`:`${r}\u5E74${l}\u6708${a}\u65E5\u2013${i}\u5E74${h}\u6708${g}\u65E5`}function Po(e,t,n="zh"){return n==="en"?{month:["January","February","March","April","May","June","July","August","September","October","November","December"][t]||"",year:String(e)}:{month:`${t+1}\u6708`,year:`${e}\u5E74`}}function ns(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));return t?`${Number(t[2])}/${Number(t[3])}`:String(e||"")}function Io(e,t,n="zh"){let o=Bn(e,t);return n==="en"?o===0?"Today":o===-1?"Yesterday":o===1?"Tomorrow":Lt(e,"en"):o===0?"\u4ECA\u5929":o===-1?"\u6628\u5929":o===1?"\u660E\u5929":Lt(e,"zh")}function Ln(e){let t=String(e.workspaceName||"").trim(),n=String(e.title||"").trim(),o=String(e.sessionTitle||"").trim();return!o||o===n?t||o||n:o}function mn(e,t="session"){let n=String(e.workspaceName||"").trim(),o=String(e.title||"").trim(),r=String(e.sessionTitle||"").trim();return!r||r===o?{primary:n||r||o,alternate:"",canSwap:!1}:!n||r===n?{primary:r,alternate:"",canSwap:!1}:t==="workspace"?{primary:n,alternate:r,canSwap:!0}:{primary:r,alternate:n,canSwap:!0}}var S=Kt(_t("react"),1);function te(e,t=14){let n={width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{display:"block",flex:"0 0 auto"}};switch(e){case"calendar":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"2.5"}),S.default.createElement("path",{d:"M3 9.5H21M8 2.8V6M16 2.8V6"}),S.default.createElement("path",{d:"M7.5 13.5H11.5M7.5 17H14.5"}));case"sidebar":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),S.default.createElement("path",{d:"M9 4V20"}));case"prev":return S.default.createElement("svg",{...n},S.default.createElement("polyline",{points:"15 18 9 12 15 6"}));case"next":return S.default.createElement("svg",{...n},S.default.createElement("polyline",{points:"9 18 15 12 9 6"}));case"search":return S.default.createElement("svg",{...n},S.default.createElement("circle",{cx:"11",cy:"11",r:"7"}),S.default.createElement("line",{x1:"20.5",y1:"20.5",x2:"16.2",y2:"16.2"}));case"sliders":return S.default.createElement("svg",{...n},S.default.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),S.default.createElement("line",{x1:"4",y1:"12",x2:"20",y2:"12"}),S.default.createElement("line",{x1:"4",y1:"18",x2:"20",y2:"18"}),S.default.createElement("circle",{cx:"9",cy:"6",r:"2",fill:"currentColor",stroke:"none"}),S.default.createElement("circle",{cx:"15",cy:"12",r:"2",fill:"currentColor",stroke:"none"}),S.default.createElement("circle",{cx:"10",cy:"18",r:"2",fill:"currentColor",stroke:"none"}));case"list":return S.default.createElement("svg",{...n},S.default.createElement("line",{x1:"8",y1:"6",x2:"20",y2:"6"}),S.default.createElement("line",{x1:"8",y1:"12",x2:"20",y2:"12"}),S.default.createElement("line",{x1:"8",y1:"18",x2:"20",y2:"18"}),S.default.createElement("circle",{cx:"4.5",cy:"6",r:"1.2",fill:"currentColor",stroke:"none"}),S.default.createElement("circle",{cx:"4.5",cy:"12",r:"1.2",fill:"currentColor",stroke:"none"}),S.default.createElement("circle",{cx:"4.5",cy:"18",r:"1.2",fill:"currentColor",stroke:"none"}));case"filter":return S.default.createElement("svg",{...n},S.default.createElement("polygon",{points:"3 5 21 5 14 13.5 14 19 10 21 10 13.5 3 5"}));case"check":return S.default.createElement("svg",{...n,strokeWidth:2.6},S.default.createElement("polyline",{points:"20 6 9 17 4 12"}));case"sort":return S.default.createElement("svg",{...n},S.default.createElement("path",{d:"M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"}));case"external":return S.default.createElement("svg",{...n},S.default.createElement("path",{d:"M14 4h6v6M10 14L20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"}));case"archive":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),S.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),S.default.createElement("path",{d:"M10 13h4"}));case"unarchive":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"3",y:"4",width:"18",height:"4.5",rx:"1"}),S.default.createElement("path",{d:"M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"}),S.default.createElement("path",{d:"M12 16.5v-5M9.5 14L12 11.5 14.5 14"}));case"file":return S.default.createElement("svg",{...n},S.default.createElement("path",{d:"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"}),S.default.createElement("polyline",{points:"14 3 14 8 19 8"}));case"copy":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),S.default.createElement("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}));case"settings":return S.default.createElement("svg",{...n},S.default.createElement("circle",{cx:"12",cy:"12",r:"3"}),S.default.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"}));case"refresh":return S.default.createElement("svg",{...n},S.default.createElement("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),S.default.createElement("polyline",{points:"21 3 21 9 15 9"}));case"clock":return S.default.createElement("svg",{...n},S.default.createElement("circle",{cx:"12",cy:"12",r:"9"}),S.default.createElement("polyline",{points:"12 7 12 12 15.5 14"}));case"blocks":return S.default.createElement("svg",{...n,strokeWidth:1.7},S.default.createElement("rect",{x:"4",y:"4.5",width:"16",height:"6",rx:"1.5"}),S.default.createElement("rect",{x:"4",y:"13.5",width:"16",height:"6",rx:"1.5"}));case"messages":return S.default.createElement("svg",{...n,strokeWidth:1.8},S.default.createElement("path",{d:"M4 6h16M4 12h16M4 18h11"}),S.default.createElement("circle",{cx:"19",cy:"18",r:"1.5",fill:"currentColor",stroke:"none"}));case"close":return S.default.createElement("svg",{...n},S.default.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),S.default.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"}));case"plus":return S.default.createElement("svg",{...n},S.default.createElement("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),S.default.createElement("line",{x1:"5",y1:"12",x2:"19",y2:"12"}));case"trash":return S.default.createElement("svg",{...n},S.default.createElement("polyline",{points:"3 6 5 6 21 6"}),S.default.createElement("path",{d:"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20L5 6"}));case"transpose":return S.default.createElement("svg",{...n},S.default.createElement("rect",{x:"3.5",y:"4",width:"17",height:"16",rx:"2.2"}),S.default.createElement("path",{d:"M9.5 4v16"}),S.default.createElement("path",{d:"M12.5 9h5M12.5 13h3.5M12.5 17h4.2"}));default:return null}}function An(e,t,n,o=""){let r=S.default.useRef(""),l=S.default.useRef(""),a=S.default.useRef(!1);(typeof window<"u"?S.default.useLayoutEffect:S.default.useEffect)(()=>{let h=e.current,g=t.current;if(!h||!g)return;let m=h.querySelector("button.on");if(!m){g.style.opacity="0";return}let b=m.offsetLeft,d=m.offsetWidth;if(d<=0)return;let C=a.current&&r.current!==n&&l.current===o;if(r.current=n,l.current=o,a.current=!0,C)g.style.transform=`translate3d(${b}px, 0, 0)`,g.style.width=`${d}px`,g.style.opacity="1";else{let L=g.style.transition;g.style.transition="none",g.style.transform=`translate3d(${b}px, 0, 0)`,g.style.width=`${d}px`,g.style.opacity="1",g.offsetWidth,g.style.transition=L}},[n,o])}function ss(e,t){if(!t||!t.dir||!t.seq)return"";let n=t.seq%2===0?"a":"b";return`${e}-${t.dir}-${n}`}function Bo(e){let t=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(String(e||""));if(t)return .2126*Number(t[1])+.7152*Number(t[2])+.0722*Number(t[3]);let n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e||"").trim());if(n){let o=n[1];o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let r=parseInt(o.slice(0,2),16),l=parseInt(o.slice(2,4),16),a=parseInt(o.slice(4,6),16);return .2126*r+.7152*l+.0722*a}return null}function Eo(e){if(typeof document>"u"||typeof window>"u")return"dark";let t=document.documentElement,n=document.body,o=(t.getAttribute("data-theme")||t.getAttribute("data-color-mode")||n?.getAttribute("data-theme")||"").toLowerCase();if(o.includes("light"))return"light";if(o.includes("dark"))return"dark";try{let r=e||n||t,a=window.getComputedStyle(r).getPropertyValue("--dsw-alias-bg-base").trim(),i=Bo(a);if(i!==null)return i>=145?"light":"dark";let h=n?window.getComputedStyle(n).backgroundColor:"",g=Bo(h);if(g!==null&&h!=="rgba(0, 0, 0, 0)")return g>=145?"light":"dark"}catch{}return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function os(e){let[t,n]=S.default.useState(()=>Eo(e?.current));return S.default.useEffect(()=>{if(typeof window>"u"||typeof document>"u")return;let o=()=>{let a=Eo(e?.current);n(i=>i===a?i:a)};o();let r=typeof MutationObserver=="function"?new MutationObserver(o):null;r&&(r.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme","data-color-mode"]}),document.body&&r.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]}));let l=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: light)"):null;return l&&typeof l.addEventListener=="function"&&l.addEventListener("change",o),()=>{r&&r.disconnect(),l&&typeof l.removeEventListener=="function"&&l.removeEventListener("change",o)}},[]),t}function Zt(e,t,n){return e.canSwap?S.default.createElement("span",{className:`${t} sc-swap-lbl`,style:n},S.default.createElement("span",{className:"sc-swap-primary"},e.primary),S.default.createElement("span",{className:"sc-swap-alt","aria-hidden":"true"},e.alternate)):S.default.createElement("span",{className:t,style:n},e.primary)}var pe=Kt(_t("react"),1);function Lo(e){let{block:t,locale:n,displayStart:o,displayEnd:r,topPx:l,heightPx:a,leftPct:i,colW:h,barCss:g,bgCss:m,textCss:b,isSelected:d,isSibling:C,selectedMsgIndex:L,showMessageBadge:D,hideMsgTime:$=!1,blockLabelMode:P="session",isScrollOpen:W,trimmedQuery:_}=e,k=Ke(n),T=t.messages||[],j=T.length>=2,K=["sc-ev"];d&&K.push("is-selected"),C&&K.push("is-sibling"),t.isLive&&K.push("is-live");let J={top:`${l}px`,height:`${a}px`,left:`calc(${i}% + 0.5px)`,width:`calc(${h}% - 1px)`,"--sc-ev-bar":g,"--sc-ev-bg":m},V={...t,startMin:o,endMin:r},G=b||g,w=mn(t,P);if(!j){let q=T[0]||En(V);return pe.default.createElement("div",{className:K.join(" "),style:J,onClick:ce=>{ce.stopPropagation(),e.onClearMsgTooltip(),e.onOpenBlockDetail(V,ce,null,1)},onMouseEnter:ce=>{e.onEnterMsgTooltip(V,q,ce),t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseMove:e.onMoveMsgTooltip,onMouseLeave:()=>{e.onClearMsgTooltip(),t.partTotal>1&&e.onLeaveGroup(t.groupKey)}},pe.default.createElement("div",{className:"sc-ev-top"},pe.default.createElement("div",{className:"sc-ev-meta"},t.isLive?pe.default.createElement("span",{className:"sc-live-dot"}):null,pe.default.createElement("span",{className:"sc-ev-time"},ue(o),pe.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",ue(r))),Zt(w,"sc-ev-ws",{color:G})),t.partTotal>1?pe.default.createElement("div",{className:"sc-ev-badges"},pe.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal)):null),pe.default.createElement("div",{className:"sc-ev-title"},t.title),a>=64&&t.snippet?pe.default.createElement("div",{className:"sc-ev-snippet"},t.snippet):null)}let N=Math.max(0,a-22),z=Math.max(1,Math.floor(N/19)),re=z===1,Y=(q,ce=0)=>{let Ie=d&&L===q.index,H=!!(_&&kt(q,_)),f=["sc-msg-row"];Ie&&f.push("is-active"),H&&f.push("is-match");let R=q.isScheduled?q.triggerKind==="webhook"?k("scheduledWebhookTag"):k("scheduledCronTag"):"";return pe.default.createElement("div",{key:`${t.id}-m-${q.index}`,className:f.join(" "),onMouseEnter:ne=>{e.onEnterMsgTooltip(t,q,ne),t.partTotal>1&&e.onHoverGroup(t.groupKey)},onMouseMove:e.onMoveMsgTooltip,onMouseLeave:()=>{e.onClearMsgTooltip(),t.partTotal>1&&e.onLeaveGroup(t.groupKey)},onClick:ne=>{ne.stopPropagation(),e.onClearMsgTooltip();let me=ne.currentTarget.closest(".sc-ev"),be=me?me.getBoundingClientRect():ne.currentTarget.getBoundingClientRect(),je=ne.currentTarget.getBoundingClientRect();e.onOpenBlockDetail(V,ne,{left:be.left,right:be.right,top:je.top,bottom:je.bottom},q.index)}},$?null:pe.default.createElement("span",{className:"sc-msg-time"},ue(q.startMin)),R?pe.default.createElement("span",{className:"sc-msg-sched-tag"},R):null,pe.default.createElement("span",{className:"sc-msg-text"},q.userPreview||t.title),ce>0?pe.default.createElement("button",{type:"button",className:"sc-msg-inline-more",title:k("moreMessagesShortTitle",{count:ce}),onMouseEnter:ne=>{ne.stopPropagation(),e.onClearMsgTooltip()},onClick:ne=>{ne.stopPropagation(),e.onUnlockCardScroll(t.id)}},"+",ce):null)},Z=[];if(W)Z=T.map(q=>Y(q,0));else if(re)Z=[Y(T[0],T.length-1)];else{let q=T.length>z,ce=q?Math.max(1,z-1):T.length;if(Z=T.slice(0,ce).map(Ie=>Y(Ie,0)),q){let Ie=T.length-ce;Z.push(pe.default.createElement("button",{key:`${t.id}-more`,type:"button",className:"sc-msg-more",title:k("unlockCardScrollTitle",{count:T.length}),onClick:H=>{H.stopPropagation(),e.onUnlockCardScroll(t.id)}},k("moreMessagesTall",{count:Ie})))}}return pe.default.createElement("div",{className:K.join(" "),style:J,onClick:q=>{q.stopPropagation(),e.onOpenBlockDetail(V,q,null,1)}},pe.default.createElement("div",{className:"sc-ev-top"},pe.default.createElement("div",{className:"sc-ev-meta"},t.isLive?pe.default.createElement("span",{className:"sc-live-dot"}):null,pe.default.createElement("span",{className:"sc-ev-time"},ue(o),pe.default.createElement("span",{className:"sc-ev-time-end"},"\u2013",ue(r))),Zt(w,"sc-ev-ws",{color:G})),t.partTotal>1||D||W?pe.default.createElement("div",{className:"sc-ev-badges"},t.partTotal>1?pe.default.createElement("span",{className:"sc-ev-pill"},t.partIdx,"/",t.partTotal):null,D||W?pe.default.createElement("button",{type:"button",className:`sc-ev-pill sc-ev-count-pill${W?" is-scroll-on":""}`,title:W?k("lockCardScrollTitle"):k("unlockCardScrollTitle",{count:T.length}),onClick:q=>{q.stopPropagation(),e.onToggleCardScroll(t.id)}},W?k("msgCountScrollOn",{count:T.length}):k("msgCountUnit",{count:T.length})):null):null),pe.default.createElement("div",{className:`sc-msg-list${W?" is-scroll":""}`,onScroll:e.onClearMsgTooltip},Z))}var A=Kt(_t("react"),1);function Gr(e){let t=String(e||"").split(/[\\/]/);return t[t.length-1]||e}function Yr(e){if(!e||e<=0)return"";let t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}function Ao(e){let{locale:t,block:n,pos:o,dragged:r,highlightMsgIndex:l,detail:a,detailLoading:i,detailError:h,workspace:g,wsColorMap:m,theme:b,popRef:d}=e,C=A.default.useMemo(()=>Ke(t),[t]),L=A.default.useRef(null),[D,$]=A.default.useState(""),[P,W]=A.default.useState(null);if(A.default.useEffect(()=>{if(!n||l<=0)return;let w=L.current;if(!w)return;let N=w.querySelector(`[data-sc-turn-idx="${l}"]`);N&&typeof N.scrollIntoView=="function"&&N.scrollIntoView({block:"nearest",behavior:"smooth"})},[n?.id,l,a?.turns?.length]),A.default.useEffect(()=>{W(null)},[n?.id]),A.default.useEffect(()=>{if(!P)return;let w=()=>W(null),N=z=>{z.key==="Escape"&&(z.preventDefault(),z.stopImmediatePropagation(),W(null))};return window.addEventListener("pointerdown",w),window.addEventListener("keydown",N,!0),()=>{window.removeEventListener("pointerdown",w),window.removeEventListener("keydown",N,!0)}},[P]),!n||!o)return null;let _=Ve(g||{id:n.workspaceId,path:n.workspacePath},m,b),k=a?.session?a.session.archived:n.archived,T=n.startMin,j=n.endMin,K=a?.turns&&a.turns.length>0?a.turns:(n.messages||[]).map(w=>({index:w.index,turn:w.turn,endTurn:w.endTurn,turnSpan:w.turnSpan,seq:w.seq,startSeq:w.startSeq,endSeq:w.endSeq,ts:w.startTs,endTs:w.endTs,triggerKind:w.triggerKind,isScheduled:w.isScheduled,isFallback:w.isFallback,userText:w.userPreview,replyPreview:w.replyPreview,files:w.files,fileCount:w.fileCount,foldedCount:w.foldedCount,foldedKinds:w.foldedKinds,isInFlight:w.isInFlight})),J=a?.files&&a.files.length>0?a.files:n.files||[],V=w=>{let N=Tn(w,n.workspacePath);typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(N).catch(()=>{}),$(w),setTimeout(()=>{$(z=>z===w?"":z)},1500)},G=["sc-pop"];return!r&&o.placement==="right"&&G.push("is-right"),!r&&o.placement==="left"&&G.push("is-left"),A.default.createElement("div",{ref:d,className:G.join(" "),style:{left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,maxHeight:`${o.maxHeight}px`,"--sc-pop-bar":_.barCss,"--sc-pop-text":_.textCss},onClick:w=>w.stopPropagation()},!r&&(o.placement==="right"||o.placement==="left")?A.default.createElement("span",{className:"sc-pop-caret",style:{top:`${o.caretTop}px`},"aria-hidden":"true"}):null,A.default.createElement("div",{className:"sc-pop-head",title:C("popoverDraggingHint"),onPointerDown:e.onStartDrag},A.default.createElement("div",{className:"sc-pop-head-top"},A.default.createElement("div",{className:"sc-pop-ws-pill"},A.default.createElement("span",{className:"sc-pop-ws-dot"}),A.default.createElement("span",null,n.workspaceName)),A.default.createElement("div",{className:"sc-pop-badges"},n.isLive?A.default.createElement("span",{className:"sc-badge is-live"},C("liveBadge")):null,k?A.default.createElement("span",{className:"sc-badge"},C("archivedBadge")):null,n.isSidechat?A.default.createElement("span",{className:"sc-badge"},C("sidechatBadge")):null,n.isSubagent?A.default.createElement("span",{className:"sc-badge"},C("subagentBadge")):null,n.isInternal?A.default.createElement("span",{className:"sc-badge"},C("internalBadge")):null,n.sharedForkCount>0?A.default.createElement("span",{className:"sc-badge is-warn",title:C("forkSharedTitle",{count:n.sharedForkCount})},C("forkSharedBadge",{count:n.sharedForkCount})):null)),A.default.createElement("div",{className:"sc-pop-title"},n.sessionTitle||n.title),A.default.createElement("div",{className:"sc-pop-meta"},n.date," ",Lt(n.date,t)," \xB7 ",ue(T),"\u2013",ue(j)," (",Ge(n.durationMin,t),") \xB7"," ",C("turnCountUnit",{count:n.turnCount}))),A.default.createElement("div",{ref:L,className:"sc-pop-body"},A.default.createElement("div",null,A.default.createElement("div",{className:"sc-pop-sec-label"},C("popoverMessagesHeader",{count:K.length})),i&&K.length===0?A.default.createElement("div",{className:"sc-settings-desc"},C("popoverLoading")):h&&K.length===0?A.default.createElement("div",{className:"sc-err-bar"},h):K.length===0?A.default.createElement("div",{className:"sc-settings-desc"},C("popoverNoMessages")):A.default.createElement("div",{className:"sc-pop-turns"},K.map(w=>{let N=l>0&&w.index===l,z=w.isScheduled?w.triggerKind==="webhook"?C("scheduledWebhookTag"):C("scheduledCronTag"):"";return A.default.createElement("div",{key:`${w.index}-${w.seq}`,"data-sc-turn-idx":w.index,className:`sc-pop-turn${N?" is-highlighted":""}`},A.default.createElement("div",{className:"sc-pop-turn-head"},A.default.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},A.default.createElement("span",{className:"sc-pop-turn-idx"},"#",w.index),A.default.createElement("span",null,Yr(w.ts)),z?A.default.createElement("span",{className:"sc-msg-sched-tag"},z):null),w.foldedCount>0?A.default.createElement("span",{className:"sc-badge",title:C("foldedWakeupTooltip",{count:w.foldedCount})},C("foldedWakeupBadge",{count:w.foldedCount})):null),A.default.createElement("div",{className:"sc-pop-turn-user"},w.userText||n.sessionTitle),w.replyPreview?A.default.createElement("div",{className:"sc-pop-turn-reply"},w.replyPreview):null)}))),J.length>0?A.default.createElement("div",null,A.default.createElement("div",{className:"sc-pop-sec-label"},C("popoverFilesHeader",{count:J.length})),A.default.createElement("div",{className:"sc-file-chips"},J.map(w=>{let N=D===w;return A.default.createElement("div",{key:w,className:"sc-file-chip",onContextMenu:z=>{z.preventDefault(),z.stopPropagation();let re=typeof window<"u"?window.innerWidth:1280,Y=typeof window<"u"?window.innerHeight:800,Z=Math.max(8,Math.min(re-204,z.clientX)),q=Math.max(8,Math.min(Y-132,z.clientY));W({file:w,x:Z,y:q})}},A.default.createElement("button",{type:"button",className:"sc-file-chip-main",title:`${w}
${C("fileOpenSidebarTitle")}`,onClick:()=>e.onPreviewFile(n,w)},te("file",12),A.default.createElement("span",null,Gr(w))),A.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:C("fileOpenOsTitle"),"aria-label":C("fileOpenOsTitle"),onClick:()=>e.onOpenFileOs(n,w)},te("external",11)),A.default.createElement("button",{type:"button",className:"sc-file-chip-act",title:C(N?"fileCopiedToast":"fileCopyPathTitle"),"aria-label":C("fileCopyPathTitle"),onClick:()=>V(w)},te(N?"check":"copy",11)))}))):null),A.default.createElement("div",{className:"sc-pop-foot"},A.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:()=>e.onOpenChat(n)},te("external",13),A.default.createElement("span",null,C("popoverOpenChat"))),A.default.createElement("button",{type:"button",className:"sc-btn",onClick:()=>k?e.onUnarchiveSession(n.sessionId):e.onArchiveSession(n.sessionId)},te(k?"unarchive":"archive",13),A.default.createElement("span",null,C(k?"popoverUnarchive":"popoverArchive")))),P?A.default.createElement("div",{className:"sc-ctx-menu",style:{left:`${P.x}px`,top:`${P.y}px`},onPointerDown:w=>w.stopPropagation(),onClick:w=>w.stopPropagation()},A.default.createElement("button",{type:"button",onClick:()=>{let w=P.file;W(null),e.onPreviewFile(n,w)}},te("file",13),A.default.createElement("span",null,C("fileMenuPreview"))),A.default.createElement("button",{type:"button",onClick:()=>{let w=P.file;W(null),e.onOpenFileOs(n,w)}},te("external",13),A.default.createElement("span",null,C("fileMenuOpenOs"))),A.default.createElement("button",{type:"button",onClick:()=>{let w=P.file;W(null),V(w)}},te("copy",13),A.default.createElement("span",null,C("fileMenuCopyPath")))):null)}var M=Kt(_t("react"),1);function Do(e){let{locale:t,theme:n,collapsed:o,miniYear:r,miniMonth:l,miniAnim:a,onMiniAnimEnd:i,todayIso:h,focusedDate:g,visibleDates:m,monthPips:b,agendaDates:d,agendaBlocksByDate:C,selectedBlockId:L,selectedMsgIndex:D,query:$,workspaces:P,activeWorkspaceIds:W,wsDurationById:_,visibleWorkspaces:k,scheduleUi:T,sortOpen:j,swatchOpenFor:K,swatchAnchorTop:J,agendaScrollRef:V,dockSegRef:G,dockThumbRef:w}=e,N=M.default.useMemo(()=>Ke(t),[t]),z=M.default.useMemo(()=>new Map(P.map(v=>[v.id,v])),[P]),re=T.wsColorMap||{},Y=T.sideTab||"agenda",Z=T.agendaGranularity||"block",q=T.blockLabelMode||"session",ce=M.default.useMemo(()=>Es(r,l),[r,l]),Ie=Po(r,l,t),H=M.default.useMemo(()=>new Set(m),[m]),f=(ut[t]||ut.zh).weekdayShort,R=[1,2,3,4,5,6,0],ne=M.default.useMemo(()=>new Set(T.span==="week"?T.hiddenWeekdays:[]),[T.span,T.hiddenWeekdays]),me=ss("sc-slide",a),be=$.trim(),je=(v,F,ie=!1)=>{let ve=z.get(v.workspaceId)||{id:v.workspaceId,path:v.workspacePath},We=Ve(ve,re,n),Je=We.barCss,ye=!!F,we=ye?`${v.id}#${F.index}`:v.id,he=ye?v.id===L&&D===F.index:v.id===L,de=ye?!!F.isInFlight:!!v.isLive,Ue=ye?ue(F.startMin):`${ue(v.startMin)}\u2013${ue(v.endMin)}`,ot=ye&&F.userPreview||v.title,Ze=ye&&F.isScheduled?F.triggerKind==="webhook"?N("scheduledWebhookTag"):N("scheduledCronTag"):"";return M.default.createElement("button",{key:we,type:"button",className:`sc-agenda-item${he?" is-selected":""}${ie?" is-match":""}`,style:{"--sc-ag-bar":Je},"data-sc-agenda-id":v.id,onClick:vt=>{vt.stopPropagation(),e.onSelectAgendaBlock(v,vt,ye?F.index:0)}},M.default.createElement("div",{className:"sc-agenda-item-top"},M.default.createElement("span",{className:"sc-agenda-item-left"},M.default.createElement("span",{className:"sc-agenda-item-time"},de?M.default.createElement("span",{className:"sc-live-dot"}):null,Ue),!ye&&v.messageCount>1?M.default.createElement("span",{className:"sc-agenda-count-tag"},N("msgCountUnit",{count:v.messageCount})):null,Ze?M.default.createElement("span",{className:"sc-agenda-trigger-tag"},Ze):null),Zt(mn(v,q),"sc-agenda-item-ws",{color:We.textCss})),M.default.createElement("div",{className:"sc-agenda-item-title"},ot))},ze=T.wsShowAll?P:P.filter(v=>W.has(v.id)),Fe=To(ze,T.wsSortKey,T.wsSortDir),De=Fe.length>0&&Fe.every(v=>k[v.id]!==!1),xe=K&&z.get(K)||null,Te=xe?Ve(xe,re,n):null,st=xe?Bs(xe):"teal",[Qe,ge]=M.default.useState(""),[tn,Ce]=M.default.useState(!1),ae=M.default.useRef(null),Oe=M.default.useRef("");return M.default.useEffect(()=>{let v=Oe.current!==K;Oe.current=K;let F=typeof document<"u"&&ae.current!==null&&document.activeElement===ae.current;(v||!F)&&(ge(Te?Te.hexPreview:""),Ce(!1))},[K,Te?.hexPreview]),M.default.createElement("aside",{className:`sc-side${o?" is-collapsed":""}`},M.default.createElement("div",{className:"sc-side-inner"},M.default.createElement("div",{className:"sc-mini"},M.default.createElement("div",{className:"sc-mini-head"},M.default.createElement("div",{className:`sc-mini-title${me?` ${me}`:""}`},M.default.createElement("span",null,Ie.month),M.default.createElement("span",{className:"sc-mini-year"},Ie.year)),M.default.createElement("div",{className:"sc-mini-nav"},M.default.createElement("button",{type:"button",title:N("prevMonth"),"aria-label":N("prevMonth"),onClick:v=>{v.stopPropagation(),e.onMiniPrev()}},te("prev",13)),M.default.createElement("button",{type:"button",title:N("nextMonth"),"aria-label":N("nextMonth"),onClick:v=>{v.stopPropagation(),e.onMiniNext()}},te("next",13)))),M.default.createElement("div",{className:"sc-mini-dow"},R.map((v,F)=>{let ie=[];return F>=5&&ie.push("is-wknd"),ne.has(v)&&ie.push("is-hidden-dow"),M.default.createElement("span",{key:v,className:ie.join(" ")},f[v])})),M.default.createElement("div",{className:`sc-mini-grid${me?` ${me}`:""}`,onAnimationEnd:v=>{v.target===v.currentTarget&&i()}},ce.map((v,F)=>{let ie=H.has(v.iso),ve=F>0&&F%7!==0&&H.has(ce[F-1].iso),We=F<ce.length-1&&F%7!==6&&H.has(ce[F+1].iso),Je=v.iso===h,ye=v.iso===g,we=["sc-mini-cell"];v.inMonth||we.push("is-out"),ie&&we.push("in-range"),ie&&!ve&&!We?we.push("range-solo"):ie&&!ve?we.push("range-start"):ie&&!We&&we.push("range-end"),Je&&we.push("is-today"),ye&&we.push("is-focused");let he=(b[v.iso]||[]).slice(0,3);return M.default.createElement("button",{key:v.iso,type:"button",className:we.join(" "),onClick:de=>{de.stopPropagation(),e.onSelectMiniDate(v.iso)}},M.default.createElement("span",{className:"sc-mini-day"},v.day),M.default.createElement("span",{className:"sc-mini-pips"},he.map(de=>{let Ue=z.get(de.workspaceId),ot=Ve(Ue||{id:de.workspaceId,defaultSwatch:de.swatch},re,n);return M.default.createElement("span",{key:de.workspaceId,className:"sc-mini-pip",style:{background:ot.barCss}})})))}))),M.default.createElement("div",{className:"sc-side-body"},Y==="agenda"?M.default.createElement("div",{ref:V,className:"sc-agenda-scroll",onScroll:e.onAgendaScroll},d.map(v=>{let F=C.get(v)||[],ie=Et(F),ve=v===h,We=v===g,Je=["sc-agenda-day"];ve&&Je.push("is-today"),We&&Je.push("is-focused");let ye=[];if(Z==="message"){let we=[];for(let he of F){let de=he.messages&&he.messages.length>0?he.messages:[],Ue=be?de.filter(Ze=>kt(Ze,be)):de,ot=Ue.length>0?Ue:de;for(let Ze of ot)we.push({block:he,msg:Ze,isMatch:!!(be&&kt(Ze,be))})}we.sort((he,de)=>he.msg.startMin-de.msg.startMin||he.msg.seq-de.msg.seq||he.msg.index-de.msg.index),ye=we.map(he=>je(he.block,he.msg,he.isMatch))}else ye=F.map(we=>je(we));return M.default.createElement("div",{key:v,className:Je.join(" "),"data-sc-date":v},M.default.createElement("div",{className:"sc-agenda-head"},M.default.createElement("div",{className:"sc-agenda-title"},M.default.createElement("span",{className:"sc-agenda-main"},Io(v,h,t)),M.default.createElement("span",{className:"sc-agenda-sub"},ns(v))),M.default.createElement("span",{className:"sc-agenda-dur"},ie.netMinutes>0?Ge(ie.netMinutes,t):"\u2014")),ye.length>0?ye:M.default.createElement("div",{className:"sc-agenda-empty"},N(be?"agendaNoMatch":"agendaEmptyDay")))})):M.default.createElement("div",{className:"sc-filter-pane",onClick:v=>v.stopPropagation()},M.default.createElement("div",{className:"sc-sec"},M.default.createElement("div",{className:"sc-sec-head"},M.default.createElement("button",{type:"button",className:"sc-sec-toggle",onClick:e.onToggleWsSection},M.default.createElement("span",{className:`sc-sec-chev${T.wsSectionCollapsed?" is-closed":""}`},"\u25BE"),M.default.createElement("span",null,N("filterWorkspaces")," (",Fe.length,")")),M.default.createElement("div",{className:"sc-sec-actions"},M.default.createElement("button",{type:"button",className:`sc-micro-btn${T.wsShowAll?" on":""}`,onClick:e.onToggleWsShowAll},T.wsShowAll?N("filterShowAll"):N("filterActiveOnly")),M.default.createElement("button",{type:"button",className:`sc-micro-btn${j?" on":""}`,title:N("filterSort"),onClick:e.onToggleSortOpen},te("sort",11)),M.default.createElement("button",{type:"button",className:"sc-link-btn",onClick:()=>e.onToggleAllWorkspaces(!De,Fe)},N(De?"deselectAll":"selectAll")),j?M.default.createElement("div",{className:"sc-sort-menu",onClick:v=>v.stopPropagation()},[{key:"updatedAt",label:N("sortUpdatedAt")},{key:"createdAt",label:N("sortCreatedAt")},{key:"name",label:N("sortName")}].map(v=>{let F=T.wsSortKey===v.key;return M.default.createElement("button",{key:v.key,type:"button",className:F?"on":"",onClick:()=>e.onSelectSort(v.key)},M.default.createElement("span",null,v.label),F?M.default.createElement("span",null,T.wsSortDir==="asc"?"\u2191":"\u2193"):null)})):null)),T.wsSectionCollapsed?null:M.default.createElement("div",{className:"sc-ws-scroll"},Fe.length===0?M.default.createElement("div",{className:"sc-ws-empty"},N("noActiveWorkspaces")):Fe.map(v=>{let F=k[v.id]!==!1,ie=Ve(v,re,n),ve=_.get(v.id)||0;return M.default.createElement("div",{key:v.id,className:`sc-ws-row${F?"":" is-unchecked"}`,onClick:()=>e.onToggleWorkspace(v.id)},M.default.createElement("span",{className:`sc-check${F?" is-checked":""}`,style:{"--sc-chk":ie.barCss}},F?te("check",9):null),M.default.createElement("button",{type:"button",className:"sc-swatch-dot",style:{background:ie.barCss},title:N("changeSwatchTitle"),onClick:We=>{We.stopPropagation(),e.onToggleSwatchFor(v.id,We)}}),M.default.createElement("span",{className:"sc-ws-name",title:v.path||v.name},v.name),M.default.createElement("span",{className:"sc-ws-dur"},ve>0?Ge(ve,t):""),M.default.createElement("button",{type:"button",className:"sc-ws-solo",onClick:We=>{We.stopPropagation(),e.onSoloWorkspace(v)}},N("soloAction")))})))),M.default.createElement("div",{className:"sc-dock-wrap"},M.default.createElement("div",{ref:G,className:"sc-dock",onClick:v=>v.stopPropagation()},M.default.createElement("span",{ref:w,className:"sc-seg-thumb","aria-hidden":"true"}),M.default.createElement("button",{type:"button",className:Y==="agenda"?"on":"","data-sc-side-tab":"agenda",onClick:()=>e.onSetSideTab("agenda")},te("list",12),M.default.createElement("span",null,N("dockAgenda"))),M.default.createElement("button",{type:"button",className:Y==="filter"?"on":"","data-sc-side-tab":"filter",onClick:()=>e.onSetSideTab("filter")},te("filter",12),M.default.createElement("span",null,N("dockFilter")))),Y==="agenda"?M.default.createElement("button",{type:"button",className:`sc-gran-btn${Z==="message"?" is-msg":""}`,title:N(Z==="block"?"granularityToMessage":"granularityToBlock"),"aria-label":N(Z==="block"?"granularityToMessage":"granularityToBlock"),"aria-pressed":Z==="message",onClick:v=>{v.stopPropagation(),e.onToggleAgendaGranularity()}},te(Z==="message"?"messages":"blocks",14)):null)),xe&&Te?M.default.createElement("div",{className:"sc-swatch-pop",style:{top:`${Math.max(12,Math.round(J))}px`,left:"26px"},onClick:v=>v.stopPropagation()},M.default.createElement("div",{className:"sc-swatch-grid"},bo.map(v=>{let F=!Te.isCustom&&v.key===Te.value;return M.default.createElement("button",{key:v.key,type:"button",className:`sc-swatch-opt${F?" on":""}`,style:{background:`var(${v.cssVar})`},title:yo(v.key,t),onClick:()=>e.onPickWorkspaceSwatch(xe.id,v.key)},F?te("check",10):null)})),M.default.createElement("div",{className:"sc-swatch-sep"}),M.default.createElement("div",{className:"sc-swatch-custom-row"},M.default.createElement("label",{className:`sc-swatch-native-wrap${Te.isCustom?" is-custom":""}`,style:{background:Te.barCss},title:N("customColorPickTitle")},M.default.createElement("input",{type:"color",className:"sc-swatch-native-input","aria-label":N("customColorPickTitle"),value:Te.hexPreview,onChange:v=>{let F=gn(v.target.value);F&&(ge(F),Ce(!1),e.onPickWorkspaceSwatch(xe.id,F,{keepOpen:!0}))}})),M.default.createElement("input",{ref:ae,type:"text",className:`sc-swatch-hex-input${tn?" is-invalid":""}`,"aria-label":N("customColorHexAria"),maxLength:12,spellCheck:!1,placeholder:"#5da89a",value:Qe,onChange:v=>{let F=v.target.value;ge(F),Ce(!1);let ie=F.trim();if(/^#?[0-9a-fA-F]{6}$/.test(ie)){let ve=gn(ie);ve&&ve!==Te.hexPreview&&e.onPickWorkspaceSwatch(xe.id,ve,{keepOpen:!0})}},onBlur:()=>{let v=gn(Qe);v?(ge(v),Ce(!1),v!==Te.hexPreview&&e.onPickWorkspaceSwatch(xe.id,v,{keepOpen:!0})):(ge(Te.hexPreview),Ce(!1))},onKeyDown:v=>{if(v.key==="Enter"){v.preventDefault();let F=gn(Qe);F?(ge(F),Ce(!1),F===Te.hexPreview?e.onCloseSwatch():e.onPickWorkspaceSwatch(xe.id,F,{keepOpen:!1})):Ce(!0)}}})),M.default.createElement("div",{className:"sc-swatch-foot"},M.default.createElement("button",{type:"button",className:"sc-swatch-reset",disabled:!Te.isOverridden,onClick:()=>e.onResetWorkspaceSwatch(xe.id)},M.default.createElement("span",{className:"sc-swatch-reset-dot",style:{background:`var(--sc-ws-${st})`}}),M.default.createElement("span",null,N("resetDefaultColor"))))):null))}var y=Kt(_t("react"),1);var Wo="dsh.session-cal.ui.v1",bn=240,rs=560,Ho=400,Xr=200,Qr=200,Ds=Object.freeze({span:"3day",layoutMode:"vertical",transposedTableWidth:Ho,hiddenWeekdays:Object.freeze([]),gapMinutes:30,showNight:!1,includeArchived:!0,hideShortBlocks:!1,showMessageBadge:!0,hideWeekMsgTime:!0,blockLabelMode:"session",includeSidechat:!1,includeSubagent:!1,includeInternal:null,sideCollapsed:null,sideTab:"agenda",agendaGranularity:"block",wsSectionCollapsed:!1,wsSortKey:"updatedAt",wsSortDir:"desc",wsShowAll:!1,wsColorMap:Object.freeze({}),hiddenWorkspaceIds:Object.freeze([])});function Jr(e){if(!Array.isArray(e))return[];let t=new Set;for(let n of e){let o=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN;if(!(!Number.isInteger(o)||o<0||o>6)&&(t.add(o),t.size>=6))break}return Array.from(t).sort((n,o)=>n-o)}function Zr(e){let t=Number(e);return!Number.isFinite(t)||t<=0?Ho:Math.max(bn,Math.min(rs,Math.round(t)))}function ea(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let o of e){if(t.length>=Qr)break;let r=String(o||"").trim();!r||n.has(r)||(n.add(r),t.push(r))}return t}function ta(e){let t={};if(!e||typeof e!="object"||Array.isArray(e))return t;let n=e,o=0;for(let r of Object.keys(n)){if(o>=Xr)break;let l=String(r||"").trim();if(!l)continue;let a=Is(n[r]);a&&(t[l]=a,o+=1)}return t}function Dn(e){let t=e&&typeof e=="object"&&!Array.isArray(e)?e:{},n=Math.floor(Number(t.gapMinutes)||0),o=t.span==="day"||t.span==="week"||t.span==="3day"?t.span:"3day",r=t.layoutMode==="transposed"?"transposed":"vertical",l=Zr(t.transposedTableWidth),a=Jr(t.hiddenWeekdays),i=n===15||n===60?n:30,h=t.sideTab==="filter"?"filter":"agenda",g=t.agendaGranularity==="message"?"message":"block",m=t.wsSortKey==="createdAt"||t.wsSortKey==="name"||t.wsSortKey==="updatedAt"?t.wsSortKey:"updatedAt",b=t.wsSortDir==="asc"?"asc":"desc",d=t.blockLabelMode==="workspace"?"workspace":"session";return{span:o,layoutMode:r,transposedTableWidth:l,hiddenWeekdays:a,gapMinutes:i,showNight:t.showNight===!0,includeArchived:t.includeArchived!==!1,hideShortBlocks:t.hideShortBlocks===!0,showMessageBadge:t.showMessageBadge!==!1,hideWeekMsgTime:t.hideWeekMsgTime!==!1,blockLabelMode:d,includeSidechat:t.includeSidechat===!0,includeSubagent:t.includeSubagent===!0,includeInternal:typeof t.includeInternal=="boolean"?t.includeInternal:null,sideCollapsed:typeof t.sideCollapsed=="boolean"?t.sideCollapsed:null,sideTab:h,agendaGranularity:g,wsSectionCollapsed:t.wsSectionCollapsed===!0,wsSortKey:m,wsSortDir:b,wsShowAll:t.wsShowAll===!0,wsColorMap:ta(t.wsColorMap),hiddenWorkspaceIds:ea(t.hiddenWorkspaceIds)}}function Oo(e){if(!e||typeof e.getItem!="function")return Dn(Ds);try{let t=e.getItem(Wo);return Dn(t?JSON.parse(t):Ds)}catch{return Dn(Ds)}}function $o(e,t){let n=Dn(t);if(!e||typeof e.setItem!="function")return n;try{e.setItem(Wo,JSON.stringify(n))}catch{}return n}var Wn="cubic-bezier(0.32, 0.72, 0, 1)";function Os(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function na(e){let t=Number.isFinite(e)&&e>0?e:600;return Math.min(Math.max(Math.round(t*.55),180),320)}function sa(e,t){if(!Number.isFinite(e)||Math.abs(e)<1)return 0;let n=Number.isFinite(t)&&t>0?t:240;return Math.max(-n,Math.min(n,e))}function oa(e){let t=Math.max(0,e.stickyHeadH),n=Math.max(0,e.shellHeight-t);if(n<12)return null;let o=Math.max(0,Math.round(e.anchorBottomRelShell-t)),r=n-o;if(r<12)return null;let l=typeof e.gapHeight=="number"&&Number.isFinite(e.gapHeight)&&e.gapHeight>0?Math.min(e.sliceHeight,e.gapHeight):e.sliceHeight,a=Math.round(Math.min(l,e.maxGlide,r));return a<12?null:{top:o,height:a}}function zo(e){let t=Math.max(0,e.stickyHeadH)+6,n=Math.max(t+24,e.viewportHeight-10),o=e.targetRelTop+Math.max(24,e.targetHeight),r=0;if(e.targetRelTop<t)r=e.targetRelTop-t;else if(o>n)r=Math.min(e.targetRelTop-t,o-n);else return null;let l=Math.max(0,e.maxScrollTop),a=Math.max(0,Math.min(l,Math.round(e.currentScrollTop+r)));return Math.abs(a-e.currentScrollTop)>=1?a:null}function Ws(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):e.replace(/["\\]/g,"\\$&")}function ra(e){return e.hasAttribute("id")&&e.removeAttribute("id"),e.removeAttribute("data-sc-tp-flip"),e.removeAttribute("data-sc-tp-blk-row"),e.removeAttribute("data-sc-tp-msg-bid"),e.removeAttribute("data-sc-tp-msg-idx"),e.querySelectorAll("[id]").forEach(t=>t.removeAttribute("id")),e}function jt(e){for(;e.length>0;){let t=e.pop();if(t){t.onfinish=null,t.oncancel=null;try{t.cancel()}catch{}}}}function en(e,t){if(t.current){let n=t.current;t.current=null,n()}if(e)for(;e.firstChild;)e.removeChild(e.firstChild)}function Hs(e,t){if(!t)return;e.push(t);let n=()=>{let o=e.indexOf(t);o>=0&&e.splice(o,1)};t.onfinish=n,t.oncancel=n}function aa(e,t,n,o){let r=o.kind==="day"?`[data-sc-tp-day="${Ws(o.id)}"] .sc-tp-row`:`[data-sc-tp-blk="${Ws(o.id)}"] .sc-tp-row.is-msg`,l=e.querySelectorAll(r);if(l.length===0)return null;let a=n.top+34,i=n.bottom,h=[],g=1/0,m=-1/0,b=1/0;for(let C=0;C<l.length&&h.length<12;C+=1){let L=l[C],D=L.getBoundingClientRect();D.height<=0||D.bottom<=a+1||D.top>=i-1||(h.length===0&&(b=D.top),g=Math.min(g,Math.max(a,D.top)),m=Math.max(m,Math.min(i,D.bottom)),h.push(ra(L.cloneNode(!0))))}if(h.length===0||!Number.isFinite(g)||!Number.isFinite(b))return null;let d=Math.round(m-g);return d<12?null:{width:e.clientWidth||Math.round(n.width),height:d,firstRowTopRelShell:Math.round(b-t.top),nodes:h}}function Fo(e,t,n,o,r,l){if(jt(o),en(r,l),Os()||!e||typeof e.getBoundingClientRect!="function")return null;let a=e.getBoundingClientRect(),i=t&&typeof t.getBoundingClientRect=="function"?t.getBoundingClientRect():a,h=a.height||e.clientHeight||600,g=new Map,m=e.querySelectorAll("[data-sc-tp-flip]");for(let L=0;L<m.length;L+=1){let D=m[L],$=D.getAttribute("data-sc-tp-flip");if(!$)continue;let P=D.getBoundingClientRect();if(P.height<=0)continue;let W=P.top-a.top;if(W>h*2)break;P.bottom-a.top<-h||g.set($,W)}let b=n.anchorKey||"",d=b&&g.has(b)?g.get(b)??null:null,C=n.mode==="collapse"&&n.veilTarget?aa(e,i,a,n.veilTarget):null;return{mode:n.mode,anchorKey:b,anchorOrigTop:d,beforeScrollTop:e.scrollTop||0,before:g,veilSlice:C}}function _o(e,t,n,o,r,l){if(!e||!o||Os()||typeof e.getBoundingClientRect!="function")return;jt(r);let a=e.getBoundingClientRect(),i=t&&typeof t.getBoundingClientRect=="function"?t.getBoundingClientRect():a,h=a.height||e.clientHeight||600,g=i.height||t&&t.clientHeight||h,m=na(h),b=null,d=null;if(o.anchorKey){let _=e.querySelector(`[data-sc-tp-flip="${Ws(o.anchorKey)}"]`);if(_){let k=_.getBoundingClientRect();k.height>0&&(b=k.top-a.top,d=k.bottom-i.top)}}let C=o.anchorOrigTop!==null&&b!==null&&b-o.anchorOrigTop>2,L=(e.scrollTop||0)<o.beforeScrollTop-2,D=[],$,P=!1,W=e.querySelectorAll("[data-sc-tp-flip]");for(let _=0;_<W.length;_+=1){let k=W[_],T=k.getAttribute("data-sc-tp-flip");if(!T)continue;let j=o.before.get(T);if(j!==void 0&&(P=!0),typeof k.animate!="function")continue;let K=k.getBoundingClientRect();if(K.height<=0)continue;let J=K.top-a.top,V=K.bottom-a.top;if(J>h+80)break;if(!(V<-80)){if(D.length>=48)break;if(j!==void 0){let G=j-J,w=sa(G,m);w!==0&&(D.push({el:k,kind:"shift",dy:w}),$===void 0&&G>4&&d!==null&&K.top-i.top>=d-2&&($=G))}else if(o.mode==="expand"||o.mode==="expand-all")D.push({el:k,kind:"reveal",dy:0});else if(o.mode==="collapse"||o.mode==="collapse-all"){let G=(C||L)&&!P?-m:m;D.push({el:k,kind:"shift",dy:G})}}}for(let _=0;_<D.length;_+=1){let k=D[_];if(k.kind==="shift"){let T=k.el.animate([{transform:`translate3d(0, ${k.dy.toFixed(1)}px, 0)`},{transform:"translate3d(0, 0, 0)"}],{duration:230,easing:Wn});Hs(r,T)}else{let T=k.el.animate([{opacity:0,transform:"translate3d(0, -10px, 0)"},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:200,easing:Wn});Hs(r,T)}}if(o.mode==="collapse"&&o.veilSlice&&n&&!C&&d!==null){let _=oa({anchorBottomRelShell:d,stickyHeadH:34,shellHeight:g,sliceHeight:o.veilSlice.height,maxGlide:m,gapHeight:$});if(_&&typeof document<"u"){let k=document.createElement("div");if(typeof k.animate=="function"){en(n,l),k.className="sc-tp-veil-slice",k.style.top=`${_.top}px`,k.style.width=`${o.veilSlice.width}px`,k.style.height=`${_.height}px`;let T=document.createElement("div");T.className="sc-tp-veil-inner";let j=34+_.top,K=Math.round(Math.min(0,o.veilSlice.firstRowTopRelShell-j));K!==0&&(T.style.transform=`translate3d(0, ${K}px, 0)`);for(let z=0;z<o.veilSlice.nodes.length;z+=1)T.appendChild(o.veilSlice.nodes[z]);k.appendChild(T),n.appendChild(k);let J=null,V=null,G=null,w=!1,N=()=>{if(!w){if(w=!0,J&&(clearTimeout(J),J=null),V){V.onfinish=null,V.oncancel=null;try{V.cancel()}catch{}V=null}if(G){try{G.cancel()}catch{}G=null}k.parentNode&&k.parentNode.removeChild(k),l.current===N&&(l.current=null)}};l.current=N,V=k.animate([{clipPath:"inset(0 0 0 0)",opacity:.96},{clipPath:"inset(0 0 100% 0)",opacity:0}],{duration:220,easing:Wn,fill:"forwards"}),typeof T.animate=="function"&&(G=T.animate([{transform:`translate3d(0, ${K}px, 0)`},{transform:`translate3d(0, ${K-8}px, 0)`}],{duration:220,easing:Wn,fill:"forwards"})),V.onfinish=N,V.oncancel=N,J=setTimeout(N,320)}}}}function Ko(e,t,n){if(!e||Os()||typeof e.getBoundingClientRect!="function")return;jt(n);let r=(t<0?-1:1)*36,l=e.getBoundingClientRect(),a=l.height||e.clientHeight||600,i=[],h=e.querySelectorAll("[data-sc-tp-flip]");for(let g=0;g<h.length&&i.length<48;g+=1){let m=h[g];if(typeof m.animate!="function")continue;let b=m.getBoundingClientRect();if(b.height<=0)continue;let d=b.top-l.top,C=b.bottom-l.top;if(d>a+60)break;C<-40||i.push(m)}for(let g=0;g<i.length;g+=1){let m=i[g].animate([{opacity:.78,transform:`translate3d(0, ${r}px, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:200,easing:Wn});Hs(n,m)}}var la=380,Ro=typeof window<"u"?y.default.useLayoutEffect:y.default.useEffect,ca=5.5;function $s(e){return typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(e):e.replace(/["\\]/g,"\\$&")}function da(e,t,n){let o=n>0?n:t>0?t:1e3,r=Math.min(rs,Math.max(bn,Math.floor(o*.55)));return Math.max(bn,Math.min(r,Math.round(e)))}function as(e,t,n,o){if(!e)return{relX:0,hoverMin:n.startMinBound,hits:[]};let r=e.getBoundingClientRect(),l=Math.max(0,Math.min(r.width,t-r.left)),a=r.width>0?l/r.width:0,i=n.startMinBound+a*n.totalMin,h=r.width>0?4/r.width*n.totalMin:3,g=wo(o,i,h,{startMin:n.startMinBound,endMin:n.endMinBound});return{relX:l,hoverMin:i,hits:g}}function qo(e,t,n){e&&e.classList.remove("has-hit"),t&&(t.style.display="none"),n()}function jo(e,t,n){if(t===n)return!0;let o=qt(e.id,0);if(!!t[o]!=!!n[o])return!1;let r=e.messages||[];for(let l=0;l<r.length;l+=1){let a=qt(e.id,r[l].index||l+1);if(!!t[a]!=!!n[a])return!1}return!0}function ua(e,t){return e.block===t.block&&e.locale===t.locale&&e.barCss===t.barCss&&e.bgCss===t.bgCss&&e.textCss===t.textCss&&e.axis===t.axis&&e.isToday===t.isToday&&e.isExpanded===t.isExpanded&&e.showMessageBadge===t.showMessageBadge&&e.blockLabelMode===t.blockLabelMode&&e.trimmedQuery===t.trimmedQuery&&e.isParentSelected===t.isParentSelected&&e.selectedMsgForBlock===t.selectedMsgForBlock&&e.hasOpenOverlay===t.hasOpenOverlay&&e.actionsRef===t.actionsRef&&jo(t.block,e.scrubHighlights,t.scrubHighlights)}var pa=y.default.memo(function(t){let{block:n,locale:o,barCss:r,bgCss:l,textCss:a,axis:i,isToday:h,isExpanded:g,showMessageBadge:m,blockLabelMode:b,trimmedQuery:d,isParentSelected:C,selectedMsgForBlock:L,hasOpenOverlay:D,scrubHighlights:$,actionsRef:P}=t,W=y.default.useMemo(()=>Ke(o),[o]),_=n.messages||[],k=_.length>=2,T=k?null:_[0]||En(n),j=y.default.useRef(null),K=y.default.useRef(null),J=y.default.useRef(0),V=n.endMin>i.startMinBound&&n.startMin<i.endMinBound,G=Math.max(i.startMinBound,n.startMin),w=Math.min(i.endMinBound,n.endMin),N=(G-i.startMinBound)/i.totalMin*100,z=Math.max(.9,(w-G)/i.totalMin*100),re=!!$[qt(n.id,0)],Y=["sc-tp-row"];g&&Y.push("is-blk-expanded"),C&&Y.push("is-selected"),re&&Y.push("is-scrub-hl");let Z=()=>qo(j.current,K.current,P.current.hideScrubTip),q=H=>{if(!k)return;if(g){Z();return}let{relX:f,hoverMin:R,hits:ne}=as(j.current,H.clientX,i,[n]);ne.length>0?(j.current&&j.current.classList.add("has-hit"),K.current&&(K.current.style.display="block",K.current.style.left=`${f}px`),P.current.showScrubTip(n.date,R,ne,H,n)):Z()},ce=H=>{if(!k)return;if(g){if(H.stopPropagation(),D){P.current.onDismissOverlays();return}P.current.onCollapseBlockFromEmptyTrack(n);return}let{hits:f}=as(j.current,H.clientX,i,[n]);f.length!==0&&(H.stopPropagation(),Z(),P.current.onScrubClickHits(n.date,f))},Ie={"--sc-ev-bar":r,"--sc-ev-bg":l,"--sc-ev-text":a};return y.default.createElement("div",{className:`sc-tp-blk-group${g?" is-expanded":""}`,"data-sc-tp-blk":n.id,"data-sc-tp-multi":k?"1":"0"},y.default.createElement("div",{className:Y.join(" "),style:Ie,"data-sc-tp-blk-row":n.id,"data-sc-tp-flip":`blk:${n.id}`},y.default.createElement("div",{className:"sc-tp-cell-left",title:k?W("tpToggleBlockTitle"):void 0,onMouseEnter:!k&&T?H=>P.current.onEnterMsgTooltip(n,T,H):void 0,onMouseMove:!k&&T?H=>P.current.onMoveMsgTooltip(H):void 0,onMouseLeave:!k&&T?()=>P.current.onClearMsgTooltip():void 0,onClick:H=>{H.stopPropagation();let f=P.current;if(k){let R=f.nowFn();if(R-J.current<la){J.current=0,f.onOpenSessionChat(n);return}J.current=R,f.onToggleBlockExpand(n,g)}else f.onClearMsgTooltip(),f.onOpenBlockDetail(n,H,null,1)}},n.isLive?y.default.createElement("span",{className:"sc-live-dot"}):y.default.createElement("span",{className:"sc-tp-ws-dot"}),y.default.createElement("span",{className:"sc-tp-row-time"},ue(n.startMin)),y.default.createElement("span",{className:"sc-tp-row-mid"},y.default.createElement("span",{className:"sc-tp-row-title"},n.title),k?y.default.createElement("span",{className:"sc-tp-row-exp-meta"},y.default.createElement("span",null,"\u2013",ue(n.endMin)),y.default.createElement("span",{className:"sc-tp-row-exp-dur"},Ge(Math.max(1,n.endMin-n.startMin),o))):null),Zt(mn(n,b),"sc-tp-row-ws"),n.partTotal>1?y.default.createElement("span",{className:"sc-tp-part-pill"},n.partIdx,"/",n.partTotal):null,k?y.default.createElement("span",{className:`sc-tp-count-pill${!m&&!g?" is-hidden-opt":""}`},y.default.createElement("span",null,W("msgCountUnit",{count:n.messageCount||_.length})),y.default.createElement("span",{className:"sc-tp-count-chev"},"\u25BE")):null),y.default.createElement("div",{ref:j,className:"sc-tp-cell-right",onMouseMove:k?q:void 0,onMouseLeave:k?Z:void 0,onClick:k?ce:void 0},h&&i.showNowLine?y.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${i.nowPct}%`}}):null,V?y.default.createElement("div",{className:"sc-tp-bar",style:{left:`${N}%`,width:`${z}%`},onMouseEnter:!k&&T?H=>P.current.onEnterMsgTooltip(n,T,H):void 0,onMouseMove:!k&&T?H=>P.current.onMoveMsgTooltip(H):void 0,onMouseLeave:!k&&T?()=>P.current.onClearMsgTooltip():void 0,onClick:k?void 0:H=>{H.stopPropagation(),P.current.onClearMsgTooltip(),P.current.onOpenBlockDetail(n,H,null,1)}}):null,k?y.default.createElement("div",{ref:K,className:"sc-tp-scrub-line"}):null)),k&&g?_.map((H,f)=>{let R=H.index||f+1,ne=!!(d&&kt(H,d)),me=Math.max(H.endMin||H.startMin+5,H.startMin+4),be=Math.max(i.startMinBound,H.startMin),je=Math.min(i.endMinBound,me),ze=H.startMin<=i.endMinBound&&me>=i.startMinBound,Fe=(be-i.startMinBound)/i.totalMin*100,De=Math.max(.8,(je-be)/i.totalMin*100),xe=L===R,Te=!!$[qt(n.id,R)],st=["sc-tp-row","is-msg"];ne&&st.push("is-match"),xe&&st.push("is-selected"),Te&&st.push("is-scrub-hl");let Qe=H.isScheduled?H.triggerKind==="webhook"?W("scheduledWebhookTag"):W("scheduledCronTag"):"";return y.default.createElement("div",{key:`${n.id}#${R}:${H.seq}`,className:st.join(" "),style:Ie,"data-sc-tp-msg-bid":n.id,"data-sc-tp-msg-idx":R,"data-sc-tp-flip":`msg:${n.id}#${R}`},y.default.createElement("div",{className:"sc-tp-cell-left",onMouseEnter:ge=>P.current.onEnterMsgTooltip(n,H,ge),onMouseMove:ge=>P.current.onMoveMsgTooltip(ge),onMouseLeave:()=>P.current.onClearMsgTooltip(),onClick:ge=>{ge.stopPropagation(),P.current.onClearMsgTooltip(),P.current.onOpenBlockDetail(n,ge,null,R)}},y.default.createElement("span",{className:"sc-tp-msg-idx",style:{color:a}},"#",R),y.default.createElement("span",{className:"sc-tp-row-time"},ue(H.startMin)),Qe?y.default.createElement("span",{className:"sc-tp-sched-tag"},Qe):null,y.default.createElement("span",{className:"sc-tp-row-title"},H.userPreview||n.title),H.foldedCount>0?y.default.createElement("span",{className:"sc-tp-wakeup-tag",title:W("foldedWakeupTooltip",{count:H.foldedCount})},W("foldedWakeupBadge",{count:H.foldedCount})):null),y.default.createElement("div",{className:"sc-tp-cell-right"},h&&i.showNowLine?y.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${i.nowPct}%`}}):null,ze?y.default.createElement("div",{className:"sc-tp-msg-span",style:{left:`${Fe}%`,width:`${De}%`},onMouseEnter:ge=>P.current.onEnterMsgTooltip(n,H,ge),onMouseMove:ge=>P.current.onMoveMsgTooltip(ge),onMouseLeave:()=>P.current.onClearMsgTooltip(),onClick:ge=>{ge.stopPropagation(),P.current.onClearMsgTooltip(),P.current.onOpenBlockDetail(n,ge,null,R)}}):null))}):null)},ua);function ga(e,t){if(e.iso!==t.iso||e.dayBlocks!==t.dayBlocks||e.locale!==t.locale||e.theme!==t.theme||e.wsById!==t.wsById||e.wsColorMap!==t.wsColorMap||e.todayIso!==t.todayIso||e.isFocused!==t.isFocused||e.isCollapsed!==t.isCollapsed||e.isTempRevealed!==t.isTempRevealed||e.axis!==t.axis||e.showMessageBadge!==t.showMessageBadge||e.blockLabelMode!==t.blockLabelMode||e.trimmedQuery!==t.trimmedQuery||e.hasOpenOverlay!==t.hasOpenOverlay||e.actionsRef!==t.actionsRef)return!1;if(t.isCollapsed)return!0;let n=t.dayBlocks,o=e.selectedBlockId!==t.selectedBlockId||e.selectedMsgIndex!==t.selectedMsgIndex,r=e.expandedBlocks!==t.expandedBlocks,l=e.searchCollapsedBlocks!==t.searchCollapsedBlocks,a=e.scrubHighlights!==t.scrubHighlights;if(!o&&!r&&!l&&!a)return!0;for(let i=0;i<n.length;i+=1){let h=n[i];if(o&&(e.selectedBlockId===h.id||t.selectedBlockId===h.id)||r&&!!e.expandedBlocks[h.id]!=!!t.expandedBlocks[h.id]||l&&!!e.searchCollapsedBlocks[h.id]!=!!t.searchCollapsedBlocks[h.id]||a&&!jo(h,e.scrubHighlights,t.scrubHighlights))return!1}return!0}var ha=y.default.memo(function(t){let{iso:n,dayBlocks:o,locale:r,theme:l,wsById:a,wsColorMap:i,todayIso:h,isFocused:g,isCollapsed:m,isTempRevealed:b,axis:d,showMessageBadge:C,blockLabelMode:L,trimmedQuery:D,selectedBlockId:$,selectedMsgIndex:P,hasOpenOverlay:W,expandedBlocks:_,searchCollapsedBlocks:k,scrubHighlights:T,actionsRef:j}=t,K=y.default.useMemo(()=>Ke(r),[r]),J=y.default.useRef(null),V=y.default.useRef(null),w=Ne(n).getDay(),N=n===h,z=w===0||w===6,re=Lt(n,r),Y=y.default.useMemo(()=>Et(o),[o]),Z=y.default.useMemo(()=>xo(o,d.startMinBound,d.endMinBound,ca),[o,d.startMinBound,d.endMinBound]),q=()=>qo(J.current,V.current,j.current.hideScrubTip),ce=f=>{if(!m){q();return}let{relX:R,hoverMin:ne,hits:me}=as(J.current,f.clientX,d,o);me.length>0?(J.current&&J.current.classList.add("has-hit"),V.current&&(V.current.style.display="block",V.current.style.left=`${R}px`),j.current.showScrubTip(n,ne,me,f)):q()},Ie=f=>{if(!m){if(f.stopPropagation(),W){j.current.onDismissOverlays();return}j.current.onCollapseDayFromEmptyTrack(n);return}let{hits:R}=as(J.current,f.clientX,d,o);R.length!==0&&(f.stopPropagation(),q(),j.current.onScrubClickHits(n,R))},H=["sc-tp-day-head"];return z&&H.push("is-weekend"),N&&H.push("is-today"),g&&H.push("is-focused"),y.default.createElement("div",{className:`sc-tp-day-group${m?" is-day-collapsed":""}`,"data-sc-tp-day":n},y.default.createElement("div",{className:H.join(" "),"data-sc-tp-flip":`day:${n}`},y.default.createElement("div",{className:"sc-tp-day-left",title:K("tpToggleDayTitle"),onClick:f=>{f.stopPropagation(),j.current.onToggleDayCollapse(n,m)}},y.default.createElement("div",{className:"sc-tp-day-id"},y.default.createElement("span",{className:"sc-tp-day-wd"},N?`${K("today")} \xB7 ${re}`:re),y.default.createElement("span",{className:"sc-tp-day-md"},ns(n)),b?y.default.createElement("span",{className:"sc-temp-tag"},y.default.createElement("span",null,K("tempRevealedTag")),y.default.createElement("button",{type:"button",className:"sc-temp-x",title:K("tempRehideTitle"),"aria-label":K("tempRehideTitle"),onClick:f=>{f.stopPropagation(),j.current.onRehideTempDate(n)}},"\xD7")):null),y.default.createElement("div",{className:"sc-tp-day-right-meta"},y.default.createElement("span",{className:"sc-tp-day-collapsed-tag"},K("tpDayCollapsedTag")),y.default.createElement("span",{className:"sc-tp-day-stat"},Y.netMinutes>0?Ge(Y.netMinutes,r):"0m"," \xB7"," ",K("tpDayBlocksCount",{count:o.length})))),y.default.createElement("div",{ref:J,className:"sc-tp-day-right",onMouseMove:ce,onMouseLeave:q,onClick:Ie},o.filter(f=>f.endMin>d.startMinBound&&f.startMin<d.endMinBound).map(f=>{let R=a.get(f.workspaceId)||{id:f.workspaceId,path:f.workspacePath},ne=Ve(R,i,l),me=Math.max(d.startMinBound,f.startMin),be=Math.min(d.endMinBound,f.endMin),je=(me-d.startMinBound)/d.totalMin*100,ze=Math.max(.8,(be-me)/d.totalMin*100);return y.default.createElement("span",{key:f.id,className:"sc-tp-day-summary-seg",style:{left:`${je}%`,width:`${ze}%`,"--sc-ev-bar":ne.barCss}})}),Z.map(f=>y.default.createElement("span",{key:`${f.startMin}-${f.endMin}`,className:"sc-tp-day-dur-lbl",style:{left:`calc(${f.endPct}% + 6px)`}},Ge(f.durationMin,r))),N&&d.showNowLine?y.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${d.nowPct}%`}}):null,y.default.createElement("div",{ref:V,className:"sc-tp-scrub-line"}))),m?null:o.length===0?y.default.createElement("div",{className:"sc-tp-row is-empty","data-sc-tp-flip":`empty:${n}`},y.default.createElement("div",{className:"sc-tp-cell-left is-empty"},K(D?"agendaNoMatch":"tpDayEmpty")),y.default.createElement("div",{className:"sc-tp-cell-right"},N&&d.showNowLine?y.default.createElement("div",{className:"sc-tp-now-v",style:{left:`${d.nowPct}%`}}):null)):o.map(f=>{let R=a.get(f.workspaceId)||{id:f.workspaceId,path:f.workspacePath},ne=Ve(R,i,l),me=(f.messages||[]).length>=2,be=!!(me&&D&&(f.messages||[]).some(De=>kt(De,D))),je=me&&(!!_[f.id]||be&&!k[f.id]),ze=f.id===$&&(!me||P===0),Fe=f.id===$?P:0;return y.default.createElement(pa,{key:f.id,block:f,locale:r,barCss:ne.barCss,bgCss:ne.bgCss,textCss:ne.textCss,axis:d,isToday:N,isExpanded:je,showMessageBadge:C,blockLabelMode:L,trimmedQuery:D,isParentSelected:ze,selectedMsgForBlock:Fe,hasOpenOverlay:W,scrubHighlights:T,actionsRef:j})}))},ga);function Uo(e){let{locale:t,theme:n,visibleDates:o,blocksByDay:r,wsById:l,wsColorMap:a,todayIso:i,focusedDate:h,startHour:g,endHour:m,showNight:b,showNowLine:d,nowMinutes:C,isWeekSpan:L,hiddenWeekdaySet:D,tempRevealedSet:$,showMessageBadge:P,blockLabelMode:W,trimmedQuery:_,selectedBlockId:k,selectedMsgIndex:T,hasOpenOverlay:j,collapsedDays:K,expandedBlocks:J,searchCollapsedBlocks:V,scrubHighlights:G,tableWidth:w,stageWidth:N,scrollTarget:z,stageRef:re,scrubTipRef:Y,gridAnimCls:Z,onGridAnimEnd:q,onScrollCanvas:ce,onProgrammaticScroll:Ie,onSuppressStageClick:H,onDismissOverlays:f,onCommitTableWidth:R,onToggleDayCollapse:ne,onCollapseDayFromEmptyTrack:me,onToggleBlockExpand:be,onCollapseBlockFromEmptyTrack:je,onBatchToggleBlocks:ze,onScrubClickHits:Fe,onRehideTempDate:De,onOpenBlockDetail:xe,onOpenSessionChat:Te,onEnterMsgTooltip:st,onMoveMsgTooltip:Qe,onClearMsgTooltip:ge}=e,tn=e.now||Date.now,Ce=y.default.useMemo(()=>Ke(t),[t]),ae=y.default.useRef(null),Oe=y.default.useRef(null),v=y.default.useRef(null),F=y.default.useRef(null),ie=y.default.useRef([]),ve=y.default.useRef(null),We=y.default.useRef(null),Je=y.default.useRef(0),ye=y.default.useRef(""),[we,he]=y.default.useState(0),de=Math.max(1,m-g),Ue=g*60,ot=m*60,Ze=de*60,vt=(C-Ue)/Ze*100,St=y.default.useMemo(()=>({hrs:de,startMinBound:Ue,endMinBound:ot,totalMin:Ze,showNowLine:d,nowPct:vt,headGridStyle:{gridTemplateColumns:`repeat(${de}, minmax(0, 1fr))`}}),[de,Ue,ot,Ze,d,vt]),Mt=da(w,N,we),At=y.default.useCallback(B=>{We.current=Fo(Oe.current,ae.current,B,ie.current,v.current,ve)},[]);y.default.useEffect(()=>{let B=Oe.current;if(!B||typeof window>"u")return;let le=()=>{let oe=Math.round(B.clientWidth||0);oe>0&&he(Be=>Be===oe?Be:oe)};if(le(),typeof ResizeObserver=="function"){let oe=new ResizeObserver(le);return oe.observe(B),()=>oe.disconnect()}return window.addEventListener("resize",le),()=>window.removeEventListener("resize",le)},[]),y.default.useEffect(()=>()=>{F.current&&F.current(),jt(ie.current),en(v.current,ve);let B=Y.current;B&&B.classList.remove("is-show")},[Y]),Ro(()=>{We.current=null,jt(ie.current),en(v.current,ve)},[o,g,m,_]),Ro(()=>{let B=Oe.current,le=ae.current,oe=v.current;if(!B)return;let Be=0,Ee=1;if(z&&z.seq&&z.seq!==Je.current){Je.current=z.seq,jt(ie.current);let Le=null;if(z.blockId&&z.msgIdx&&z.msgIdx>0&&(Le=B.querySelector(`[data-sc-tp-msg-bid="${$s(z.blockId)}"][data-sc-tp-msg-idx="${z.msgIdx}"]`)),!Le&&z.blockId&&(Le=B.querySelector(`[data-sc-tp-blk-row="${$s(z.blockId)}"]`)),!Le&&z.dayIso&&(Le=B.querySelector(`[data-sc-tp-day="${$s(z.dayIso)}"] > .sc-tp-day-head`)),Le&&typeof Le.getBoundingClientRect=="function"){let yt=B.getBoundingClientRect(),et=Le.getBoundingClientRect(),rt=yt.height||B.clientHeight||600,Ye=Math.max(0,(B.scrollHeight||0)-(B.clientHeight||rt)),Re=B.scrollTop||0,ke=zo({currentScrollTop:Re,targetRelTop:et.top-yt.top,targetHeight:et.height||Le.offsetHeight||33,viewportHeight:rt,stickyHeadH:34,maxScrollTop:Ye});ke!==null&&(Ie(320),B.scrollTop=ke,Be=Math.abs(ke-Re),Ee=ke>=Re?1:-1)}}let $e=We.current;$e?(We.current=null,_o(B,le,oe,$e,ie.current,ve)):Be>=24&&Ko(B,Ee,ie.current)},[K,J,V,z,Ie]);let Tt=y.default.useCallback(()=>{ye.current="";let B=Y.current;B&&B.classList.remove("is-show")},[Y]),He=y.default.useCallback((B,le,oe,Be,Ee=null)=>{let $e=Y.current;if(!$e||oe.length===0){Tt();return}let Le=ue(le),yt=Ee?l.get(Ee.workspaceId)||{id:Ee.workspaceId,path:Ee.workspacePath}:null,et=yt?Ve(yt,a,n):null,rt=Ee?Ln(Ee):"",Ye=oe.map(Se=>{let Ae=l.get(Se.block.workspaceId)||{id:Se.block.workspaceId,path:Se.block.workspacePath},pt=Ve(Ae,a,n),It=Ee?"":Ln(Se.block);return{h:Se,col:pt,label:It}}),Re=`${B}|${t}|${Ee?`${Ee.id}:${rt}:${et?.textCss||""}`:""}|${n}|${Le}|${Ye.map(({h:Se,col:Ae,label:pt})=>`${Se.block.id}#${Se.msgIdx}:${Se.viaGap?1:0}:${pt}:${Ae.barCss}:${Ae.textCss}`).join(",")}`;if(Re!==ye.current){ye.current=Re;let Se=document.createDocumentFragment(),Ae=document.createElement("div");Ae.className="sc-scrub-tip-head";let pt=document.createElement("span");if(pt.className="sc-scrub-tip-head-left",Ee&&et){let ee=document.createElement("span");ee.className="sc-scrub-tip-scope-title",ee.style.color=et.textCss,ee.textContent=rt;let at=document.createElement("span");at.className="sc-scrub-tip-scope-time",at.textContent=`\xB7 ${Le}`,pt.append(ee,at)}else pt.textContent=`${B} ${Lt(B,t)} \xB7 ${Le}`;let It=document.createElement("span");It.className="sc-scrub-tip-cnt",It.textContent=Ce("tpScrubActiveMsgs",{count:oe.length}),Ae.append(pt,It),Se.appendChild(Ae);let gt=document.createElement("div");gt.className="sc-scrub-tip-list";for(let{h:ee,col:at,label:it}of Ye){let Ot=document.createElement("div");Ot.className="sc-scrub-tip-item";let Q=document.createElement("span");Q.className="sc-scrub-tip-dot",Q.style.background=at.barCss;let ln=document.createElement("div");ln.className="sc-scrub-tip-body";let ht=document.createElement("div");if(ht.className="sc-scrub-tip-meta",!Ee){let ft=document.createElement("span");ft.className="sc-scrub-tip-ws",ft.style.color=at.textCss,ft.textContent=it,ht.appendChild(ft)}let lt=document.createElement("span");if(lt.textContent=`#${ee.msgIdx} \xB7 ${ue(ee.msg.startMin)}\u2013${ue(Math.max(ee.msg.endMin||ee.msg.startMin+5,ee.msg.startMin+1))}`,ht.appendChild(lt),ee.viaGap){let ft=document.createElement("span");ft.className="sc-scrub-tip-gap",ft.textContent=Ce("tpScrubGapTag"),ht.appendChild(ft)}let xn=document.createElement("div");xn.className="sc-scrub-tip-title",xn.textContent=ee.msg.userPreview||ee.block.title,ln.append(ht,xn),Ot.append(Q,ln),gt.appendChild(Ot)}Se.appendChild(gt);let Xe=document.createElement("div");Xe.className="sc-scrub-tip-hint",Xe.textContent=oe.length>1?Ce("tpScrubHintMulti",{count:oe.length}):Ce("tpScrubHintSingle"),Se.appendChild(Xe),$e.replaceChildren(Se)}$e.classList.add("is-show");let ke=re.current?.getBoundingClientRect()||{left:0,top:0,width:window.innerWidth||1e3,height:window.innerHeight||680},Ht=$e.offsetWidth||320,Nt=$e.offsetHeight||120,Pt=Be.clientX-ke.left,rn=Be.clientY-ke.top,an=Pt+14;an+Ht>ke.width-10&&(an=Math.max(10,Pt-Ht-14));let Vt=rn+14;Vt+Nt>ke.height-10&&(Vt=Math.max(10,rn-Nt-12)),$e.style.left=`${Math.round(an)}px`,$e.style.top=`${Math.round(Vt)}px`},[Tt,t,Y,re,Ce,n,l,a]),vn=(B,le)=>{At({mode:le?"expand":"collapse",anchorKey:`day:${B}`,veilTarget:le?null:{kind:"day",id:B}}),ne(B)},yn=B=>{At({mode:"collapse",anchorKey:`day:${B}`,veilTarget:{kind:"day",id:B}}),me(B)},nn=(B,le)=>{At({mode:le?"collapse":"expand",anchorKey:`blk:${B.id}`,veilTarget:le?{kind:"block",id:B.id}:null}),be(B,le)},sn=B=>{At({mode:"collapse",anchorKey:`blk:${B.id}`,veilTarget:{kind:"block",id:B.id}}),je(B)},Dt=(B,le)=>{At({mode:"expand",anchorKey:`day:${B}`,veilTarget:null}),Fe(B,le)},Ct=y.default.useRef({showScrubTip:He,hideScrubTip:Tt,onDismissOverlays:f,onToggleDayCollapse:vn,onCollapseDayFromEmptyTrack:yn,onToggleBlockExpand:nn,onCollapseBlockFromEmptyTrack:sn,onScrubClickHits:Dt,onRehideTempDate:De,onOpenBlockDetail:xe,onOpenSessionChat:Te,onEnterMsgTooltip:st,onMoveMsgTooltip:Qe,onClearMsgTooltip:ge,nowFn:tn});Ct.current={showScrubTip:He,hideScrubTip:Tt,onDismissOverlays:f,onToggleDayCollapse:vn,onCollapseDayFromEmptyTrack:yn,onToggleBlockExpand:nn,onCollapseBlockFromEmptyTrack:sn,onScrubClickHits:Dt,onRehideTempDate:De,onOpenBlockDetail:xe,onOpenSessionChat:Te,onEnterMsgTooltip:st,onMoveMsgTooltip:Qe,onClearMsgTooltip:ge,nowFn:tn};let Wt=[],on=0;for(let B of o){let le=r.get(B)||[];for(let oe of le)if((oe.messages||[]).length>=2){Wt.push(oe.id);let Be=!!(_&&(oe.messages||[]).some($e=>kt($e,_)));(!!J[oe.id]||Be&&!V[oe.id])&&(on+=1)}}let Ut=Wt.length>0&&on===Wt.length,$n=B=>{if(B.button!==0)return;B.preventDefault(),B.stopPropagation(),F.current&&F.current(),jt(ie.current),en(v.current,ve);let le=ae.current,oe=Oe.current,Be=B.currentTarget;if(!le||!oe)return;Be.classList.add("is-dragging");let Ee=B.clientX,$e=Mt,Le=oe.clientWidth||we||N||1e3,yt=Math.min(rs,Math.max(bn,Math.floor(Le*.55))),et=$e,rt=!1,Ye=Ht=>{let Nt=Ht.clientX-Ee;!rt&&Math.abs(Nt)>2&&(rt=!0),et=Math.max(bn,Math.min(yt,Math.round($e+Nt))),le.style.setProperty("--sc-tp-cols",`${et}px minmax(0, 1fr)`)},Re=()=>{Be.classList.remove("is-dragging"),window.removeEventListener("pointermove",Ye),window.removeEventListener("pointerup",ke),window.removeEventListener("pointercancel",ke),window.removeEventListener("blur",ke),F.current===Re&&(F.current=null)},ke=()=>{rt&&(H(220),R(et)),Re()};F.current=Re,window.addEventListener("pointermove",Ye),window.addEventListener("pointerup",ke),window.addEventListener("pointercancel",ke),window.addEventListener("blur",ke)},zn=y.default.useMemo(()=>Array.from({length:de},(B,le)=>{let oe=g+le,Be=!b||oe%2===0;return y.default.createElement("div",{key:oe,className:"sc-tp-hcell"},Be?`${String(oe).padStart(2,"0")}${b?"":":00"}`:"")}),[de,g,b]);return y.default.createElement("div",{ref:ae,className:"sc-tp-shell",style:{"--sc-tp-cols":`${Mt}px minmax(0, 1fr)`,"--sc-tp-hrs":String(de)}},y.default.createElement("div",{ref:Oe,className:"sc-tp-scroll",onScroll:()=>{en(v.current,ve),Tt(),ce()}},y.default.createElement("div",{className:"sc-tp-head"},y.default.createElement("div",{className:"sc-tp-th-left"},y.default.createElement("span",{className:"sc-tp-th-label"},Ce("tpHeaderTitle")),Wt.length>0?y.default.createElement("button",{type:"button",className:`sc-tp-batch-btn${Ut?" on":""}`,onClick:B=>{B.stopPropagation(),At({mode:Ut?"collapse-all":"expand-all"}),ze(!Ut,Wt)}},Ce(Ut?"tpCollapseAllMsgs":"tpExpandAllMsgs")):null,y.default.createElement("div",{className:"sc-tp-resize-handle",title:Ce("tpResizeTitle"),onPointerDown:$n,onClick:B=>B.stopPropagation()})),y.default.createElement("div",{className:"sc-tp-th-hours",style:St.headGridStyle},zn,d?y.default.createElement("div",{className:"sc-tp-now-head",style:{left:`${vt}%`}},ue(C)):null)),y.default.createElement("div",{className:`sc-tp-body${Z?` ${Z}`:""}`,onAnimationEnd:B=>{B.target===B.currentTarget&&q()}},o.map(B=>{let le=Ne(B).getDay(),oe=L&&D.has(le)&&$.has(B),Be=r.get(B)||[];return y.default.createElement(ha,{key:B,iso:B,dayBlocks:Be,locale:t,theme:n,wsById:l,wsColorMap:a,todayIso:i,isFocused:B===h,isCollapsed:!!K[B],isTempRevealed:oe,axis:St,showMessageBadge:P,blockLabelMode:W,trimmedQuery:_,selectedBlockId:k,selectedMsgIndex:T,hasOpenOverlay:j,expandedBlocks:J,searchCollapsedBlocks:V,scrubHighlights:G,actionsRef:Ct})}))),y.default.createElement("div",{ref:v,className:"sc-tp-veil-layer","aria-hidden":"true"}))}var E=Kt(_t("react"),1);function is(e){let{rpc:t,locale:n,onSettingsChanged:o}=e,r=os(),l=e.theme||r,a=E.default.useMemo(()=>Ke(n),[n]),[i,h]=E.default.useState(!0),[g,m]=E.default.useState(!1),[b,d]=E.default.useState(!1),[C,L]=E.default.useState(""),[D,$]=E.default.useState(""),[P,W]=E.default.useState(""),[_,k]=E.default.useState(""),[T,j]=E.default.useState({hiddenWorkspaceIds:[],hiddenPathPrefixes:[],hiddenTitleKeywords:[],hideInternalByDefault:!0}),[K,J]=E.default.useState([]),[V,G]=E.default.useState(null),w=E.default.useRef(!0),N=E.default.useRef(!1);E.default.useEffect(()=>(w.current=!0,()=>{w.current=!1}),[]);let z=E.default.useCallback(()=>{h(!0),$(""),t("settingsGet",{}).then(f=>{w.current&&(h(!1),f&&f.ok?(j(f.settings),J(Array.isArray(f.knownWorkspaces)?f.knownWorkspaces:[]),G(f.cacheStats||null)):$(f?.error||"Failed to load settings"))}).catch(f=>{w.current&&(h(!1),$(String(f?.message||f)))})},[t]);E.default.useEffect(()=>{z()},[z]);let re=f=>{N.current||(N.current=!0,m(!0),$(""),L(""),j(f),t("settingsSave",{settings:f}).then(R=>{N.current=!1,w.current&&(m(!1),R&&R.ok?(j(R.settings),J(Array.isArray(R.knownWorkspaces)?R.knownWorkspaces:[]),G(R.cacheStats||null),L(a("settingsSaved")),o&&o()):$(R?.error||"Failed to save settings"))}).catch(R=>{N.current=!1,w.current&&(m(!1),$(String(R?.message||R)))}))},Y=f=>{if(N.current)return;let R=new Set(T.hiddenWorkspaceIds);R.has(f)?R.delete(f):R.add(f),re({...T,hiddenWorkspaceIds:Array.from(R)})},Z=()=>{if(N.current)return;let f=P.trim();f&&(W(""),re({...T,hiddenPathPrefixes:[...T.hiddenPathPrefixes,f]}))},q=f=>{N.current||re({...T,hiddenPathPrefixes:T.hiddenPathPrefixes.filter(R=>R!==f)})},ce=()=>{if(N.current)return;let f=_.trim();f&&(k(""),re({...T,hiddenTitleKeywords:[...T.hiddenTitleKeywords||[],f]}))},Ie=f=>{N.current||re({...T,hiddenTitleKeywords:(T.hiddenTitleKeywords||[]).filter(R=>R!==f)})},H=()=>{d(!0),$(""),L(""),t("cacheReset",{}).then(f=>{w.current&&(d(!1),f&&f.ok?(f.cacheStats&&G(f.cacheStats),L(a("settingsRebuildDone")),o&&o()):$(f?.error||"Cache reset failed"))}).catch(f=>{w.current&&(d(!1),$(String(f?.message||f)))})};return E.default.createElement("div",{className:"sc-settings-root","data-sc-theme":l},E.default.createElement("p",{className:"sc-settings-desc"},a("settingsSubtitle")),D?E.default.createElement("div",{className:"sc-err-bar"},D):null,C?E.default.createElement("div",{className:"sc-settings-status"},C):null,E.default.createElement("div",{className:"sc-settings-section"},E.default.createElement("div",{className:"sc-settings-sec-title"},a("settingsKnownTitle")),i?E.default.createElement("div",{className:"sc-settings-desc"},a("syncBannerLoading")):K.length===0?E.default.createElement("div",{className:"sc-settings-desc"},a("settingsNoKnownWorkspaces")):E.default.createElement("div",{className:"sc-settings-ws-list"},K.map(f=>{let R=T.hiddenWorkspaceIds.includes(f.id);return E.default.createElement("label",{key:f.id,className:"sc-settings-ws-item"},E.default.createElement("input",{type:"checkbox",checked:R,disabled:g,onChange:()=>Y(f.id)}),E.default.createElement("div",{className:"sc-settings-ws-info"},E.default.createElement("div",{className:"sc-settings-ws-name"},E.default.createElement("span",null,f.name),f.isInternal?E.default.createElement("span",{className:"sc-badge"},a("internalBadge")):null,f.hiddenByPrefix?E.default.createElement("span",{className:"sc-badge is-warn"},a("settingsHiddenByPrefixTag")):null),f.path?E.default.createElement("div",{className:"sc-settings-ws-path"},f.path):null))}))),E.default.createElement("div",{className:"sc-settings-section"},E.default.createElement("div",{className:"sc-settings-sec-title"},a("settingsPrefixTitle")),E.default.createElement("div",{className:"sc-settings-desc"},a("settingsPrefixDesc")),E.default.createElement("div",{className:"sc-prefix-form"},E.default.createElement("input",{type:"text",className:"sc-input",placeholder:a("settingsPrefixPlaceholder"),value:P,onChange:f=>W(f.target.value),onKeyDown:f=>{f.key==="Enter"&&(f.preventDefault(),Z())}}),E.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:g||!P.trim(),onClick:Z},te("plus",13),E.default.createElement("span",null,a("settingsAddPrefix")))),T.hiddenPathPrefixes.length===0?E.default.createElement("div",{className:"sc-settings-desc"},a("settingsNoPrefixes")):E.default.createElement("div",{className:"sc-prefix-list"},T.hiddenPathPrefixes.map(f=>E.default.createElement("div",{key:f,className:"sc-prefix-row"},E.default.createElement("span",null,f),E.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:g,onClick:()=>q(f)},te("trash",11),E.default.createElement("span",null,a("settingsRemovePrefix"))))))),E.default.createElement("div",{className:"sc-settings-section"},E.default.createElement("div",{className:"sc-settings-sec-title"},a("settingsKeywordTitle")),E.default.createElement("div",{className:"sc-settings-desc"},a("settingsKeywordDesc")),E.default.createElement("div",{className:"sc-prefix-form"},E.default.createElement("input",{type:"text",className:"sc-input",placeholder:a("settingsKeywordPlaceholder"),value:_,onChange:f=>k(f.target.value),onKeyDown:f=>{f.key==="Enter"&&(f.preventDefault(),ce())}}),E.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",disabled:g||!_.trim(),onClick:ce},te("plus",13),E.default.createElement("span",null,a("settingsAddKeyword")))),(T.hiddenTitleKeywords||[]).length===0?E.default.createElement("div",{className:"sc-settings-desc"},a("settingsNoKeywords")):E.default.createElement("div",{className:"sc-prefix-list"},(T.hiddenTitleKeywords||[]).map(f=>E.default.createElement("div",{key:f,className:"sc-prefix-row"},E.default.createElement("span",null,f),E.default.createElement("button",{type:"button",className:"sc-micro-btn",disabled:g,onClick:()=>Ie(f)},te("trash",11),E.default.createElement("span",null,a("settingsRemovePrefix"))))))),E.default.createElement("div",{className:"sc-settings-section"},E.default.createElement("div",{className:"sc-settings-sec-title"},a("settingsInternalTitle")),E.default.createElement("label",{className:"sc-opts-check"},E.default.createElement("span",null,a("settingsInternalToggle")),E.default.createElement("input",{type:"checkbox",checked:T.hideInternalByDefault,disabled:g,onChange:()=>re({...T,hideInternalByDefault:!T.hideInternalByDefault})}))),E.default.createElement("div",{className:"sc-settings-section"},E.default.createElement("div",{className:"sc-settings-sec-title"},a("settingsCacheTitle")),E.default.createElement("div",{className:"sc-settings-desc"},V?a("settingsCacheMeta",{sessions:V.sessionCount,turns:V.turnCount,size:co(V.dbBytes)}):"\u2014"),V?.dbPath?E.default.createElement("div",{className:"sc-settings-ws-path"},V.dbPath):null,E.default.createElement("div",null,E.default.createElement("button",{type:"button",className:"sc-btn sc-btn-danger",disabled:b,onClick:H},te("refresh",13),E.default.createElement("span",null,a(b?"settingsRebuildingCache":"settingsRebuildCache"))))))}var fa=480,ma=1200,ba=15e3,Vo=150,va=1200,ya=40,xa=500,wa=1500,ka=380,Sa=760;function Ma(){let e=-new Date().getTimezoneOffset(),t=e>=0?"+":"-",n=Math.floor(Math.abs(e)/60);return`GMT${t}${n}`}function Go(e){if(!e||typeof Element>"u"||!(e instanceof Element))return!1;let t=e.tagName?e.tagName.toUpperCase():"";return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable?!0:!!(e.closest&&e.closest('[contenteditable="true"]'))}function Ta(e){if(typeof document>"u")return!1;let t=document.querySelectorAll('[role="dialog"], [aria-modal="true"]');for(let n of t)if(!e||!e.contains(n))return!0;return!1}function Hn(e){let t=/^(\d{4})-(\d{2})-\d{2}$/.exec(String(e||""));if(!t){let n=new Date;return{year:n.getFullYear(),month0:n.getMonth()}}return{year:Number(t[1]),month0:Number(t[2])-1}}function Yo(e){let{ctx:t,rpc:n,locale:o,externalRefreshSeq:r=0,onSettingsChanged:l}=e,a=e.now||Date.now,i=c.default.useMemo(()=>Ke(o),[o]),h=c.default.useRef(null),g=os(h),m=Pn(a()),b=Hn(m),[d,C]=c.default.useState(()=>Oo(typeof window<"u"?window.localStorage:null)),[L,D]=c.default.useState(m),[$,P]=c.default.useState(m),[W,_]=c.default.useState([]),[k,T]=c.default.useState(b.year),[j,K]=c.default.useState(b.month0),[J,V]=c.default.useState(""),[G,w]=c.default.useState(""),[N,z]=c.default.useState(!1),[re,Y]=c.default.useState(!1),[Z,q]=c.default.useState(""),[ce,Ie]=c.default.useState(260),[H,f]=c.default.useState(!1),[R,ne]=c.default.useState({}),[me,be]=c.default.useState({}),[je,ze]=c.default.useState({}),[Fe,De]=c.default.useState({}),xe=c.default.useCallback(()=>De(s=>Object.keys(s).length>0?{}:s),[]),[Te,st]=c.default.useState(null),[Qe,ge]=c.default.useState(""),[tn,Ce]=c.default.useState({}),[ae,Oe]=c.default.useState(null),[v,F]=c.default.useState(0),[ie,ve]=c.default.useState({dir:"",seq:0}),[We,Je]=c.default.useState({dir:"",seq:0}),[ye,we]=c.default.useState(""),[he,de]=c.default.useState(0),[Ue,ot]=c.default.useState(null),[Ze,vt]=c.default.useState(!1),[St,Mt]=c.default.useState({blockId:"",data:null,loading:!1,error:""}),[At,Tt]=c.default.useState(0),[He,vn]=c.default.useState({ok:!0,available:!0,partial:!1,syncedCount:0,totalCandidates:0,revision:0,workspaces:[],blocks:[],monthPips:{}}),[yn,nn]=c.default.useState(!1),[sn,Dt]=c.default.useState(""),Ct=c.default.useRef(null),Wt=c.default.useRef(null),on=c.default.useRef(null),Ut=c.default.useRef(null),$n=c.default.useRef(null),zn=c.default.useRef(null),B=c.default.useRef(null),le=c.default.useRef(null),oe=c.default.useRef(null),Be=c.default.useRef(null),Ee=c.default.useRef(null),$e=c.default.useRef(null),Le=c.default.useRef({left:0,top:0}),yt=c.default.useRef(null),et=c.default.useRef(0),rt=c.default.useRef(null),Ye=c.default.useRef(0),Re=c.default.useRef(!1),ke=c.default.useRef(0),Ht=c.default.useRef(null),Nt=c.default.useRef(!1),Pt=c.default.useRef({id:"",msgIndex:0,ts:0}),rn=c.default.useRef(void 0),an=c.default.useRef(0),Vt=c.default.useRef(0),Se=c.default.useRef({iso:m,subOffset:0,guardMs:240}),Ae=c.default.useRef({iso:m,subOffset:0,monthKey:`${b.year}-${b.month0}`,settleOnNextLayout:!1}),pt=c.default.useRef(""),It=c.default.useRef(0),gt=c.default.useRef(null),Xe=c.default.useRef(null),ee=c.default.useCallback(s=>{C(u=>$o(typeof window<"u"?window.localStorage:null,{...u,...s}))},[]),at=()=>Ct.current&&typeof Ct.current.getBoundingClientRect=="function"?Ct.current.getBoundingClientRect():{left:0,top:0,width:1e3,height:680},it=c.default.useMemo(()=>new Set(d.hiddenWeekdays),[d.hiddenWeekdays]),Ot=c.default.useMemo(()=>new Set(W),[W]),Q=c.default.useMemo(()=>hn(L,d.span,m,{hiddenWeekdays:d.hiddenWeekdays,tempRevealedDates:W}),[L,d.span,m,d.hiddenWeekdays,W]),ln=Q.join(","),ht=c.default.useCallback(s=>{et.current+=1,st({...s,seq:et.current})},[]),lt=c.default.useMemo(()=>ko(Q,k,j),[ln,k,j]),xn=`${lt.rangeStartMs}:${lt.rangeEndMs}:${lt.monthStartMs}:${lt.monthEndMs}:${lt.tzOffsetMin}`,ft=c.default.useRef(lt);ft.current=lt;let ds=c.default.useRef({visibleStartMs:lt.rangeStartMs,visibleEndMs:lt.rangeEndMs});if(Q.length>0){let s=Ne(Q[0]),u=Ne(Q[Q.length-1]);ds.current={visibleStartMs:s.getTime(),visibleEndMs:new Date(u.getFullYear(),u.getMonth(),u.getDate()+1).getTime()-1}}let wn=c.default.useMemo(()=>{let s={};for(let u of d.hiddenWorkspaceIds)u&&(s[u]=!1);return s},[d.hiddenWorkspaceIds]),cn=d.sideCollapsed===null?v>0&&v<Sa:d.sideCollapsed===!0;An(Ut,$n,d.span,o),An(zn,B,d.sideTab,`${cn?"c":"o"}:${o}`),An(le,oe,String(d.gapMinutes),`${N?"open":"closed"}:${o}`),An(Be,Ee,d.blockLabelMode,`${N?"open":"closed"}:${o}`);let $t=s=>{s&&ve(u=>({dir:s,seq:u.seq+1}))},Fn=s=>{s&&Je(u=>({dir:s,seq:u.seq+1}))},qe=c.default.useCallback(()=>{ke.current+=1,we(""),de(0),Ht.current=null,ot(null),vt(!1),Oe(null),Mt({blockId:"",data:null,loading:!1,error:""}),Pt.current={id:"",msgIndex:0,ts:0}},[]);c.default.useEffect(()=>{Ce(s=>Object.keys(s).length>0?{}:s),Oe(null)},[ln,d.span]),c.default.useEffect(()=>{ze(s=>Object.keys(s).length>0?{}:s)},[G]),c.default.useEffect(()=>()=>{gt.current&&gt.current(),Xe.current&&clearTimeout(Xe.current)},[]),c.default.useEffect(()=>{let s=Ct.current;if(!s||typeof window>"u")return;let u=()=>{let p=Math.round(s.clientWidth||0);p>0&&F(x=>x===p?x:p)};if(u(),typeof ResizeObserver=="function"){let p=new ResizeObserver(u);return p.observe(s),()=>p.disconnect()}return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]),c.default.useEffect(()=>{let s=!1,u=0,p=-1,x=ft.current,U=!0,I=()=>{if(s)return;Xe.current&&(clearTimeout(Xe.current),Xe.current=null);let se=Ye.current+1;Ye.current=se,Re.current=!0;let fe=U?xa:wa;U=!1,nn(!0),n("schedule",{rangeStartMs:x.rangeStartMs,rangeEndMs:x.rangeEndMs,monthStartMs:x.monthStartMs,monthEndMs:x.monthEndMs,visibleStartMs:ds.current.visibleStartMs,visibleEndMs:ds.current.visibleEndMs,tzOffsetMin:x.tzOffsetMin,gapMinutes:d.gapMinutes,includeArchived:d.includeArchived,hideShortBlocks:d.hideShortBlocks,includeSidechat:d.includeSidechat,includeSubagent:d.includeSubagent,includeInternal:d.includeInternal,budgetMs:fe}).then(O=>{if(se===Ye.current&&(Re.current=!1),!(s||se!==Ye.current)&&(nn(!1),Dt(""),O&&typeof O=="object")){O.partial!==!0&&Ae.current&&(Ae.current={...Ae.current,settleOnNextLayout:!0}),typeof O.hideInternalByDefault=="boolean"&&rn.current!==void 0&&rn.current!==O.hideInternalByDefault&&ee({includeInternal:null}),typeof O.hideInternalByDefault=="boolean"&&(rn.current=O.hideInternalByDefault),vn(O);let dt=Number(O.syncedCount)||0;if(O.partial===!0&&u<ya){let Me=Vo;dt>p?(p=dt,u=0):(u+=1,Me=Math.min(va,Vo*(u+1))),Xe.current=setTimeout(()=>{Xe.current=null,I()},Me)}}}).catch(O=>{se===Ye.current&&(Re.current=!1),!s&&se===Ye.current&&(nn(!1),Dt(String(O?.message||O||"Load failed").slice(0,160)))})};I();let X=setInterval(()=>{typeof document<"u"&&document.hidden||Re.current||I()},ba);return()=>{s=!0,Re.current=!1,Xe.current&&(clearTimeout(Xe.current),Xe.current=null),clearInterval(X)}},[n,xn,d.gapMinutes,d.includeArchived,d.hideShortBlocks,d.includeSidechat,d.includeSubagent,d.includeInternal,r,At]);let zs=po(t),Fs=c.default.useCallback(()=>{Ms(t)},[t]);c.default.useEffect(()=>{let s=u=>{if(u.key!=="Escape"||u.defaultPrevented||u.isComposing)return;if(H){f(!1);return}if(N||re||Z){z(!1),Y(!1),q("");return}if(ye){qe();return}if(Object.keys(Fe).length>0){De({});return}let p=typeof document<"u"?document.activeElement:null;Go(u.target)||Go(p)||Ta(h.current)||Ms(t)&&u.preventDefault()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[t,H,N,re,Z,ye,Fe,qe]);let _n=(s,u={})=>{let p=on.current;if(!p)return!1;let x=p.querySelector(`[data-sc-date="${s}"]`);return x?(an.current=a()+(u.guardMs??240),p.scrollTop=Math.max(0,x.offsetTop+Math.max(0,Number(u.subOffset)||0)),!0):!1},us=(s,u={})=>{let p=u.subOffset??0,x=u.guardMs??240;if(Se.current={iso:s,subOffset:p,guardMs:x},u.willChangeMonth){let U=Hn(s);Ae.current={iso:s,subOffset:p,monthKey:`${U.year}-${U.month0}`,settleOnNextLayout:!1}}else Ae.current=null;!u.willChangeMonth&&_n(s,{subOffset:p,guardMs:x})&&(Se.current=null)},_s=s=>{let u=k*12+j+s,p=Math.floor(u/12),x=(u%12+12)%12,U=b.year===p&&b.month0===x?m:`${p}-${String(x+1).padStart(2,"0")}-01`;Se.current={iso:U,subOffset:0,guardMs:250},Ae.current={iso:U,subOffset:0,monthKey:`${p}-${x}`,settleOnNextLayout:!1},Fn(s>0?"next":"prev"),T(p),K(x)},Ks=(s,u={})=>{if(qe(),De({}),_(ts({current:W,anchorDate:L,targetIso:s,span:d.span,hiddenWeekdays:it,allowReveal:u.allowTempReveal!==!1})),Q.includes(s))u.fadeIfSameWindow&&$t("fade");else{let X=Q[Q.length-1]||"";$t(s>X?"next":"prev")}P(s),D(d.span==="3day"?Jt(s,m):s);let p=Hn(s),x=k*12+j,U=p.year*12+p.month0,I=U!==x;I&&Fn(U>x?"next":"prev"),T(p.year),K(p.month0),u.syncAgenda!==!1&&us(s,{willChangeMonth:I}),d.layoutMode==="transposed"&&ht({dayIso:s})},Rs=s=>{let u=d.span==="day"?s:d.span==="week"?s*7:s*3,p=Qt(L,u),x=d.span==="3day"?Jt(p,m):p,U=hn(x,d.span,m,{hiddenWeekdays:d.hiddenWeekdays}),I=s>0?U[0]:U[U.length-1];qe(),De({}),_([]),$t(s>0?"next":"prev"),D(x),P(I);let X=Hn(I),se=k*12+j,fe=X.year*12+X.month0,O=fe!==se;O&&Fn(fe>se?"next":"prev"),T(X.year),K(X.month0),us(I,{willChangeMonth:O})},tt=Array.isArray(He.blocks)?He.blocks:[],Kn=Array.isArray(He.workspaces)?He.workspaces:[],dn=c.default.useMemo(()=>new Map(Kn.map(s=>[s.id,s])),[Kn]),zt=c.default.useMemo(()=>({visibleDates:Q,visibleWorkspaces:wn,includeArchived:d.includeArchived,hideShortBlocks:d.hideShortBlocks,query:G}),[Q,wn,d.includeArchived,d.hideShortBlocks,G]),Jo=c.default.useMemo(()=>So(tt,zt),[tt,zt]),kn=c.default.useMemo(()=>fn(tt,zt),[tt,zt]),ps=c.default.useMemo(()=>{let s=new Map;for(let u of Q)s.set(u,[]);for(let u of kn){let p=s.get(u.date);p&&p.push(u)}for(let u of s.values())u.sort((p,x)=>p.startMin-x.startMin||p.endMin-x.endMin);return s},[Q,kn]),Rn=c.default.useMemo(()=>Et(kn),[kn]),Zo=c.default.useMemo(()=>{let s=new Map;for(let p of fn(tt,{...zt,ignoreWorkspaceVisibility:!0})){let x=s.get(p.workspaceId)||[];x.push(p),s.set(p.workspaceId,x)}let u=new Map;for(let[p,x]of s.entries())u.set(p,Et(x).netMinutes);return u},[tt,zt]),er=c.default.useMemo(()=>Mo(tt,{visibleWorkspaces:wn,includeArchived:d.includeArchived,hideShortBlocks:d.hideShortBlocks,query:G},dn),[tt,wn,d.includeArchived,d.hideShortBlocks,G,dn]),un=c.default.useMemo(()=>Ls(k,j,Q),[k,j,Q]),tr=`${un[0]||""}:${un[un.length-1]||""}`,Gt=c.default.useMemo(()=>fn(tt,{...zt,visibleDates:un}),[tt,zt,un]),qs=c.default.useMemo(()=>{let s=new Map;for(let u of Gt){let p=s.get(u.date)||[];p.push(u),s.set(u.date,p)}for(let u of s.values())u.sort((p,x)=>p.startMin-x.startMin||p.endMin-x.endMin);return s},[Gt]),gs=`${tr}|${He.revision}|${Gt.length}|${d.agendaGranularity}`;(typeof window<"u"?c.default.useLayoutEffect:c.default.useEffect)(()=>{if(d.sideTab!=="agenda")return;let s=pt.current;pt.current=gs;let u=Se.current;if(u&&u.iso&&_n(u.iso,u)){Se.current=null;return}let p=Ae.current;p&&p.iso&&p.monthKey===`${k}-${j}`&&s!==gs&&_n(p.iso,{subOffset:p.subOffset,guardMs:120})&&p.settleOnNextLayout&&(Ae.current=null)},[gs,d.sideTab,k,j]);let js=c.default.useRef("");c.default.useEffect(()=>{let s=G.trim();if(s&&s!==js.current&&Gt.length>0){let u=Gt[Gt.length-1];u?.date&&us(u.date,{willChangeMonth:!1})}js.current=s},[G,Gt]);let qn=Ht.current,nt=ye&&(tt.find(s=>s.id===ye)||qn&&tt.find(s=>s.sessionId===qn.sessionId&&s.endSeq>=qn.startSeq&&s.startSeq<=qn.endSeq))||null,ct=nt?nt.id:"",hs=(s,u,p=null,x=0)=>{if(!s)return;q(""),Y(!1);let U=a();if(Pt.current.id===s.id&&Pt.current.msgIndex===x&&U-Pt.current.ts<ka){Pt.current={id:"",msgIndex:0,ts:0},Cn(t,s.sessionId);return}Pt.current={id:s.id,msgIndex:x,ts:U};let I=at(),X=p||(u&&u.currentTarget&&typeof u.currentTarget.getBoundingClientRect=="function"?u.currentTarget.getBoundingClientRect():{left:I.left+120,right:I.left+320,top:I.top+120,bottom:I.top+180}),se=Co(X,I,p?null:u&&typeof u.clientX=="number"?u.clientX:null);Ht.current={sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq},we(s.id),de(x),De({}),ot(se),vt(!1),Oe(null);let fe=ke.current+1;ke.current=fe,Mt({blockId:s.id,data:null,loading:!0,error:""}),n("scheduleDetail",{sessionId:s.sessionId,startSeq:s.startSeq,endSeq:s.endSeq}).then(O=>{fe===ke.current&&(O&&O.ok?Mt({blockId:s.id,data:O,loading:!1,error:""}):Mt({blockId:s.id,data:null,loading:!1,error:O?.error||i("popoverLoadError")}))}).catch(O=>{fe===ke.current&&Mt({blockId:s.id,data:null,loading:!1,error:String(O?.message||O)})})},nr=s=>{if(s.button!==0||!Ue)return;let u=s.target;if(u&&u.closest("button, input, a"))return;gt.current&&gt.current();let p=s.clientX,x=s.clientY,U=Ue.left,I=Ue.top,X=U,se=I,fe=!1,O=at(),dt=Number(O.width)||1e3,Me=Number(O.height)||680,_e=Ft=>{let Vn=Ft.clientX-p,Gn=Ft.clientY-x;!fe&&(Math.abs(Vn)>3||Math.abs(Gn)>3)&&(fe=!0,vt(!0)),X=Math.round(Math.max(8,Math.min(dt-120,U+Vn))),se=Math.round(Math.max(8,Math.min(Me-80,I+Gn)));let Mn=rt.current;Mn&&(Mn.style.left=`${X}px`,Mn.style.top=`${se}px`)},Bt=()=>{window.removeEventListener("pointermove",_e),window.removeEventListener("pointerup",xt),window.removeEventListener("pointercancel",xt),window.removeEventListener("blur",xt),gt.current===Bt&&(gt.current=null)},xt=()=>{fe&&(It.current=a()+260,ot(Ft=>Ft&&{...Ft,left:X,top:se})),Bt()};gt.current=Bt,window.addEventListener("pointermove",_e),window.addEventListener("pointerup",xt),window.addEventListener("pointercancel",xt),window.addEventListener("blur",xt)},sr=s=>{if(a()<an.current)return;Ae.current=null;let u=s.currentTarget||on.current;if(!u)return;let p=u.querySelectorAll("[data-sc-date]"),x=u.scrollTop,U=x+4,I="",X=null;for(let Me=0;Me<p.length;Me+=1){let _e=p[Me];if(_e.offsetTop<=U)I=_e.getAttribute("data-sc-date")||"",X=_e;else break}if(!I)return;let se=Hn(I),fe=se.year!==k||se.month0!==j;if(I===$&&!fe)return;ct&&qe(),I!==$&&P(I);let O=Ne(I).getDay(),dt=(qs.get(I)||[]).length>0;if(d.span==="week"){let Me=pn(L)===pn(I),_e=it.has(O),Bt=ts({current:W,anchorDate:L,targetIso:I,span:"week",hiddenWeekdays:it,allowReveal:dt});if(Me)Bt.length!==W.length&&_(Bt);else{let xt=Q[Q.length-1]||"";$t(I>xt?"next":"prev"),D(I),_(Bt)}d.layoutMode==="transposed"&&(!_e||dt||Ot.has(I))&&ht({dayIso:I})}else{if(!Q.includes(I)){let Me=Q[Q.length-1]||"";$t(I>Me?"next":"prev"),D(d.span==="3day"?Jt(I,m):I)}d.layoutMode==="transposed"&&ht({dayIso:I})}if(fe){let Me=X?Math.max(0,x-X.offsetTop):0;Se.current={iso:I,subOffset:Me,guardMs:140},Ae.current={iso:I,subOffset:Me,monthKey:`${se.year}-${se.month0}`,settleOnNextLayout:!1},Fn(se.year*12+se.month0>k*12+j?"next":"prev"),T(se.year),K(se.month0)}},Us=()=>{ae&&Oe(null),!(a()<Vt.current)&&ct&&qe()},fs=s=>{if(_([]),De({}),ee({hiddenWeekdays:s}),d.span==="week"){let u=hn(L,"week",m,{hiddenWeekdays:s});u.includes($)||P(es($,u)),nt&&!u.includes(nt.date)&&qe()}},Vs=s=>{let u=W.filter(x=>x!==s);_(u);let p=hn(L,d.span,m,{hiddenWeekdays:d.hiddenWeekdays,tempRevealedDates:u});$===s&&!p.includes(s)&&P(es(s,p)),nt&&nt.date===s&&qe()},or=c.default.useCallback((s=450)=>{Vt.current=a()+s},[a]),rr=c.default.useCallback((s=220)=>{It.current=a()+s},[a]),ar=()=>{N&&z(!1),re&&Y(!1),Z&&q(""),ct&&qe()},ir=s=>{P(s),!R[s]&&nt&&nt.date===s&&qe(),ne(p=>{let x={...p};return x[s]?delete x[s]:x[s]=!0,x})},lr=s=>{P(s),xe(),ne(u=>u[s]?u:{...u,[s]:!0})},Gs=(s,u)=>{P(s.date),xe(),be(p=>{if(!p[s.id])return p;let x={...p};return delete x[s.id],x}),G.trim()&&ze(p=>p[s.id]?p:{...p,[s.id]:!0}),u&&ct===s.id&&he>0&&qe()},cr=(s,u)=>{if(u){Gs(s,!0);return}P(s.date),xe(),be(p=>p[s.id]?p:{...p,[s.id]:!0}),ze(p=>{if(!p[s.id])return p;let x={...p};return delete x[s.id],x})},dr=s=>{Gs(s,!1)},ur=(s,u)=>{if(xe(),s)ze(p=>Object.keys(p).length>0?{}:p),be(p=>{let x={...p};for(let U of u)x[U]=!0;return x});else{if(be(p=>Object.keys(p).length>0?{}:p),G.trim()){let p={};for(let x of u)p[x]=!0;ze(p)}ct&&he>0&&u.includes(ct)&&qe()}},pr=(s,u)=>{if(u.length===0)return;P(s),qe(),ne(I=>{if(!I[s])return I;let X={...I};return delete X[s],X});let p={},x=[],U=null;for(let I of u)(I.block.messages||[]).length>=2?(x.push(I.block.id),p[qt(I.block.id,I.msgIdx)]=!0,U||(U={dayIso:s,blockId:I.block.id,msgIdx:I.msgIdx})):(p[qt(I.block.id,0)]=!0,U||(U={dayIso:s,blockId:I.block.id}));x.length>0&&(be(I=>{let X={...I};for(let se of x)X[se]=!0;return X}),ze(I=>{let X=!1,se={...I};for(let fe of x)se[fe]&&(delete se[fe],X=!0);return X?se:I})),De(p),U&&ht(U)},Ys=(s,u,p)=>{let x=As(p.clientX,p.clientY,at());Le.current=x,Oe({block:s,msg:u,left:x.left,top:x.top})},Xs=s=>{let u=As(s.clientX,s.clientY,at());Le.current=u;let p=$e.current;p&&(p.style.left=`${u.left}px`,p.style.top=`${u.top}px`)},gr=s=>{Oe(null),Ce(u=>{let p={...u};return p[s]?delete p[s]:p[s]=!0,p})},hr=s=>{Oe(null),Ce(u=>u[s]?u:{...u,[s]:!0})},ms=(s,u)=>{Mt(p=>p.data&&p.data.session&&p.data.session.id===s?{...p,data:{...p.data,session:{...p.data.session,archived:u}}}:p),vn(p=>({...p,blocks:p.blocks.map(x=>x.sessionId===s?{...x,archived:u}:x)}))},Qs=(s,u)=>{ms(s,u),n(u?"sessionArchive":"sessionUnarchive",{sessionId:s}).then(p=>{p&&p.ok===!1&&(ms(s,!u),Dt(String(p.error||"Archive action failed").slice(0,160)))}).catch(p=>{ms(s,!u),Dt(String(p?.message||p||"Archive action failed").slice(0,160))}).finally(()=>Tt(p=>p+1))},fr=s=>Qs(s,!0),mr=s=>Qs(s,!1),br=(s,u)=>{let p=Tn(u,s.workspacePath);n("openPath",{path:p,sessionId:s.sessionId}).catch(()=>{})},vr=(s,u)=>{go(t,{sessionId:s.sessionId,filePath:u,workspacePath:s.workspacePath,fallbackOpenPath:p=>n("openPath",{path:p,sessionId:s.sessionId})}).catch(()=>{})};if(He.available===!1)return c.default.createElement("div",{ref:h,className:"sc-root","data-sc-theme":g},c.default.createElement("div",{className:"sc-unavailable"},c.default.createElement("div",{className:"sc-unavailable-card"},c.default.createElement("div",{className:"sc-unavailable-title"},i("unavailableTitle")),c.default.createElement("div",{className:"sc-unavailable-desc"},i("unavailableDesc")),zs?c.default.createElement("div",{className:"sc-unavailable-actions"},c.default.createElement("button",{type:"button",className:"sc-btn sc-btn-primary",onClick:Fs},i("closePanelAction"))):null)));let Js=kn.filter(s=>s.startMin<fa||s.endMin>ma),yr=!d.showNight&&Js.length>0,mt=d.showNight?0:8,Yt=d.showNight?24:20,Zs=(Yt-mt)*bt,bs=Ge(Rn.netMinutes,o),xr=Rn.overlapMinutes>0?i("netTooltipParallel",{net:bs,raw:Ge(Rn.rawMinutes,o),overlap:Ge(Rn.overlapMinutes,o)}):i("netTooltipSimple",{net:bs}),eo=new Date(a()),Sn=eo.getHours()*60+eo.getMinutes(),jn=Q.includes(m)&&Sn>=mt*60&&Sn<=Yt*60,vs=(Sn-mt*60)/60*bt,to=`54px repeat(${Q.length}, minmax(0, 1fr))`,Un=d.span==="week",ys=Un&&d.hiddenWeekdays.length>0,wr=ys?Q.filter(s=>it.has(Ne(s).getDay())&&Ot.has(s)).length:0,kr=N||re||!!Z||!!ct,Sr=(ut[o]||ut.zh).weekdayShort,Mr=[1,2,3,4,5,6,0],no=7-d.hiddenWeekdays.length,Tr=d.hiddenWeekdays.length===2&&it.has(6)&&it.has(0),Cr=d.hiddenWeekdays.length===0,so=[],oo=[];for(let s=mt;s<=Yt;s+=1){let u=(s-mt)*bt,p=jn&&Math.abs(u-vs)<13;so.push(c.default.createElement("div",{key:`h-${s}`,className:"sc-hour-lbl",style:p?{top:`${u}px`,opacity:.16}:{top:`${u}px`}},String(s).padStart(2,"0"),":00")),s<Yt&&oo.push(c.default.createElement("div",{key:`half-${s}`,className:"sc-half-line",style:{top:`${10+u+bt/2}px`}}))}let ro=G.trim(),xs=ss("sc-slide",ie),ao=d.includeInternal!==null?d.includeInternal:He.hideInternalByDefault===!1,ws=St.blockId!==""&&(St.blockId===ct||!!(nt&&St.data?.session?.id===nt.sessionId));return c.default.createElement("div",{ref:h,className:"sc-root","data-sc-theme":g},c.default.createElement("div",{ref:Ct,className:"sc-stage",onClick:()=>{a()<It.current||(N&&z(!1),re&&Y(!1),Z&&q(""),ct?qe():Object.keys(Fe).length>0&&De({}))}},c.default.createElement(Do,{locale:o,theme:g,collapsed:cn,miniYear:k,miniMonth:j,miniAnim:We,onMiniAnimEnd:()=>Je({dir:"",seq:0}),todayIso:m,focusedDate:$,visibleDates:Q,monthPips:er,agendaDates:un,agendaBlocksByDate:qs,selectedBlockId:ct,selectedMsgIndex:he,query:G,workspaces:Kn,activeWorkspaceIds:Jo,wsDurationById:Zo,visibleWorkspaces:wn,scheduleUi:d,sortOpen:re,swatchOpenFor:Z,swatchAnchorTop:ce,agendaScrollRef:on,dockSegRef:zn,dockThumbRef:B,onMiniPrev:()=>_s(-1),onMiniNext:()=>_s(1),onSelectMiniDate:s=>Ks(s,{syncAgenda:!0,allowTempReveal:!0}),onAgendaScroll:sr,onSelectAgendaBlock:(s,u,p=0)=>{if(Ae.current=null,P(s.date),_(ts({current:W,anchorDate:L,targetIso:s.date,span:d.span,hiddenWeekdays:it,allowReveal:!0})),!Q.includes(s.date)){let U=Q[Q.length-1]||"";$t(s.date>U?"next":"prev"),D(d.span==="3day"?Jt(s.date,m):s.date)}if(d.layoutMode==="transposed"){ne(I=>{if(!I[s.date])return I;let X={...I};return delete X[s.date],X});let U=(s.messages||[]).length>=2;U&&(be(I=>I[s.id]?I:{...I,[s.id]:!0}),ze(I=>{if(!I[s.id])return I;let X={...I};return delete X[s.id],X})),ht(p>0&&U?{dayIso:s.date,blockId:s.id,msgIdx:p}:{dayIso:s.date,blockId:s.id})}else{let U=Wt.current;if(U){let I=(Math.max(mt*60,s.startMin)-mt*60)/60*bt;Vt.current=a()+450,U.scrollTop=Math.max(0,I-80)}}let x=u.currentTarget.getBoundingClientRect();hs(s,u,x,p)},onSetSideTab:s=>{q(""),Y(!1),s==="agenda"&&(Se.current={iso:$,subOffset:0,guardMs:240}),ee({sideTab:s})},onToggleAgendaGranularity:()=>ee({agendaGranularity:d.agendaGranularity==="message"?"block":"message"}),onToggleWsSection:()=>{q(""),Y(!1),ee({wsSectionCollapsed:!d.wsSectionCollapsed})},onToggleSortOpen:()=>{q(""),z(!1),Y(s=>!s)},onSelectSort:s=>{d.wsSortKey===s?ee({wsSortDir:d.wsSortDir==="asc"?"desc":"asc"}):ee({wsSortKey:s,wsSortDir:s==="name"?"asc":"desc"}),Y(!1)},onToggleWsShowAll:()=>{q(""),Y(!1),ee({wsShowAll:!d.wsShowAll})},onToggleAllWorkspaces:(s,u)=>{let p=new Set(d.hiddenWorkspaceIds);for(let x of u)s?p.delete(x.id):p.add(x.id);ee({hiddenWorkspaceIds:Array.from(p)})},onToggleWorkspace:s=>{let u=new Set(d.hiddenWorkspaceIds);u.has(s)?u.delete(s):u.add(s),ee({hiddenWorkspaceIds:Array.from(u)})},onSoloWorkspace:s=>{let u=new Set(d.hiddenWorkspaceIds);for(let p of Kn)p.id===s.id?u.delete(p.id):u.add(p.id);ee({hiddenWorkspaceIds:Array.from(u)})},onToggleSwatchFor:(s,u)=>{if(Y(!1),z(!1),Z===s){q("");return}let p=u.currentTarget.getBoundingClientRect(),x=at(),U=p.bottom-x.top+4;Ie(Math.max(12,Math.min(Math.max(24,(Number(x.height)||680)-236),U))),q(s)},onPickWorkspaceSwatch:(s,u,p)=>{d.wsColorMap[s]!==u&&ee({wsColorMap:{...d.wsColorMap,[s]:u}}),p?.keepOpen||q("")},onResetWorkspaceSwatch:s=>{if(Object.prototype.hasOwnProperty.call(d.wsColorMap,s)){let u={...d.wsColorMap};delete u[s],ee({wsColorMap:u})}q("")},onCloseSwatch:()=>q("")}),c.default.createElement("div",{className:"sc-main"},c.default.createElement("div",{className:"sc-bar"},c.default.createElement("div",{className:"sc-bar-left"},c.default.createElement("button",{type:"button",className:`sc-icon-btn${cn?"":" on"}`,title:i(cn?"expandSidebar":"collapseSidebar"),"aria-label":i(cn?"expandSidebar":"collapseSidebar"),onClick:s=>{s.stopPropagation(),q(""),Y(!1),ee({sideCollapsed:!cn})}},te("sidebar",14)),c.default.createElement("div",{className:"sc-nav-capsule"},c.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:i("prevPeriod"),"aria-label":i("prevPeriod"),onClick:s=>{s.stopPropagation(),Rs(-1)}},te("prev",13)),c.default.createElement("button",{type:"button",onClick:s=>{s.stopPropagation(),Ks(m,{syncAgenda:!0,fadeIfSameWindow:!0,allowTempReveal:!0})}},i("today")),c.default.createElement("button",{type:"button",className:"sc-nav-arrow",title:i("nextPeriod"),"aria-label":i("nextPeriod"),onClick:s=>{s.stopPropagation(),Rs(1)}},te("next",13))),c.default.createElement("div",{className:"sc-range-title"},No(Q,o)),ys?c.default.createElement("button",{type:"button",className:"sc-days-pill",title:i("weekDaysPillTitle"),onClick:s=>{s.stopPropagation(),Y(!1),q(""),z(!0)}},wr>0?i("weekDaysPillWithTemp",{count:Q.length}):i("weekDaysPill",{count:Q.length})):null,c.default.createElement("div",{className:"sc-net-stat",title:xr},c.default.createElement("span",{className:"sc-net-lbl"},i("netLabel")),c.default.createElement("strong",null,bs)),He.partial||yn?c.default.createElement("span",{className:"sc-sync-pill"},He.partial?i("syncingProgress",{synced:He.syncedCount,total:He.totalCandidates}):i("syncingShort")):null),c.default.createElement("div",{className:"sc-bar-center"},c.default.createElement("div",{ref:Ut,className:"sc-seg",onClick:s=>s.stopPropagation()},c.default.createElement("span",{ref:$n,className:"sc-seg-thumb","aria-hidden":"true"}),[{key:"day",label:i("spanDay")},{key:"3day",label:i("span3Day")},{key:"week",label:i("spanWeek")}].map(s=>c.default.createElement("button",{key:s.key,type:"button",className:d.span===s.key?"on":"",onClick:()=>{qe(),De({}),_([]),s.key!==d.span&&$t("fade");let u=s.key==="3day"?Jt($,m):$;if(D(u),s.key==="week"&&d.hiddenWeekdays.length>0){let p=hn(u,"week",m,{hiddenWeekdays:d.hiddenWeekdays});p.includes($)||P(es($,p))}ee({span:s.key})}},s.label)))),c.default.createElement("div",{className:"sc-bar-right"},c.default.createElement("div",{className:"sc-search-wrap",onClick:s=>s.stopPropagation()},te("search",12),c.default.createElement("input",{type:"search",className:"sc-search",placeholder:i("searchPlaceholder"),value:J,onCompositionStart:()=>{Nt.current=!0},onCompositionEnd:s=>{Nt.current=!1;let u=s.currentTarget.value;V(u),w(u)},onChange:s=>{let u=s.currentTarget.value;V(u),Nt.current||w(u)}})),c.default.createElement("div",{className:"sc-bar-actions"},c.default.createElement("button",{type:"button",className:`sc-icon-btn${d.layoutMode==="transposed"?" on":""}`,title:d.layoutMode==="transposed"?i("layoutToVertical"):i("layoutToTransposed"),"aria-label":d.layoutMode==="transposed"?i("layoutToVertical"):i("layoutToTransposed"),"aria-pressed":d.layoutMode==="transposed",onClick:s=>{s.stopPropagation(),qe(),xe(),st(null),$t("fade"),ee({layoutMode:d.layoutMode==="transposed"?"vertical":"transposed"})}},te("transpose",14)),c.default.createElement("div",{className:"sc-pop-anchor"},c.default.createElement("button",{type:"button",className:`sc-icon-btn${N?" on":""}`,title:i("options"),"aria-label":i("options"),onClick:s=>{s.stopPropagation(),Y(!1),q(""),z(u=>!u)}},te("sliders",13),ys?c.default.createElement("span",{className:"sc-opts-dot","aria-hidden":"true"}):null),N?c.default.createElement("div",{className:"sc-opts-pop",onClick:s=>s.stopPropagation()},c.default.createElement("div",null,c.default.createElement("div",{className:"sc-opts-title"},c.default.createElement("span",null,i("optionsWeekdaysTitle")),c.default.createElement("span",{className:"sc-opts-title-sub"},Un?i("optionsWeekdaysCount",{count:no}):i("optionsWeekdaysOnlyWeek"))),c.default.createElement("div",{className:"sc-dow-grid"},Mr.map(s=>{let u=!it.has(s),p=u&&no<=1;return c.default.createElement("button",{key:s,type:"button",className:`sc-dow-btn${u?" on":""}`,disabled:p,title:p?i("keepAtLeastOneWeekday"):void 0,onClick:()=>{let x=new Set(d.hiddenWeekdays);x.has(s)?x.delete(s):7-x.size>1&&x.add(s),fs(Array.from(x).sort((U,I)=>U-I))}},Sr[s])})),c.default.createElement("div",{className:"sc-dow-presets"},c.default.createElement("button",{type:"button",className:`sc-dow-preset${Tr?" on":""}`,onClick:()=>fs([0,6])},i("presetWorkweek")),c.default.createElement("button",{type:"button",className:`sc-dow-preset${Cr?" on":""}`,onClick:()=>fs([])},i("presetFullWeek")))),c.default.createElement("div",{className:"sc-opts-divider"}),c.default.createElement("div",null,c.default.createElement("div",{className:"sc-opts-title"},i("optionsGapTitle")),c.default.createElement("div",{ref:le,className:"sc-seg compact"},c.default.createElement("span",{ref:oe,className:"sc-seg-thumb","aria-hidden":"true"}),[15,30,60].map(s=>c.default.createElement("button",{key:s,type:"button",className:d.gapMinutes===s?"on":"",onClick:()=>ee({gapMinutes:s})},s,"m")))),c.default.createElement("div",null,c.default.createElement("div",{className:"sc-opts-title"},i("optionsBlockLabelTitle")),c.default.createElement("div",{ref:Be,className:"sc-seg compact"},c.default.createElement("span",{ref:Ee,className:"sc-seg-thumb","aria-hidden":"true"}),["session","workspace"].map(s=>c.default.createElement("button",{key:s,type:"button",className:d.blockLabelMode===s?"on":"",onClick:()=>ee({blockLabelMode:s})},i(s==="session"?"blockLabelSession":"blockLabelWorkspace"))))),c.default.createElement("div",null,c.default.createElement("div",{className:"sc-opts-title"},i("optionsDisplayTitle")),[{key:"includeArchived",label:i("optIncludeArchived")},{key:"hideShortBlocks",label:i("optHideShortBlocks")},{key:"showMessageBadge",label:i("optShowMessageBadge")},{key:"hideWeekMsgTime",label:i("optHideWeekMsgTime")},{key:"includeSidechat",label:i("optIncludeSidechat")},{key:"includeSubagent",label:i("optIncludeSubagent")},{key:"includeInternal",label:i("optIncludeInternal")},{key:"showNight",label:i("optShowNight")}].map(s=>{let u=s.key==="includeInternal"?ao:!!d[s.key];return c.default.createElement("label",{key:s.key,className:"sc-opts-check"},c.default.createElement("span",null,s.label),c.default.createElement("input",{type:"checkbox",checked:u,onChange:()=>ee(s.key==="includeInternal"?{includeInternal:!ao}:{[s.key]:!d[s.key]})}))})),c.default.createElement("div",{className:"sc-opts-divider"}),c.default.createElement("button",{type:"button",className:"sc-opts-settings-btn",onClick:()=>{z(!1),f(!0)}},te("settings",13),c.default.createElement("span",null,i("manageHiddenWorkspaces")))):null),zs?c.default.createElement(c.default.Fragment,null,c.default.createElement("span",{className:"sc-bar-sep","aria-hidden":"true"}),c.default.createElement("button",{type:"button",className:"sc-icon-btn sc-close-btn",title:i("closePanelTitle"),"aria-label":i("closePanelTitle"),onClick:s=>{s.stopPropagation(),Fs()}},te("close",13))):null))),sn?c.default.createElement("div",{className:"sc-err-bar",role:"alert"},c.default.createElement("span",null,i("loadErrorPrefix"),sn),c.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:()=>{Dt(""),Tt(s=>s+1)}},i("retry"))):null,!sn&&tt.length===0&&(yn||He.partial)?c.default.createElement("div",{className:"sc-banner"},c.default.createElement("span",null,He.partial&&He.totalCandidates>0?i("syncBannerFull",{synced:He.syncedCount,total:He.totalCandidates}):i("syncBannerLoading"))):null,yr?c.default.createElement("div",{className:"sc-banner"},c.default.createElement("span",null,i("nightBanner",{count:Js.length})),c.default.createElement("button",{type:"button",className:"sc-micro-btn",onClick:s=>{s.stopPropagation(),ee({showNight:!0})}},i("expand24h"))):null,d.layoutMode==="transposed"?c.default.createElement(Uo,{locale:o,theme:g,visibleDates:Q,blocksByDay:ps,wsById:dn,wsColorMap:d.wsColorMap,todayIso:m,focusedDate:$,startHour:mt,endHour:Yt,showNight:d.showNight,showNowLine:jn,nowMinutes:Sn,isWeekSpan:Un,hiddenWeekdaySet:it,tempRevealedSet:Ot,showMessageBadge:d.showMessageBadge,blockLabelMode:d.blockLabelMode,trimmedQuery:ro,selectedBlockId:ct,selectedMsgIndex:he,hasOpenOverlay:kr,collapsedDays:R,expandedBlocks:me,searchCollapsedBlocks:je,scrubHighlights:Fe,tableWidth:d.transposedTableWidth,stageWidth:v,scrollTarget:Te,stageRef:Ct,scrubTipRef:yt,gridAnimCls:xs,onGridAnimEnd:()=>ve({dir:"",seq:0}),onScrollCanvas:Us,onProgrammaticScroll:or,onSuppressStageClick:rr,onDismissOverlays:ar,onCommitTableWidth:s=>ee({transposedTableWidth:s}),onToggleDayCollapse:ir,onCollapseDayFromEmptyTrack:lr,onToggleBlockExpand:cr,onCollapseBlockFromEmptyTrack:dr,onBatchToggleBlocks:ur,onScrubClickHits:pr,onRehideTempDate:Vs,onOpenBlockDetail:hs,onOpenSessionChat:s=>Cn(t,s.sessionId),onEnterMsgTooltip:Ys,onMoveMsgTooltip:Xs,onClearMsgTooltip:()=>Oe(null),now:a}):c.default.createElement("div",{ref:Wt,className:"sc-cal-scroll",onScroll:Us},c.default.createElement("div",{className:"sc-col-headers",style:{gridTemplateColumns:to}},c.default.createElement("div",{className:"sc-gutter-head"},Ma()),Q.map(s=>{let u=ps.get(s)||[],p=Et(u),x=Number(s.slice(8,10)),U=Lt(s,o),I=Ne(s).getDay(),X=I===0||I===6,se=s===m,fe=s===$,O=Un&&it.has(I)&&Ot.has(s),dt=Math.min(100,Math.round(p.netMinutes/480*100)),Me=["sc-day-head"];return X&&Me.push("is-weekend"),se&&Me.push("is-today"),fe&&Me.push("is-focused"),c.default.createElement("div",{key:s,className:Me.join(" "),onClick:_e=>{_e.stopPropagation(),P(s),_n(s)}},c.default.createElement("div",{className:"sc-day-head-inner"},c.default.createElement("div",{className:"sc-day-left"},c.default.createElement("span",{className:"sc-day-wd"},U),c.default.createElement("span",{className:"sc-day-num"},x)),c.default.createElement("div",{className:"sc-day-right"},c.default.createElement("span",{className:"sc-day-dur"},p.netMinutes>0?Ge(p.netMinutes,o):"\u2014"),c.default.createElement("div",{className:"sc-day-bar-track"},c.default.createElement("div",{className:"sc-day-bar-fill",style:{width:`${dt}%`}})))),O?c.default.createElement("div",{className:"sc-day-temp-row"},c.default.createElement("span",{className:"sc-temp-tag"},c.default.createElement("span",null,i("tempRevealedTag")),c.default.createElement("button",{type:"button",className:"sc-temp-x",title:i("tempRehideTitle"),"aria-label":i("tempRehideTitle"),onClick:_e=>{_e.stopPropagation(),Vs(s)}},"\xD7"))):null)})),c.default.createElement("div",{className:`sc-grid-body${xs?` ${xs}`:""}`,style:{gridTemplateColumns:to},onAnimationEnd:s=>{s.target===s.currentTarget&&ve({dir:"",seq:0})}},oo,c.default.createElement("div",{className:"sc-gutter",style:{height:`${Zs}px`}},so,jn?c.default.createElement("div",{className:"sc-now-lbl",style:{top:`${vs}px`}},ue(Sn)):null),Q.map(s=>{let u=new Map,p=(ps.get(s)||[]).filter(O=>O.endMin>mt*60&&O.startMin<Yt*60).map(O=>(u.set(O.id,{startMin:O.startMin,endMin:O.endMin}),{...O,startMin:Math.max(mt*60,O.startMin),endMin:Math.min(Yt*60,O.endMin)})),x=Cs(p),U=Ne(s).getDay(),I=U===0||U===6,X=s===m,se=s===$,fe=["sc-day-col"];return I&&fe.push("is-weekend"),X&&fe.push("is-today"),se&&fe.push("is-focused"),c.default.createElement("div",{key:s,className:fe.join(" "),style:{height:`${Zs}px`,backgroundSize:`100% ${bt}px`}},X&&jn?c.default.createElement("div",{className:"sc-now-line",style:{top:`${vs}px`}}):null,x.map(O=>{let dt=100/Math.max(1,O.totalCols),Me=O.col*dt,_e=u.get(O.id),Bt=_e?_e.startMin:O.startMin,xt=_e?_e.endMin:O.endMin,Ft=(O.startMin-mt*60)/60*bt,Vn=(O.endMin-O.startMin)/60*bt,Gn=Math.max(Jn,Math.round(Vn-2)),Mn=dn.get(O.workspaceId)||{id:O.workspaceId,path:O.workspacePath},ks=Ve(Mn,d.wsColorMap,g),io=O.id===ct,Nr=!!(Qe&&O.groupKey===Qe&&!io);return c.default.createElement(Lo,{key:O.id,block:O,locale:o,displayStart:Bt,displayEnd:xt,topPx:Ft,heightPx:Gn,leftPct:Me,colW:dt,barCss:ks.barCss,bgCss:ks.bgCss,textCss:ks.textCss,isSelected:io,isSibling:Nr,selectedMsgIndex:he,showMessageBadge:d.showMessageBadge,hideMsgTime:d.span==="week"&&d.hideWeekMsgTime,blockLabelMode:d.blockLabelMode,isScrollOpen:!!tn[O.id],trimmedQuery:ro,onOpenBlockDetail:hs,onHoverGroup:ge,onLeaveGroup:Pr=>{Qe===Pr&&ge("")},onToggleCardScroll:gr,onUnlockCardScroll:hr,onEnterMsgTooltip:Ys,onMoveMsgTooltip:Xs,onClearMsgTooltip:()=>Oe(null)})}))})))),c.default.createElement(Ao,{locale:o,block:nt,pos:Ue,dragged:Ze,highlightMsgIndex:he,detail:ws?St.data:null,detailLoading:ws&&St.loading,detailError:ws?St.error:"",workspace:nt&&dn.get(nt.workspaceId)||null,wsColorMap:d.wsColorMap,theme:g,popRef:rt,onStartDrag:nr,onOpenChat:s=>Cn(t,s.sessionId),onArchiveSession:fr,onUnarchiveSession:mr,onPreviewFile:vr,onOpenFileOs:br}),c.default.createElement("div",{ref:yt,className:"sc-scrub-tip",role:"tooltip"}),ae?(()=>{let s=dn.get(ae.block.workspaceId)||{id:ae.block.workspaceId,path:ae.block.workspacePath},u=Ve(s,d.wsColorMap,g),p=(ae.block.messages||[]).length>=2,x=Math.max(1,ae.block.endMin-ae.block.startMin);return c.default.createElement("div",{ref:$e,className:"sc-hover-tip",role:"tooltip",style:{left:`${Le.current.left}px`,top:`${Le.current.top}px`}},c.default.createElement("div",{className:"sc-hover-tip-meta"},c.default.createElement("span",{className:"sc-hover-tip-time"},p?`#${ae.msg.index} \xB7 ${ue(ae.msg.startMin)}\u2013${ue(ae.msg.endMin)} \xB7`:`${ue(ae.block.startMin)}\u2013${ue(ae.block.endMin)} (${Ge(x,o)}) \xB7`),c.default.createElement("span",{className:"sc-hover-tip-sess",style:{color:u.textCss}},Ln(ae.block)),ae.msg.foldedCount>0?c.default.createElement("span",{className:"sc-hover-tip-fold"},"\xB7 ",i("foldedWakeupBadge",{count:ae.msg.foldedCount})):null),c.default.createElement("div",{className:"sc-hover-tip-title"},ae.msg.userPreview||ae.block.title),ae.msg.replyPreview?c.default.createElement("div",{className:"sc-hover-tip-snip"},ae.msg.replyPreview):null)})():null,H?c.default.createElement("div",{className:"sc-modal-backdrop",onClick:s=>{s.stopPropagation(),f(!1)}},c.default.createElement("div",{className:"sc-modal-card",onClick:s=>s.stopPropagation()},c.default.createElement("div",{className:"sc-modal-head"},c.default.createElement("div",{className:"sc-modal-title"},i("settingsTitle")),c.default.createElement("button",{type:"button",className:"sc-icon-btn","aria-label":i("modalCloseAria"),onClick:()=>f(!1)},te("close",14))),c.default.createElement("div",{className:"sc-modal-body"},c.default.createElement(is,{rpc:n,locale:o,theme:g,onSettingsChanged:()=>{Tt(s=>s+1),l&&l()}})))):null))}var ls="dsh-session-cal-styles",Xo=`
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
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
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
  flex: 1 1 0%;
  min-width: 0;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
}
.sc-agenda-item-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: end;
}
.sc-agenda-item-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-agenda-item:hover .sc-agenda-item-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-agenda-item:hover .sc-agenda-item-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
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
  flex: 1 1 auto;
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
  flex: 1 1 0%;
  min-width: 0;
  font-size: 10.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-ev-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
}
.sc-ev-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-ev:hover .sc-ev-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-ev:hover .sc-ev-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
}

/* Pure CSS GPU Hover-Swap Dual-Layer Label (Session Title <-> Workspace Name) */
.sc-swap-lbl {
  position: relative;
  display: inline-grid;
  align-items: center;
  overflow: hidden;
  vertical-align: middle;
}
.sc-swap-primary,
.sc-swap-alt {
  grid-area: 1 / 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    opacity 160ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-swap-primary {
  opacity: 1;
  transform: translateY(0);
}
.sc-swap-alt {
  opacity: 0;
  transform: translateY(4px);
  pointer-events: none;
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
  .sc-ev-ws.sc-swap-lbl,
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
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-family: var(--sc-font-mono);
  font-size: 10.5px;
  color: var(--sc-ink-3);
}
.sc-hover-tip-time,
.sc-hover-tip-fold {
  flex: 0 0 auto;
  white-space: nowrap;
}
.sc-hover-tip-sess {
  font-family: var(--sc-font);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
  flex: 1 1 0%;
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
.sc-tp-row.is-blk-expanded .sc-tp-row-mid {
  flex: 0 0 auto;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-title {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  opacity: 0;
  pointer-events: none;
  transition: none;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-exp-meta {
  position: relative;
  top: auto;
  bottom: auto;
  left: 0;
  right: auto;
  margin-left: -5px;
  opacity: 1;
}
.sc-tp-row.is-blk-expanded .sc-tp-row-ws {
  flex: 1 1 0%;
  max-width: none;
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
  flex: 0 1 auto;
  min-width: 0;
  max-width: clamp(72px, 26%, 156px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
}
.sc-tp-row-ws.sc-swap-lbl {
  display: inline-grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: end;
}
.sc-tp-row-ws.sc-swap-lbl > span {
  max-width: 100%;
}
.sc-tp-cell-left:hover .sc-tp-row-ws.sc-swap-lbl .sc-swap-primary {
  opacity: 0;
  transform: translateY(-4px);
}
.sc-tp-cell-left:hover .sc-tp-row-ws.sc-swap-lbl .sc-swap-alt {
  opacity: 1;
  transform: translateY(0);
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
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.sc-scrub-tip-head-left {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 auto;
}
.sc-scrub-tip-scope-title {
  font-family: var(--sc-font);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-scrub-tip-scope-time {
  flex: 0 0 auto;
  white-space: nowrap;
}
.sc-scrub-tip-cnt {
  color: var(--sc-accent);
  white-space: nowrap;
  flex: 0 0 auto;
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
  max-width: 185px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
  .sc-tp-msg-span,
  .sc-swap-primary,
  .sc-swap-alt {
    transition: none !important;
  }
  .sc-swap-primary,
  .sc-swap-alt {
    transform: none !important;
  }
}
`;function On(e){let t=Xt(e,"locale");if(t&&typeof t.getLocale=="function")try{let n=t.getLocale();if(typeof n=="string")return Xn(n);if(n&&typeof n=="object")return Xn(n.id||n.locale)}catch{}return typeof navigator<"u"&&navigator.language?Xn(navigator.language):"zh"}function Qo(e){let[t,n]=Pe.default.useState(()=>On(e));return Pe.default.useEffect(()=>{let o=Xt(e,"locale");if(n(On(e)),o&&typeof o.subscribe=="function")try{let r=o.subscribe(()=>n(On(e)));return typeof r=="function"?r:void 0}catch{return}},[e]),t}var cs=class extends Pe.default.Component{constructor(t){super(t),this.state={hasError:!1,message:""}}static getDerivedStateFromError(t){return{hasError:!0,message:String(t?.message||t||"Render error")}}render(){return this.state.hasError?Pe.default.createElement("div",{className:"sc-unavailable"},Pe.default.createElement("div",{className:"sc-unavailable-card"},Pe.default.createElement("div",{className:"sc-unavailable-title"},"Session Calendar Error"),Pe.default.createElement("div",{className:"sc-unavailable-desc"},this.state.message))):this.props.children}};function Ca(e){let t=!!(e&&e.active),n=e&&e.size||16;return Pe.default.createElement("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block",flex:"0 0 auto",opacity:t?1:.86}},Pe.default.createElement("rect",{x:"3",y:"4.5",width:"18",height:"16.5",rx:"3",stroke:"currentColor",strokeWidth:"1.9"}),Pe.default.createElement("path",{d:"M3 9.2H21",stroke:"currentColor",strokeWidth:"1.7"}),Pe.default.createElement("path",{d:"M8 2.8V6.2M16 2.8V6.2",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),Pe.default.createElement("rect",{x:"6.5",y:"12",width:"4.8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.9"}),Pe.default.createElement("rect",{x:"6.5",y:"16",width:"8",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.65"}),Pe.default.createElement("rect",{x:"13",y:"12",width:"4.5",height:"2.6",rx:"0.8",fill:"currentColor",opacity:"0.75"}))}function Na(e){let t=uo(),n=new Set,o=0,r=()=>{o+=1;for(let g of n)try{g()}catch{}};e.effect(()=>{if(typeof document>"u")return;let g=document.getElementById(ls);return g||(g=document.createElement("style"),g.id=ls,g.setAttribute("data-sc-style","1"),document.head.appendChild(g)),g.textContent=Xo,()=>{let m=document.getElementById(ls);m&&m.parentNode&&m.parentNode.removeChild(m),n=new Set}});function l(){let g=Qo(e),[m,b]=Pe.default.useState(o);return Pe.default.useEffect(()=>{let d=()=>b(o);return n.add(d),()=>{n.delete(d)}},[]),Pe.default.createElement(cs,null,Pe.default.createElement(Yo,{ctx:e,rpc:t,locale:g,externalRefreshSeq:m,onSettingsChanged:r}))}function a(){let g=Qo(e);return Pe.default.createElement(cs,null,Pe.default.createElement(is,{rpc:t,locale:g,onSettingsChanged:r}))}let i=()=>Ke(On(e))("pluginTitle"),h=()=>Ke(On(e))("settingsTitle");e.slots.inject("main",()=>e.slots.register({name:"main",key:"session-cal"},l)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"session-cal",order:25,label:i},Ca)),e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"session-cal",order:62,label:h,inject:()=>({})},a))}var Pa={inject:["slots"],apply:Na};return Wr(Ia);})();

    const mod = __scModule && (__scModule.default || __scModule)
    if (mod && typeof mod.__factory === 'function') return mod.__factory(require)
    return mod
  },
})
