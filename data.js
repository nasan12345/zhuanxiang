/* ============================================
   篆香 · 睡眠焦虑21课 — 数据层
   ============================================ */

// ── 五阶段定义 ──
const PHASES = {
  1: { name:'扰', color:'#b0a8b8', colorDeep:'#a098a8', bell:'无', eyes:'睁眼失眠',
       image:'images/phase1_rao.jpg', storyImg:'images/s1.jpg', pracImg:'images/p1.jpg', greeting:'……睡不着？', cat:'瘦小猫，瞪着天花板，眼睛又圆又大' },
  2: { name:'释', color:'#b8a8c0', colorDeep:'#a898b0', bell:'香铲', eyes:'半眯放松',
       image:'images/phase2_shi.jpg', storyImg:'images/s2.jpg', pracImg:'images/p2.jpg', greeting:'在点香？', cat:'稍胖，猫爪拨弄香粉' },
  3: { name:'定', color:'#a898b8', colorDeep:'#9888a8', bell:'篆模', eyes:'凝视香火',
       image:'images/phase3_ding.jpg', storyImg:'images/s3.jpg', pracImg:'images/p3.jpg', greeting:'香燃到哪儿了？', cat:'圆润，盯着篆香一寸一寸燃' },
  4: { name:'梦', color:'#8870a0', colorDeep:'#786090', bell:'香炉', eyes:'闭目浅睡',
       image:'images/phase4_meng.jpg', storyImg:'images/s4.jpg', pracImg:'images/p4.jpg', greeting:'梦见了什么？', cat:'胖乎乎，蜷在香炉旁打盹' },
  5: { name:'安', color:'#685080', colorDeep:'#584070', bell:'余香', eyes:'闭目安眠',
       image:'images/phase5_an.jpg', storyImg:'images/s5.jpg', pracImg:'images/p5.jpg', greeting:'香烧完了。晚安。', cat:'大圆猫，盘成团熟睡，嘴角微扬' },
};

// ── 表情映射 ──
const EMOJI_MAP = {
  happy:  '开心', angry: '生气', confused: '疑惑', sleepy: '困倦', snarky: '毒舌'
};

function emojiPath(phase, emotion) {
  const cn = EMOJI_MAP[emotion] || '疑惑';
  return `images/${phase}_阶段${['','一','二','三','四','五'][phase]}_${['','扰','释','定','梦','安'][phase]}_${cn}.png`;
}

// ── 篆香台词库 ──
const DIALOG = {
  welcome: {
    1: ['……睡不着？','香在这儿。','你也在等天亮？'],
    2: ['在点香？','今天选哪一种？','火柴给你。'],
    3: ['香燃到哪儿了？','来来，躺会儿。','不急，一根香的时间。'],
    4: ['梦见了什么？','下一关，准备好了就来。'],
    5: ['香烧完了。晚安。','……呼……','……'],
  },
  choice_good: {
    1: ['嗯……你敢点。','算你迈出了第一步。'],
    2: ['嗯，不错。','香越燃越稳了。'],
    3: ['嗯，你坐得住。','比自己想的能静。'],
    4: ['嗯，不错。','你越来越能睡了。'],
    5: ['好。','……'],
  },
  choice_avoid: {
    1: ['睡不着就睡不着吧。','你确定？'],
    2: ['也行。','你开心就好。'],
    3: ['今晚不点也行。','选哪个都行。'],
    4: ['不急。','有意思……'],
    5: ['……','……呼……'],
  },
  practice: {
    1: ['试试看。','香在旁边。'],
    2: ['跟着香来。','不用太努力。'],
    3: ['不用想太多，闻着就好。','嗯……就这样。'],
    4: ['闭上眼睛。','让香带着你。'],
    5: ['……','呼吸就好。'],
  },
  sutra_intro: {
    1: ['这句啊……','庄子说的。'],
    2: ['说白了就是……','你品，你细品。'],
    3: ['庄子说的，其实就是你床上的事。','这句讲的是……'],
    4: ['这句，你自己品。','……'],
    5: ['……','你自己想想。'],
  },
  quote_close: {
    1: ['下一关见。','嗯……明晚再来。'],
    2: ['嗯，过了。','下一关，准备好了就来。'],
    3: ['你比我想的能静。','不急，香还没烧完。'],
    4: ['下一关，是关于你的梦。','一寸。'],
    5: ['下一轮，也从这里开始。','不急。'],
  },
  daily: {
    1: ['嗯，你来了。'],
    3: ['今天也来了？'],
    7: ['哟，认真的啊。'],
    14: ['每天都来，困不困？'],
    21: ['……呼……'],
  },
  return_after_break: {
    7: '香一直在。',
    14: '嗯，你来了。',
    30: '……香灰积了一层……',
  }
};

// ── 21关数据 ──
const LEVELS = [
  { id:1,  phase:'扰', title:'失眠', subtitle:'凌晨两点，脑子里在放电影',
    sutra:'其寐也魂交，其觉也形开。',
    sutraBaihua:'睡不着不是因为你想太多。是因为你不肯让今天过去。',
    story:{ text:'凌晨两点。你躺在床上，盯着天花板。\n脑子里在放电影：白天说错的那句话、明天要交的方案、三年前那个尴尬瞬间——全来了。\n你翻了第三十二次身。\n篆香蹲在床头柜上，猫爪搭在香炉边：\n「你不肯闭眼。不是不困——是不肯让今天过去。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'起来，把脑子里的事写下来', feedback:'嗯。写下来，纸替你记住了。脑子就可以空了。', emo:'happy' },
      { text:'继续躺着，总会睡着的', feedback:'也行。但记住——硬等是等不来困意的。', emo:'sleepy' }
    ],
    practice:{ title:'大脑清空清单', instruction:'拿张纸。把脑子里所有念头——一件一件写下来。\n明天要做的事、今天后悔的事、莫名其妙冒出来的事。\n全部写完。然后告诉自己：纸帮你记着了。\n现在——合上本子。闭上眼睛。', image:'images/practice_scene.jpg' },
    quote:'睡不着不是因为你想太多。是因为你不肯让今天过去。' },
  { id:2,  phase:'扰', title:'焦虑', subtitle:'明天的事，今晚已经想完了',
    sutra:'小恐惴惴，大恐缦缦。',
    sutraBaihua:'小焦虑让你惴惴不安，大焦虑让你整个人瘫掉。都是明天的事——今晚想了有什么用？',
    story:{ text:'你躺着算：还有五个小时就得起床。\n五个小时——如果半小时内能睡着，还能睡四个半小时。\n你越想睡，越睡不着。越睡不着，越焦虑。\n篆香用尾巴扫了一下香炉：\n「你算这个干嘛？算来算去——少睡的时间，都被你算没了。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'不看了，把手机放远', feedback:'嗯。看不到时间，焦虑就没了锚点。', emo:'happy' },
      { text:'再刷一会儿手机', feedback:'蓝光会把你的困意再推远一小时。你确定？', emo:'snarky' }
    ],
    practice:{ title:'手机宵禁', instruction:'今晚睡觉前半小时——把手机放到另一个房间。\n或者至少放到够不着的地方。\n没有屏幕的半小时——你可以点一根香。\n或者就躺着。什么都不做。', image:'images/practice_scene.jpg' },
    quote:'小焦虑惴惴不安，大焦虑整个人瘫掉。都是明天的事——今晚想了有什么用？' },
  { id:3,  phase:'扰', title:'比较', subtitle:'朋友圈里，人人睡得比我好',
    sutra:'井蛙不可以语于海者，拘于虚也。',
    sutraBaihua:'你和别人比睡眠，就像井蛙比海——你看不见他的海，他也看不见你的井。',
    story:{ text:'凌晨三点。你刷到朋友的朋友圈：\"早睡早起第100天打卡！\"\n你默默点了个赞。然后看了一眼自己的黑眼圈。\n人家在梦里，你在刷手机。\n篆香把手机屏幕推暗了：\n「你跟一个睡得着的人比？你怎么不跟鱼比会游泳呢。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'关掉朋友圈，跟自己比', feedback:'嗯。今天比昨天早睡十分钟——就算赢。', emo:'happy' },
      { text:'继续刷，反正睡不着', feedback:'也行。但记住——每一次比较都在告诉自己\"我不够好\"。', emo:'snarky' }
    ],
    practice:{ title:'睡眠记录本', instruction:'准备一个小本子。只记三件事：\n1. 几点上床\n2. 几点睡着\n3. 醒来感觉怎样\n不跟别人比。只看自己。\n一周后回头翻——你会看到自己的节奏。', image:'images/practice_scene.jpg' },
    quote:'你跟一个睡得着的人比？你怎么不跟鱼比会游泳呢。' },
  { id:4,  phase:'释', title:'放下', subtitle:'把今天的事，留在今天',
    sutra:'忘年忘义，振于无竟，故寓诸无竟。',
    sutraBaihua:'忘了时间，忘了得失，把自己放在没有边界的地方——那才是休息。',
    story:{ text:'你躺在床上，脑子里还在过白天的会议。\n那句没说出口的话、那个没解释的误会、那件没做完的事——全卡在心里。\n篆香指了指香炉：\n「你把今天的事带到床上——床会觉得委屈的。它只想让你睡觉。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'做一个\"今日收工\"仪式', feedback:'嗯。告诉自己：今天的工打完了。剩下的——明天再说。', emo:'happy' },
      { text:'再想一会儿，想通了就睡', feedback:'你想了三年都没想通的事——今晚想得通吗？', emo:'snarky' }
    ],
    practice:{ title:'今日收工仪式', instruction:'睡前做一个小仪式：\n1. 关掉电脑/工作聊天软件\n2. 对自己说：\"今天的工，下班了。\"\n3. 点一根香。（或想象点一根香）\n香燃完之前——你是你自己的。不是公司的。', image:'images/practice_scene.jpg' },
    quote:'忘了时间，忘了得失——那才是休息。床只想让你睡觉。' },
  { id:5,  phase:'释', title:'呼吸', subtitle:'最简单的事，失眠时最难',
    sutra:'真人之息以踵，众人之息以喉。',
    sutraBaihua:'真人呼吸到脚跟，普通人只到喉咙。你不是不会呼吸——你是呼吸太浅。',
    story:{ text:'篆香蹲在你胸口上。很轻。\n它说：\"吸气——有没有感觉我升起来了？\"\n你吸气。篆香升了一点点。\n\"呼气——\"篆香又沉下去了。\n\"你每天呼吸两万次。今晚——只做十次。深的。\"', image:'images/story_scene.jpg' },
    choices:[
      { text:'做十次深呼吸', feedback:'嗯。不用多。十次。深的。', emo:'happy' },
      { text:'我连呼吸都做不对', feedback:'没有人做不对——只是做得太浅。深一点就好。', emo:'confused' }
    ],
    practice:{ title:'4-7-8呼吸法', instruction:'躺平。一只手放胸口，一只手放肚子。\n吸气4秒——感觉肚子鼓起来。\n憋气7秒——让氧气在身体里转一圈。\n呼气8秒——把今天的焦虑全吐出去。\n重复三次。就够了。', image:'images/practice_scene.jpg' },
    quote:'真人呼吸到脚跟。你不是不会呼吸——是呼吸太浅。' },
  { id:6,  phase:'释', title:'仪式', subtitle:'睡前的最后十分钟',
    sutra:'瞻彼阕者，虚室生白，吉祥止止。',
    sutraBaihua:'看着那个空空的房间——空到一定程度，光就进来了。好事就停在那儿了。',
    story:{ text:'你每天的睡前流程：刷牙、看手机、看手机、看手机。\n这不是仪式。这是拖延。\n篆香把香铲推到你面前：\n「睡前最后十分钟——把它变成仪式。点香。关灯。躺下。十分钟后——香灭了。你也灭了。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'今晚设计一个睡前仪式', feedback:'嗯。十分钟。关掉一切。只留一根香。', emo:'happy' },
      { text:'我每天已经够有仪式感了', feedback:'刷手机不叫仪式。那叫——延迟闭眼。', emo:'snarky' }
    ],
    practice:{ title:'睡前十分钟仪式', instruction:'设计你自己的睡前十分钟：\n🕯️ 0-3分：关掉所有屏幕，点香/调暗灯光\n📖 3-7分：读两页书（纸质书，不是手机）\n🧘 7-10分：躺平。做三次深呼吸。然后什么都不想。\n今晚试试。', image:'images/practice_scene.jpg' },
    quote:'空到一定程度，光就进来了。好事就停在那儿了。' },
  { id:7,  phase:'释', title:'环境', subtitle:'让卧室只做一件事——睡觉',
    sutra:'夫道不欲杂，杂则多，多则扰，扰则忧。',
    sutraBaihua:'卧室里的东西越多，脑子越乱。道是不杂——卧室也是。',
    story:{ text:'你的卧室：充电器、笔记本、零食、没叠的衣服、iPad。\n这些东西都在说：\"你还有事没做完。\"\n篆香环顾四周：\n「你的卧室是一个仓库。不是睡觉的地方。\n把不属于床的东西——都请出去。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'今晚把工作相关的东西清出卧室', feedback:'嗯。床只认识睡觉。不认识工作。', emo:'happy' },
      { text:'太麻烦了，就这样吧', feedback:'也行。但你的环境在偷偷告诉你：还有事。', emo:'confused' }
    ],
    practice:{ title:'卧室断舍离', instruction:'环顾你的卧室。找出三样不属于\"睡觉\"的东西。\n比如：笔记本、零食、没叠的衣服。\n把它们请出卧室。\n今晚你躺下的时候——房间里只有睡觉的气息。', image:'images/practice_scene.jpg' },
    quote:'道是不杂。卧室也是。把不属于床的东西——请出去。' },
  { id:8,  phase:'定', title:'耐心', subtitle:'香是一寸一寸燃完的',
    sutra:'大知闲闲，小知间间。',
    sutraBaihua:'大智慧是闲闲的——不急不躁。小聪明才斤斤计较。',
    story:{ text:'你盯着篆香——怎么燃得这么慢？\n你希望它烧快一点——烧完了就天亮了就不用焦虑了。\n篆香低头看了一眼自己：\n「我是一寸一寸燃的。你也是——一寸一寸放松的。\n不要催我。也不要催你自己。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'不再盯着时间，只盯着香', feedback:'嗯。看香比看钟好。香慢。心跟着也慢。', emo:'happy' },
      { text:'我还是想快点睡着', feedback:'越催越睡不着。香不催。你也不催。', emo:'snarky' }
    ],
    practice:{ title:'观香练习', instruction:'点一根香（或想象点一根）。\n看着香头——一点一点往前移动。\n不要催。不要等。不要期待。\n只是看。\n香有多慢，你就多慢。', image:'images/practice_scene.jpg' },
    quote:'大智慧是闲闲的。不急不躁。香一寸一寸燃——你一寸一寸放松。' },
  { id:9,  phase:'定', title:'接纳', subtitle:'睡不着也没关系',
    sutra:'知其不可奈何而安之若命，德之至也。',
    sutraBaihua:'知道有些事没办法——然后安心接受。这就是最高的境界。',
    story:{ text:'你已经躺了一个小时。还没睡着。\n你开始怪自己：\"我怎么又失眠了？\"\n篆香翻了个身：\n「睡不着就睡不着。你越怪自己——越睡不着。\n今晚不睡又怎样？天还是会亮的。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'接受今晚睡不着的事实', feedback:'嗯。接受是放下焦虑的第一步。', emo:'happy' },
      { text:'我就是要睡！', feedback:'你跟失眠较劲——失眠只会更有劲。', emo:'angry' }
    ],
    practice:{ title:'接纳练习', instruction:'对自己说三句话：\n\"今晚睡不着也没关系。\"\n\"天还是会亮的。\"\n\"我不需要此刻就解决问题。\"\n说完——如果还睡不着，起来看会儿书。\n别在床上跟失眠打架。', image:'images/practice_scene.jpg' },
    quote:'知道有些事没办法——然后安心接受。这就是最高的境界。' },
  { id:10, phase:'定', title:'当下', subtitle:'不在过去后悔，不在未来恐慌',
    sutra:'来世不可待，往世不可追也。',
    sutraBaihua:'未来的事没法等它来，过去的事没法追回来。你拥有的——只有这个枕头。',
    story:{ text:'你后悔昨天不该喝那杯咖啡。\n你担心明天开会会不会打瞌睡。\n你的一颗心——一半在过去，一半在未来。没有一个在此时此地。\n篆香把香举到你面前：\n「你在后悔昨天，担心明天。\n你闻一下——现在。就现在——这是篆香的味道。这是今晚。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'只关注此刻——枕头、被子、呼吸', feedback:'嗯。此刻就是全部。其他的——都不在你床上。', emo:'happy' },
      { text:'我就是控制不住想', feedback:'不用控制。但每次你发现自己在想——就回到枕头。回来一次，算赢一次。', emo:'confused' }
    ],
    practice:{ title:'五感归位练习', instruction:'躺下。做一遍：\n👁️ 看到什么？（天花板？黑暗？）\n👂 听到什么？（呼吸？窗外？安静？）\n👃 闻到什么？（枕头味？香味？）\n🖐️ 摸到什么？（被子？床单？）\n👅 什么味道？（无。）\n五感都在当下——你就回来了。', image:'images/practice_scene.jpg' },
    quote:'未来的事没法等。过去的事没法追。你拥有的——只有这个枕头。' },
  { id:11, phase:'定', title:'身体', subtitle:'从头到脚，一寸一寸放松',
    sutra:'形固可使如槁木，而心固可使如死灰乎？',
    sutraBaihua:'身体可以静如枯木——心能不能也静如死灰？能的。从头开始。一寸一寸来。',
    story:{ text:'你躺在床上——但你的肩膀是耸着的。你的牙是咬着的。你的眉头是皱着的。\n你说了\"晚安\"——但你的身体根本没收到信号。\n篆香用爪子按了按你的眉心：\n「你全身都在说\"不睡\"。来——从头开始。一个一个说晚安。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'从头到脚，逐一放松', feedback:'嗯。不用急。每个部位三秒。', emo:'happy' },
      { text:'我放松不了', feedback:'那就先从一个地方开始。眉心。就眉心。', emo:'sleepy' }
    ],
    practice:{ title:'身体扫描练习', instruction:'躺平。闭上眼睛。从头顶开始：\n\"头皮——晚安。\"\n\"眉心——晚安。\"\n\"下巴——晚安。\"\n\"肩膀——晚安。\"\n\"手臂——晚安。\"\n……一直说到脚趾。\n每一个部位说晚安的时候——感受它沉下去。', image:'images/practice_scene.jpg' },
    quote:'身体可以静如枯木。从头开始。一寸一寸来。' },
  { id:12, phase:'梦', title:'梦境', subtitle:'庄周梦蝶，梦里不知身是客',
    sutra:'昔者庄周梦为蝴蝶，栩栩然蝴蝶也。',
    sutraBaihua:'庄周梦见自己变成蝴蝶——飞得那么自在。醒来不知道：是庄周梦见了蝴蝶，还是蝴蝶梦见了庄周？',
    story:{ text:'你做了一个梦。梦见自己会飞。\n飞过工位、飞过会议室、飞过每一个让你焦虑的地方。\n醒来的时候——你愣了一下：\n刚才是梦？还是现在才是梦？\n篆香趴在香炉旁，眼睛眯成缝：\n「你梦见了什么——不重要。你醒来的感觉——舒服吗？那是真的。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'把梦记下来', feedback:'嗯。梦是内心的信。记下来——你会更了解自己。', emo:'happy' },
      { text:'梦都是乱的，没意义', feedback:'乱也有乱的意义。庄子的梦也乱——但乱里有真的东西。', emo:'confused' }
    ],
    practice:{ title:'梦境日记', instruction:'在床头放一支笔和一个本子。\n每天早上醒来——第一件事不是看手机。\n是记下你梦见了什么。哪怕只记得一个画面、一个颜色、一种感觉。\n记满一周——回来看。你会惊讶。', image:'images/practice_scene.jpg' },
    quote:'庄周梦蝶。醒来不知道——是庄周梦见了蝴蝶，还是蝴蝶梦见了庄周。' },
  { id:13, phase:'梦', title:'潜意识', subtitle:'梦是你心里的话——用图像说的',
    sutra:'言者所以在意，得意而忘言。',
    sutraBaihua:'语言只是工具。听懂了意思——就忘了语言吧。梦也是——不用分析。感受就好。',
    story:{ text:'你梦见自己在一个空房子里。找不到出口。\n醒了之后心跳很快。\n篆香把尾巴搭在你手上：\n「梦里的那个房子——是你心里还没说清楚的地方。\n不用分析。你醒了——就已经出来了。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'感受梦的余韵，不分析', feedback:'嗯。梦不是数学题。不需要解。', emo:'happy' },
      { text:'上网查周公解梦', feedback:'周公不认识你。你的梦只有你自己懂。', emo:'snarky' }
    ],
    practice:{ title:'梦的感受而非分析', instruction:'回忆昨晚的梦。\n不要问\"它代表什么\"。\n问自己：\n\"梦里我是什么感觉？\"\n\"醒来我还带着什么感觉？\"\n那个感觉——就是梦要告诉你的。', image:'images/practice_scene.jpg' },
    quote:'语言只是工具。梦也是——不用分析。感受就好。' },
  { id:14, phase:'梦', title:'放下控制', subtitle:'越用力，越睡不着',
    sutra:'以神遇而不以目视，官知止而神欲行。',
    sutraBaihua:'不用眼睛看——用神去感受。感官停下来的时候——神才开始自由。',
    story:{ text:'你试了呼吸法。试了身体扫描。试了数羊。\n越努力——越清醒。\n篆香用尾巴盖住了你的眼睛：\n「你太用力了。睡不是一件事。睡是——什么也不做。\n你只需要——不努力。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'不努力了，爱睡不睡', feedback:'嗯。放弃控制——反而困了。', emo:'happy' },
      { text:'我还是要试一个新方法', feedback:'方法越多越睡不着。今晚——一个都不要。', emo:'snarky' }
    ],
    practice:{ title:'不努力练习', instruction:'今晚——放弃所有方法。\n不做呼吸法。不扫描身体。不数羊。\n就躺着。\n如果你睡着了——很好。\n如果你没睡着——也很好。\n不努力——就是今晚唯一的方法。', image:'images/practice_scene.jpg' },
    quote:'不用眼睛看——用神去感受。感官停下来，神才开始自由。' },
  { id:15, phase:'梦', title:'独处', subtitle:'和自己待一会儿——不用演',
    sutra:'独与天地精神往来。',
    sutraBaihua:'一个人——和天地精神待在一起。不演给任何人看。',
    story:{ text:'白天你在所有人面前都是\"我很好\"。\n只有关上门躺下的时候——你才知道自己有多累。\n篆香熄了灯：\n「现在——没人看你了。\n你可以不好。你可以累。你可以什么都不说。\n这一刻——你是你。只是你。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'对自己说一句真话', feedback:'嗯。对着黑暗说。不用说给别人听。', emo:'happy' },
      { text:'习惯了，改不了', feedback:'不用改。但每天给自己十分钟——不演。', emo:'sleepy' }
    ],
    practice:{ title:'独处十分钟', instruction:'今晚睡前——关掉一切。\n不看手机、不听播客、不想事情。\n就躺着。陪自己待十分钟。\n不需要做什么。不需要想什么。\n和自己待着——就够了。', image:'images/practice_scene.jpg' },
    quote:'一个人，和天地精神待在一起。不演给任何人看。' },
  { id:16, phase:'梦', title:'感恩', subtitle:'今天值得感谢的三件事',
    sutra:'夫大块载我以形，劳我以生，佚我以老，息我以死。',
    sutraBaihua:'天地给了我身体，让我劳动，让我老去，最后让我安息。每一步都是馈赠。',
    story:{ text:'你在睡前想起三件事：\n今天有人跟你说了一声谢谢。午饭的汤很好喝。下班看到夕阳很漂亮。\n很小的事。但你的嘴角动了一下。\n篆香用尾巴尖点了一下香：\n「这就是今天的好东西。不多——但够了。带着它们睡。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'写下今天三件好事', feedback:'嗯。好事不怕小。夕阳也算。', emo:'happy' },
      { text:'今天没有什么好事', feedback:'再想想。午饭好吃吗？有人跟你说过话吗？你在呼吸吗？', emo:'confused' }
    ],
    practice:{ title:'感恩三件事', instruction:'睡前写下今天三件好事。不用大。\n比如：\n1. 今天喝了一杯好喝的茶\n2. 同事帮了个小忙\n3. 窗外看到一只鸟\n写完——带着它们闭眼。', image:'images/practice_scene.jpg' },
    quote:'天地给了我身体，让我劳动，让我老去，最后让我安息。每一步都是馈赠。' },
  { id:17, phase:'安', title:'习惯', subtitle:'21天，养成你的睡眠节奏',
    sutra:'水之性，不杂则清，莫动则平。',
    sutraBaihua:'水的本性——不搅它就清，不动它就平。睡眠也是——不乱就稳。',
    story:{ text:'你回头看你第一天写的睡眠记录。\n第一天：凌晨三点睡。第七天：凌晨一点。第十四天：十二点半。\n不知不觉——你往前挪了两个半小时。\n篆香翻着自己的香灰本：\n「你看——你每天都比昨天早一点。不是突然好的。是一寸一寸好的。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'继续坚持每天的节奏', feedback:'嗯。一寸一寸来。不需要跳。', emo:'happy' },
      { text:'有没有更快的方法', feedback:'没有。香是一寸一寸燃的。你也是。', emo:'snarky' }
    ],
    practice:{ title:'节奏复盘', instruction:'翻出你的睡眠记录本。\n看看第一天和今天——几点睡的？\n有没有早一点？哪怕十分钟？\n有——就给自己鼓掌。\n没有——明天开始。一寸就行。', image:'images/practice_scene.jpg' },
    quote:'水的本性——不搅它就清，不动它就平。睡眠也是。' },
  { id:18, phase:'安', title:'晨起', subtitle:'醒来那一刻的仪式',
    sutra:'吾生也有涯，而知也无涯。',
    sutraBaihua:'生命有限。但每一个早晨——都是新的。醒来那一刻——是你重新选择的机会。',
    story:{ text:'闹钟响了。你第一个念头是什么？\n\"好烦\"？\"再睡五分钟\"？\n篆香已经起来了，在窗台上看日出：\n「醒来那一刻——是今天的开始。\n你用什么迎接它？」', image:'images/story_scene.jpg' },
    choices:[
      { text:'醒来先微笑一下', feedback:'嗯。笑一下。哪怕假笑——大脑也会当真。', emo:'happy' },
      { text:'醒来先看手机', feedback:'你用别人的消息开始你的早晨。不是你的早晨。是他们的。', emo:'snarky' }
    ],
    practice:{ title:'晨间第一念', instruction:'明天早上醒来——在摸手机之前：\n深呼吸一次。\n对自己说：\"新的一天。\"\n然后笑一下。\n就一下。\n然后——再决定做什么。', image:'images/practice_scene.jpg' },
    quote:'生命有限。但每一个早晨都是新的。醒来那一刻——是你重新选择的机会。' },
  { id:19, phase:'安', title:'回顾', subtitle:'回头看21天的变化',
    sutra:'朝菌不知晦朔，蟪蛄不知春秋。',
    sutraBaihua:'朝生暮死的菌子不知道有夜晚，夏虫不知道有秋天。你回头看——才知道自己走了多远。',
    story:{ text:'你翻开这19天写下的所有东西。\n脑子的电影、身体的晚安、梦的颜色、三件好事。\n你看到自己从第一关的\"睡不着\"——到现在的\"不急\"。\n篆香趴在你的笔记上：\n「你走了19步。每一步都是自己的。不跟别人比——你比自己想的睡得好多了。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'回顾这一路的变化', feedback:'嗯。回头看——你比你以为的走得更远。', emo:'happy' },
      { text:'我好像没什么变化', feedback:'你忘了第一天写的是什么了。回去翻翻。', emo:'snarky' }
    ],
    practice:{ title:'成长回顾', instruction:'翻开你一路写下的笔记。\n看看第一天的\"大脑清空清单\"。\n看看你的睡眠记录——几点到几点？\n然后对自己说一句：\n\"谢谢你一直在努力睡觉。\"', image:'images/practice_scene.jpg' },
    quote:'朝生暮死的菌子不知道有夜晚。你回头看——才知道自己走了多远。' },
  { id:20, phase:'安', title:'自在', subtitle:'睡不着也好，睡着了也好',
    sutra:'安时而处顺，哀乐不能入也。',
    sutraBaihua:'安心跟着时间的节奏走——悲伤和快乐都不能侵入。睡不着也好，睡着了也好。都好。',
    story:{ text:'你今晚躺下。没有看时间。没有想明天。\n你点了一根香。然后——什么都没做。\n你可能睡着了。可能没有。\n但你已经不焦虑了。\n篆香把尾巴盖在眼睛上：\n「你能接受\"睡不着\"——你已经赢了。晚安。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'就这样——不焦虑了', feedback:'嗯。能接受睡不着的人——已经睡好了。', emo:'happy' },
      { text:'我还是想睡个好觉', feedback:'你已经睡好了。\"好觉\"不是深度——是好心态。', emo:'sleepy' }
    ],
    practice:{ title:'自在入睡', instruction:'今晚——不设定\"必须睡着\"。\n躺下。点香。\n你睡着了——很好。\n你没睡着——也很好。\n自在——是今晚唯一的答案。', image:'images/practice_scene.jpg' },
    quote:'安心跟着时间的节奏。睡不着也好，睡着了也好。都好。' },
  { id:21, phase:'安', title:'终点', subtitle:'香烧完了。晚安。',
    sutra:'天地与我并生，万物与我为一。',
    sutraBaihua:'香烧完了。你和天地一起呼吸。你和黑夜一起安静。万物都在——你也在。晚安。',
    story:{ text:'你走到了最后一关。21。\n你以为是终点。但篆香知道——这只是一根香的结束。\n篆香蹲在香炉旁——真正的篆香旁边。\n它看着你，眼睛弯成月牙：\n「21根香燃完了。\n明天的香——还是从这里开始。\n一寸。一寸。一寸。\n晚安。」', image:'images/story_scene.jpg' },
    choices:[
      { text:'重新开始，再走一轮', feedback:'嗯。每走一遍——香烧得越稳。', emo:'happy' },
      { text:'先睡一觉再说', feedback:'好主意。睡吧。香已经烧完了。', emo:'sleepy' }
    ],
    practice:{ title:'安然入睡', instruction:'躺下。闭上眼睛。\n感受你的呼吸——像香一寸一寸燃。\n你在呼吸。你很安全。你走完了21关。\n香烧完了。你做完了今天的事。\n晚安。', image:'images/practice_scene.jpg' },
    quote:'香烧完了。你和天地一起呼吸。万物都在——你也在。晚安。' }
];
