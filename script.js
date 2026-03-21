const gameState = {
    inventory: [],
    clues: [],
    flags: {
        readNotebook: false,
        openedUpperDrawer: false,
        hasSilverKey: false,
        openedLowerDrawer: false,
        hasBrassGear: false,
        shelfMoved: false,
        gearInserted: false,
        foundDiaryFragment: false,
        // Level 2 Flags
        openedCabinet3: false,
        finalPasswordReady: false,
        // Level 3 Flags
        heardBroadcast: false,
        monitoringSequence: [], // Track 1,2,3,4
        hasFlashlight: false,
        // Level 4 Flags
        unlockedMirrorDrawer: false,
        hasBrassKey: false,
        readMirrorNotebook: false,
        diaryComplete: false,
        // Level 5 Flags
        checkedPasswordDoor: false,
        checkedCounter: false,
        openedMailbox3: false,
        hasLetter: false,
        hasLetterFragments: false,
        letterPasswordReady: false,
        numberPasswordReady: false,
        fullPasswordReady: false,
        hasBadge: false,
        hasPen: false,
        // Level 6 Flags
        powerOn: false,
        badgeVerified: false,
        keyUnlocked: false,
        vaultPasswordReady: false,
        checkedEmergencyBox: false,
        checkedMetalShelf: false,
        pressurePlateTriggered: false,
        // Level 7 Flags
        checkedArchiveCabinet: false,
        checkedEscapeTable: false,
        checkedAgreementTable: false,
        checkedOrganizingTable: false,
        truthPathUnlocked: false,
        escapePathUnlocked: false,
        compromisePathUnlocked: false,
        endingBranchChosen: false,
        // Level 8 Flags - Truth Path
        truthPowerOn: false,
        truthFragmentsVerified: false,
        truthDossierUnlocked: false,
        truthCabinetVerified: false,
        // Level 8 Flags - Escape Path
        escapeObstaclesCleared: false,
        escapeLightOn: false,
        escapeGateOpened: false,
        // Level 8 Flags - Compromise Path
        compromiseAgreementRead: false,
        compromiseSignatureDone: false,
        compromiseExitOpened: false,
        // Level 9 Flags - Truth Path
        l9TruthPowerOn: false,
        l9TruthBadgeVerified: false,
        l9TruthKeyActivated: false,
        l9TruthSealed: false,
        // Level 9 Flags - Escape Path
        l9EscapePrepDone: false,
        l9EscapeHatchOpened: false,
        // Level 9 Flags - Compromise Path
        l9CompromiseAgreementSealed: false,
        l9CompromiseEvidenceHidden: false,
        l9CompromiseExitOpened: false
    },
    currentScene: 'start',
    currentLocation: '封闭书房'
};

const scenes = {
    start: {
        description: "🚪 你刚跨过书房门槛，身后的实木大门就发出「咔嗒」一声闷响，自动落锁。环顾四周，午后的阳光透过厚重的窗帘缝隙洒进房间，在檀木家具上投下斑驳的光影。空气中弥漫着陈旧纸张和木质家具的混合气息，显得有些沉闷。房间中央的黑檀木书桌上摆放着一本皮面笔记本，左侧是通顶的实木书架，右侧是一座古老的机械挂钟。作为私家侦探，你受委托调查周承安的失踪案，追踪线索来到这处隐秘的住所，却不慎触发了机关，被困其中。你必须找到出路，揭开这个封闭空间的秘密，同时收集周承安失踪背后的真相。",
        onEnter: () => {
            showSaveHint("第一关·封闭书房开始！");
            logMessage("💭 空气中弥漫着陈旧纸张的味道，午后的阳光在尘埃中闪烁...");
            logMessage("📜 委托人告诉你：周承安是商界知名人士，三天前突然失踪，最后出现的地点就是这处住所。警方调查无果，家属委托你私下调查。你发现这里隐藏着不为人知的密室，深入探索时触发了机关，被困其中。");
        },
        actions: [
            { text: "🔍 环视整个房间", next: 'look_around' },
            { text: "📓 查看书桌上的皮面笔记本", next: 'read_notebook' },
            { text: "🗄️ 尝试打开书桌上层小抽屉", next: 'open_upper_drawer' },
            { text: "📚 走向左侧墙面的实木书架", next: 'check_bookshelf' },
            { text: "🕰️ 走向右侧墙面的机械挂钟", next: 'check_clock' }
        ]
    },
    look_around: {
        description: "你站在房间中央，仔细观察周围环境。正前方是一扇<b>深棕色实木大门</b>，门上嵌有一个4位数字密码盘，门把手是黄铜材质，显得有些年头。左侧是一排<b>通顶实木书架</b>，上面整齐地摆放着各类书籍，但第三层有一个明显的空缺。右侧是一座<b>机械挂钟</b>，指针停在3:15的位置，钟摆一动不动。正中央是一张<b>黑檀木书桌</b>，桌面光洁如镜，上面除了笔记本外，还放着一盏台灯。地板右下角有一道细微的缝隙，似乎有些松动。",
        actions: [
            { text: "📓 查看书桌上的笔记本", next: 'read_notebook' },
            { text: "🗄️ 检查书桌抽屉", next: 'open_upper_drawer' },
            { text: "📚 查看书架空缺", next: 'check_bookshelf' },
            { text: "🕰️ 检查挂钟", next: 'check_clock' },
            { text: "🕳️ 蹲下查看地板缝隙", next: 'check_floor' },
            { text: "💡 检查书桌上的台灯", next: 'check_lamp' }
        ]
    },
    check_lamp: {
        description: "你检查书桌上的台灯，发现它已经没有灯泡了。灯座上有一些灰尘，似乎很久没有使用过。",
        actions: [
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    read_notebook: {
        description: "你俯身翻开合闭的皮面笔记本，封面是深棕色的真皮，手感柔软。笔记本内页大部分空白，唯独第一页用红色钢笔写着一行清晰字迹：“书缺一本，动则有应；钟停摆停，入槽则通”，字迹工整有力，没有其他涂改。当你看完后，笔记本仿佛有生命般自动合闭，回到了桌面的原位。",
        onEnter: () => {
            gameState.flags.readNotebook = true;
            addClue("线索：书缺一本，动则有应；钟停摆停，入槽则通");
            logMessage("💭 笔记本的自动合闭让你感到有些诡异，这房间似乎隐藏着某种机关...");
        },
        actions: [
            { text: "尝试打开书桌上层小抽屉", next: 'open_upper_drawer' },
            { text: "走到左侧书架前，尝试挪动书籍", next: 'move_books', condition: () => gameState.flags.readNotebook },
            { text: "查看右侧挂钟与下方卡槽", next: 'check_clock' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    open_upper_drawer: {
        description: "你伸手轻拉书桌上层小抽屉的黄铜把手，抽屉无锁，顺滑地拉开。抽屉内部铺着柔软的绒布垫，一把银色小巧的金属钥匙静静躺在中央。钥匙表面光滑，刻有精致的花纹，你拿起它时感受到了沉甸甸的分量，似乎是用纯银打造的。",
        onEnter: () => {
            if (!gameState.flags.hasSilverKey) {
                gameState.flags.openedUpperDrawer = true;
                gameState.flags.hasSilverKey = true;
                addItem("银色抽屉钥匙");
                showSaveHint("已获得：银色抽屉钥匙");
                logMessage("💭 这把钥匙看起来很精致，应该能打开某个重要的锁...");
            }
        },
        actions: [
            { text: "用银色钥匙尝试打开下层大抽屉", next: 'open_lower_drawer', condition: () => gameState.flags.hasSilverKey },
            { text: "翻看桌面上的皮面笔记本", next: 'read_notebook' },
            { text: "走到左侧书架前，查看书籍空缺", next: 'check_bookshelf' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    open_lower_drawer: {
        description: "你从背包中取出银色钥匙，插入下层大抽屉的锁孔。钥匙与锁芯完美契合，你轻轻转动，锁芯发出清脆的“咔嗒”声。抽屉顺利打开，内部空间比上层抽屉大得多，但只有一张小纸条贴在抽屉内侧。纸条上用黑色墨水写着一个醒目的数字“2”，字迹清晰有力。",
        onEnter: () => {
            gameState.flags.openedLowerDrawer = true;
            addClue("数字线索：2");
            logMessage("💭 数字2可能是密码的一部分，我需要找到其他数字...");
        },
        actions: [
            { text: "根据笔记本线索，挪动书架第三层空缺处的书籍", next: 'move_books', condition: () => gameState.flags.readNotebook },
            { text: "查看书桌右下角的地板缝隙", next: 'check_floor' },
            { text: "走到右侧挂钟前，查看卡槽", next: 'check_clock' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    check_bookshelf: {
        description: "你走到书架前，仔细观察这排通顶的实木书架。书架上整齐地摆放着各类书籍，涵盖了历史、文学、科学等多个领域。第三层有一个明显的空缺，刚好能容纳一本常规厚度的书籍。空缺处周围的书籍紧紧贴合，没有松动的迹象。你注意到书架的木材纹理清晰，做工精细，似乎是一件价值不菲的家具。",
        actions: [
            { text: "尝试挪动空缺处周边的书籍", next: 'move_books', condition: () => gameState.flags.readNotebook },
            { text: "回到书桌前找找线索", next: 'start' },
            { text: "查看挂钟", next: 'check_clock' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    move_books: {
        description: "你按照笔记本“书缺一本，动则有应”的提示，双手握住空缺处两侧的书籍，轻轻向外侧挪动。书籍开始时有些阻力，但随着你逐渐用力，它们开始缓慢移动。就在这时，书架内侧发出轻微的机械转动声，右侧挂钟旁的墙面突然弹出一个暗格。暗格内放着一枚黄铜小齿轮，齿轮表面光滑，刻有精细的齿纹，在阳光下泛着金色的光芒。",
        onEnter: () => {
            if (!gameState.flags.hasBrassGear) {
                gameState.flags.shelfMoved = true;
                gameState.flags.hasBrassGear = true;
                addItem("黄铜小齿轮");
                showSaveHint("已获得：黄铜小齿轮");
                logMessage("💭 这个齿轮看起来是用来启动某种机关的，挂钟下方的卡槽应该就是它的归宿...");
            }
        },
        actions: [
            { text: "走到挂钟前，将黄铜齿轮插入下方卡槽", next: 'insert_gear', condition: () => gameState.flags.hasBrassGear },
            { text: "查看书桌右下角的地板缝隙", next: 'check_floor' },
            { text: "尝试输入大门密码（2...）", next: 'try_door_code' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    check_clock: {
        description: "你走到挂钟前，仔细观察这座古老的机械挂钟。钟面是圆形的，采用深色木材制作，指针是铜制的，牢牢停在3点15分的位置。钟摆一动不动，仿佛时间在这里凝固了。钟面下方有一个长方形的卡槽，内壁光滑，看起来刚好能嵌入某种小型零件。你注意到挂钟的做工非常精细，每个部件都打磨得很光滑。",
        actions: [
            { text: "将黄铜齿轮插入卡槽", next: 'insert_gear', condition: () => gameState.flags.hasBrassGear },
            { text: "回到书桌前", next: 'start' },
            { text: "查看书架", next: 'check_bookshelf' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    check_floor: {
        description: "你蹲下身，仔细查看地板右下角的缝隙。缝隙不大，但边缘的地板有些松动。你用手指轻轻撬开边缘的地板，发现下面有一个小空间。在这个空间里，你找到了一小片日记碎片（1/4）。碎片上写着半行模糊的字迹，似乎记录着某种往事，纸张已经有些泛黄，边缘也有些破损。你仔细辨认，上面写着：「2018年3月，我终于在商界站稳脚跟。那些曾经看不起我的人，现在都成了我棋盘上的棋子。我建立了这个密室，作为我真正的据点，表面上我是成功的商人，实际上...」",
        onEnter: () => {
            if (!gameState.flags.foundDiaryFragment) {
                gameState.flags.foundDiaryFragment = true;
                addItem("日记碎片 (1/4)");
                showSaveHint("发现隐藏道具");
                logMessage("💭 这是日记的一部分，看起来需要找到其他碎片才能了解完整的故事...");
                addClue("日记碎片1：记录了周承安在商界崛起的过程");
            }
        },
        actions: [
            { text: "站起身，继续探索房间", next: 'start' },
            { text: "返回房间中央", next: 'look_around' }
        ]
    },
    insert_gear: {
        description: "你从背包中取出黄铜小齿轮，仔细对准挂钟下方的卡槽。齿轮与卡槽完美契合，你平稳地将它插入。齿轮完全嵌入的瞬间，挂钟发出清脆的“滴答”一声，原本静止的钟摆开始缓慢摆动，指针快速旋转起来，仿佛时间突然恢复了流动。就在这时，挂钟右侧的整面墙壁开始缓缓向内收缩，露出一个幽深的地下通道入口，通道内传来微弱的光线。",
        onEnter: () => {
            gameState.flags.gearInserted = true;
            logMessage("🎉 机关被成功触发，墙壁打开了一条通往未知的通道...");
        },
        actions: [
            { text: "迈入地下通道，前往下一关", next: 'enter_archive_room' },
            { text: "最后环顾一下房间", next: 'look_around' }
        ]
    },
    try_door_code: {
        description: "你尝试在门锁上输入数字“2”，但后面几位数字你还没有头绪。大门毫无反应。看来这里并不是唯一的出口。",
        actions: [
            { text: "放弃大门，继续寻找其他出口", next: 'start' }
        ]
    },
    win: {
        description: "你迈步走进开启的地下通道，身后的书房墙面缓缓复位。通道内空气微凉，前方光线逐渐清晰。确认成功离开封闭书房，第一关圆满通关！",
        onEnter: () => {
            showSaveHint("第一关通关！");
        },
        actions: [
            { text: "继续前行，进入下一区域", next: 'enter_archive_room' }
        ]
    },
    enter_archive_room: {
        description: "你沿着地下通道缓步前行，通道两侧的墙壁上有微弱的壁灯照明。尽头是一扇虚掩的铁皮小门，门上有一些锈迹。你推开门，踏入一间密闭的档案室，空气中弥漫着纸张和灰尘的味道。身后的通道墙面瞬间闭合，发出沉闷的声响。房间内整齐地排列着四个金属文件柜，中央有一张老式办公桌，桌上放着打字机和放大镜。唯一的出路是右侧那扇带字母密码的钢板铁门。",
        onEnter: () => {
            gameState.currentLocation = "隐秘档案室";
            updateLocation();
            showSaveHint("第二关开始！");
            logMessage("💭 档案室里弥漫着陈旧纸张的味道，让人感觉这里已经很久没人来过了...");
        },
        actions: [
            { text: "🔑 用银色钥匙打开3号文件柜", next: 'open_cabinet_3', condition: () => gameState.inventory.includes("银色抽屉钥匙") },
            { text: "📂 打开2号和4号无锁文件柜", next: 'open_unlocked_cabinets' },
            { text: "📄 捡起地上的碎纸片", next: 'collect_paper_scraps' },
            { text: "📠 查看桌上的打字机和放大镜", next: 'check_desk_items' },
            { text: "🚪 查看密码铁门", next: 'check_final_door' }
        ]
    },
    open_cabinet_3: {
        description: "你用银色钥匙插入3号文件柜的锁孔，轻轻转动，锁芯发出清脆的“咔嗒”声。文件柜的门顺利打开，里面整齐地摆放着一些文件。你在里面发现了一份密封档案袋、半张印有字母的密码残片和一张写着‘周承安’的姓名条。密封档案袋上有红色的封蜡，看起来很重要。",
        onEnter: () => {
            if (!gameState.flags.openedCabinet3) {
                gameState.flags.openedCabinet3 = true;
                addItem("密封档案袋");
                addItem("密码残片");
                addItem("人员姓名条 (周承安)");
                showSaveHint("获得多项线索");
                logMessage("💭 周承安这个名字似乎很重要，可能与密码有关...");
            }
        },
        actions: [
            { text: "✉️ 打开密封档案袋", next: 'open_sealed_envelope' },
            { text: "📄 尝试拼凑碎纸片", next: 'collect_paper_scraps' },
            { text: "📂 查看其他文件柜", next: 'open_unlocked_cabinets' },
            { text: "返回档案室中央", next: 'enter_archive_room' }
        ]
    },
    open_unlocked_cabinets: {
        description: "你依次打开2号和4号无锁文件柜。2号柜里只有几张空白的白纸，没有任何有用的信息。4号柜里有一叠旧信件，信件的纸张已经泛黄，落款签名模糊不清。在信件中间，你发现了一张小纸条，上面写着：‘密码逆序，勿用正写’。这个提示看起来非常重要。",
        onEnter: () => {
            addClue("规则：密码需逆序拼写");
            logMessage("💭 密码需要逆序拼写，这可能是解开字母密码的关键...");
        },
        actions: [
            { text: "🔑 用钥匙打开3号柜", next: 'open_cabinet_3', condition: () => gameState.inventory.includes("银色抽屉钥匙") && !gameState.flags.openedCabinet3 },
            { text: "继续探索房间", next: 'enter_archive_room' }
        ]
    },
    collect_paper_scraps: {
        description: "你弯腰捡起地上散落的碎纸片，仔细观察这些碎片。它们看起来是从同一张纸上撕下来的，上面有一些模糊的字迹，但缺少关键部分，无法拼出完整信息。碎片的边缘参差不齐，似乎是被人匆忙撕毁的。看来需要从别处找到更多线索来解开这个谜团。",
        actions: [
            { text: "去文件柜里找找线索", next: 'enter_archive_room' },
            { text: "查看办公桌上的物品", next: 'check_desk_items' }
        ]
    },
    check_desk_items: {
        description: "你走到中央的老式办公桌前，桌子是深色木质的，表面有一些划痕和磨损。桌上放着一台老式打字机，键盘上的字母有些褪色，但看起来还能使用。旁边有一块破碎的放大镜，虽然镜片上有裂痕，但仍能正常放大字迹。桌子上还有一些散落的纸张和文具。",
        onEnter: () => {
            if (!gameState.inventory.includes("破碎放大镜")) {
                addItem("破碎放大镜");
                showSaveHint("获得：破碎放大镜");
                logMessage("💭 这个放大镜可能会帮助我查看一些细微的线索...");
            }
        },
        actions: [
            { text: "🔍 用放大镜查看墙上的泛黄名单", next: 'use_magnifier', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "🗄️ 打开办公桌下方的小抽屉", next: 'open_desk_drawer' },
            { text: "检查打字机", next: 'check_typewriter_2' },
            { text: "继续探索", next: 'enter_archive_room' }
        ]
    },
    check_typewriter_2: {                                
        description: "你仔细查看桌上的老式打字机，它是黑色的，带有金属按键。虽然有些年头了，但按键仍然灵活。你注意到打字机上有一张半张纸，上面有一些模糊的字迹，但无法辨认清楚。",
        actions: [
            { text: "返回查看其他物品", next: 'check_desk_items' }
        ]
    },
    open_desk_drawer: {
        description: "你拉开办公桌下方的小抽屉，抽屉滑动得有些吃力。里面没有密码线索，只有一些零散的文具和一张日记碎片(2/4)。这片碎片上的字迹比第一片清晰一些，似乎记录着某个秘密计划的细节。你仔细阅读，上面写着：「2019年6月，与黑恶势力的合作已经初见成效。他们提供资金，我提供合法的商业掩护。通过邮局的秘密渠道，我们的交易从未被发现。但我知道，这是一条不归路，一旦开始，就无法回头...」",
        onEnter: () => {
            if (!gameState.inventory.includes("日记碎片 (2/4)")) {
                addItem("日记碎片 (2/4)");
                showSaveHint("获得：日记碎片 (2/4)");
                logMessage("💭 已经找到两片日记碎片了，还需要找到另外两片...");
                addClue("日记碎片2：记录了周承安与黑恶势力的秘密合作");
            }
        },
        actions: [
            { text: "继续探索房间", next: 'enter_archive_room' },
            { text: "返回查看桌上物品", next: 'check_desk_items' }
        ]
    },
    use_magnifier: {
        description: "你用破碎的放大镜对准墙上那幅泛黄的名单，镜片虽然有裂痕，但仍然能够清晰地放大字迹。你仔细查看，发现名单上的第一个名字是：周承安。这与你从3号文件柜中找到的姓名条信息完全一致。名单上还有其他名字，但都被污渍遮盖了，无法辨认。",
        onEnter: () => {
            addClue("验证：核心姓名为‘周承安’");
            logMessage("💭 周承安这个名字再次出现，看来他确实是解开密码的关键...");
        },
        actions: [
            { text: "✉️ 打开从3号柜找到的档案袋", next: 'open_sealed_envelope', condition: () => gameState.inventory.includes("密封档案袋") },
            { text: "继续探索", next: 'enter_archive_room' }
        ]
    },
    open_sealed_envelope: {
        description: "你小心地拆开密封档案袋，撕开封蜡时发出轻微的脆响。档案袋里有一张纸条，上面用黑色墨水清晰地写着：‘富商化名：周承安，密码为姓名拼音首字母逆序’。结合之前找到的‘密码逆序，勿用正写’的提示，密码似乎已经很明显了。",
        onEnter: () => {
            addClue("核心密码提示：周承安(ZCA) -> 逆序");
            gameState.flags.finalPasswordReady = true;
            logMessage("💭 密码应该是周承安拼音首字母的逆序，也就是ACZ...");
        },
        actions: [
            { text: "🚪 前往密码铁门，输入密码", next: 'check_final_door' },
            { text: "返回档案室中央", next: 'enter_archive_room' }
        ]
    },
    check_final_door: {
        description: () => {
            if (gameState.flags.finalPasswordReady) {
                return "你走到钢板铁门前，门是厚重的钢板制成，上面有一个3位字母密码盘。密码盘的每个转盘上都刻着A-Z的字母。你准备输入你推导出的密码。";
            } else {
                return "你走到钢板铁门前，门是厚重的钢板制成，上面有一个3位字母密码盘。密码盘下刻着‘人名密语，逆序为钥’。但你还没有足够的线索来推导出密码。";
            }
        },
        actions: () => {
            if (gameState.flags.finalPasswordReady) {
                return [
                    { text: "输入密码 A, C, Z", next: 'win_level2' },
                    { text: "返回档案室中央", next: 'enter_archive_room' }
                ];
            } else {
                return [
                    { text: "回到房间继续寻找线索", next: 'enter_archive_room' }
                ];
            }
        }
    },
    win_level2: {
        description: "你依次输入A, C, Z。密码盘发出一声清脆的验证成功提示音，厚重的钢板门开始缓缓开启，发出低沉的机械声。门后露出一条昏暗的狭长走廊，走廊两侧的墙壁上有微弱的壁灯照明。你成功解开了档案室的密码，第二关圆满完成！",
        onEnter: () => {
            showSaveHint("第二关通关！");
            logMessage("🎉 你成功解开了档案室的密码，即将进入下一个挑战...");
        },
        actions: [
            { text: "迈入铁门后的狭长走廊，前往第三关", next: 'enter_monitoring_room' },
            { text: "最后环顾一下档案室", next: 'enter_archive_room' }
        ]
    },
    enter_monitoring_room: {
        description: "你推开狭长走廊尽头的虚掩铁门，踏入一间断电的监控室。身后的走廊入口瞬间闭合，发出沉闷的声响。房间内光线昏暗，只有4台监控屏幕在黑暗中闪着微弱的绿光，营造出一种紧张的氛围。房间中央有一个金属操作台，上面摆放着一些设备。唯一的出口是正前方的数字密码安全门。",
        onEnter: () => {
            gameState.currentLocation = "断电监控室";
            updateLocation();
            showSaveHint("第三关开始！");
            logMessage("💭 监控室里弥漫着紧张的氛围，屏幕的绿光在黑暗中闪烁...");
        },
        actions: [
            { text: "📻 按下应急广播按钮", next: 'listen_broadcast' },
            { text: "🖥️ 按照编号顺序查看监控屏幕 (1-2-3-4)", next: 'check_monitor_1' },
            { text: "🗄️ 查看右侧金属操作台", next: 'check_monitoring_desk' },
            { text: "🚪 查看密码安全门", next: 'check_monitoring_door' }
        ]
    },
    listen_broadcast: {
        description: "你按下应急广播按钮，广播系统发出一阵刺耳的电流声，随后传出断断续续的机械语音：'监控按序看，尾数是密码，1234依次查，漏一看全……'。语音有些失真，但仍然能够清晰地传达信息。随后广播归于沉寂，监控室又陷入了一片寂静。",
        onEnter: () => {
            gameState.flags.heardBroadcast = true;
            addClue("线索：监控需按1-2-3-4顺序查看，尾数为密码");
            logMessage("💭 广播提示监控屏幕的尾数是密码，我需要按顺序查看...");
        },
        actions: [
            { text: "🖥️ 按照1-2-3-4顺序查看屏幕", next: 'check_monitor_1' },
            { text: "继续探索", next: 'enter_monitoring_room' }
        ]
    },
    check_monitor_1: {
        description: "你走到1号监控屏幕前，屏幕上循环播放着走廊的画面。画面有些模糊，但仍然能够看清走廊的情况。屏幕右下角的时间显示在不断跳动，你注意到时间的尾数是：5。这应该是密码的第一个数字。",
        onEnter: () => {
            if (!gameState.flags.monitoringSequence.includes(1)) {
                gameState.flags.monitoringSequence.push(1);
                logMessage("💭 第一个数字是5，继续查看下一个屏幕...");
            }
        },
        actions: [
            { text: "查看2号监控屏", next: 'check_monitor_2' },
            { text: "查看其他地方", next: 'enter_monitoring_room' }
        ]
    },
    check_monitor_2: {
        description: () => {
            if (gameState.flags.monitoringSequence.includes(1)) {
                return "你走到2号监控屏幕前，屏幕上显示着档案室门口的画面。画面比1号屏幕清晰一些，你可以看到档案室的门是关闭的。屏幕右下角的时间尾数为：8。这应该是密码的第二个数字。";
            } else {
                return "你走到2号监控屏幕前，屏幕画面卡顿，只有一片绿光。看来需要先查看1号屏幕才能获取正确的画面。";
            }
        },
        onEnter: () => {
            if (gameState.flags.monitoringSequence.includes(1) && !gameState.flags.monitoringSequence.includes(2)) {
                gameState.flags.monitoringSequence.push(2);
                logMessage("💭 第二个数字是8，继续查看下一个屏幕...");
            }
        },
        actions: [
            { text: "查看3号监控屏", next: 'check_monitor_3' },
            { text: "返回重看1号", next: 'check_monitor_1' },
            { text: "返回监控室中央", next: 'enter_monitoring_room' }
        ]
    },
    check_monitor_3: {
        description: () => {
            if (gameState.flags.monitoringSequence.includes(2)) {
                return "你走到3号监控屏幕前，屏幕上显示着地下通道入口的画面。画面有些模糊，但仍然能够看清通道的入口。屏幕右下角的时间尾数为：2。这应该是密码的第三个数字。";
            } else {
                return "你走到3号监控屏幕前，屏幕上只有杂波和干扰信号。看来需要先查看2号屏幕才能获取正确的画面。";
            }
        },
        onEnter: () => {
            if (gameState.flags.monitoringSequence.includes(2) && !gameState.flags.monitoringSequence.includes(3)) {
                gameState.flags.monitoringSequence.push(3);
                logMessage("💭 第三个数字是2，继续查看最后一个屏幕...");
            }
        },
        actions: [
            { text: "查看4号监控屏", next: 'check_monitor_4' },
            { text: "返回重看2号", next: 'check_monitor_2' },
            { text: "返回监控室中央", next: 'enter_monitoring_room' }
        ]
    },
    check_monitor_4: {
        description: () => {
            if (gameState.flags.monitoringSequence.includes(3)) {
                return "你走到4号监控屏幕前，屏幕上正对着你所在的监控室，画面中你的身影略显模糊。这是最后一个监控屏幕，你注意到屏幕右下角的时间尾数为：9。这应该是密码的第四个数字。";
            } else {
                return "你走到4号监控屏幕前，屏幕漆黑一片，没有任何画面。看来需要先查看3号屏幕才能获取正确的画面。";
            }
        },
        onEnter: () => {
            if (gameState.flags.monitoringSequence.includes(3) && !gameState.flags.monitoringSequence.includes(4)) {
                gameState.flags.monitoringSequence.push(4);
                addClue("完整密码：5829");
                logMessage("💭 第四个数字是9，密码应该是5829...");
            }
        },
        actions: [
            { text: "🚪 前往密码安全门", next: 'check_monitoring_door' },
            { text: "返回重看3号", next: 'check_monitor_3' },
            { text: "返回监控室中央", next: 'enter_monitoring_room' }
        ]
    },
    check_monitoring_desk: {
        description: "你走到右侧的金属操作台前，操作台是银色的，表面有些划痕和磨损。上面摆放着一把小型手电筒和一些空白记录纸。手电筒看起来是新的，电池应该还有电。操作台上还有一些按钮和开关，但由于断电，它们都没有反应。抽屉里似乎有东西。",
        onEnter: () => {
            if (!gameState.flags.hasFlashlight) {
                gameState.flags.hasFlashlight = true;
                addItem("小型手电筒");
                showSaveHint("获得：小型手电筒");
                logMessage("💭 手电筒可能会在黑暗的地方派上用场...");
            }
        },
        actions: [
            { text: "🗄️ 打开操作台小抽屉", next: 'open_monitoring_drawer' },
            { text: "继续探索", next: 'enter_monitoring_room' }
        ]
    },
    open_monitoring_drawer: {
        description: "你拉开操作台的小抽屉，抽屉滑动得很顺畅。里面躺着一片日记碎片(3/4)，碎片上记录了富商为了隐藏重要线索刻意断开主电源的细节。你仔细阅读，上面写着：「2020年11月，警方开始调查我的商业往来。监控室记录了太多秘密，必须销毁。我切断了主电源，所有监控数据都消失了。但我知道，这只是暂时的安全，他们迟早会找到更多证据...」",
        onEnter: () => {
            if (!gameState.inventory.includes("日记碎片 (3/4)")) {
                addItem("日记碎片 (3/4)");
                showSaveHint("获得：日记碎片 (3/4)");
                logMessage("💭 已经找到三片日记碎片了，就差最后一片...");
                addClue("日记碎片3：记录了周承安故意断电销毁监控证据");
            }
        },
        actions: [
            { text: "继续探索", next: 'enter_monitoring_room' },
            { text: "返回查看操作台", next: 'check_monitoring_desk' }
        ]
    },
    check_monitoring_door: {
        description: () => {
            if (gameState.flags.monitoringSequence.length === 4) {
                return "你站在数字密码安全门前，门是厚重的金属制成，上面有一个4位数字密码滚轮。根据监控屏的尾数，你已经推导出了4位密码：5, 8, 2, 9。滚轮上的数字清晰可见，你准备输入密码。";
            } else {
                return "你站在数字密码安全门前，门是厚重的金属制成，上面有一个4位数字密码滚轮。滚轮静静等待着输入，但你还没有找到密码。密码似乎藏在监控屏幕里。";
            }
        },
        actions: () => {
            if (gameState.flags.monitoringSequence.length === 4) {
                return [
                    { text: "输入密码 5, 8, 2, 9", next: 'win_level3' },
                    { text: "返回监控室中央", next: 'enter_monitoring_room' }
                ];
            } else {
                return [
                    { text: "回去查看监控", next: 'enter_monitoring_room' }
                ];
            }
        }
    },
    win_level3: {
        description: "你输入密码 5829 后，密码滚轮发出清脆的验证声，电磁锁松开，厚重的安全门开始缓缓开启，发出低沉的机械声。门后是一个布局完全相反的房间——镜像书房。房间的一切都是颠倒的，给人一种诡异的感觉。你成功解开了监控室的密码，第三关圆满通关！",
        onEnter: () => {
            showSaveHint("第三关通关！");
            logMessage("🎉 你成功解开了监控室的密码，即将进入镜像书房...");
        },
        actions: [
            { text: "踏入镜像房间，前往第四关", next: 'enter_mirror_room' },
            { text: "最后环顾一下监控室", next: 'enter_monitoring_room' }
        ]
    },
    enter_mirror_room: {
        description: "你踏入一个和第一关布局完全镜像的房间。书桌在左，书架在右，一切都是反的。房间的布局与第一关完全对称，但给人一种诡异的感觉。头顶的广播突然响起：'想拿到真相，就要跳出固有的思维，这里的一切，都要反过来才行。'声音在房间里回荡，增添了一丝神秘的氛围。",
        onEnter: () => {
            gameState.currentLocation = "镜像书房";
            updateLocation();
            showSaveHint("第四关开始！");
            logMessage("💭 这是一个镜像房间，一切都要反过来思考...");
        },
        actions: [
            { text: "[正向] 查看笔记本", next: 'mirror_notebook_normal' },
            { text: "[反向] 翻转查看笔记本", next: 'mirror_notebook_reversed' },
            { text: "[正向] 打开上层抽屉", next: 'mirror_drawer_normal' },
            { text: "[反向] 反向拉开上层抽屉", next: 'mirror_drawer_reversed' },
            { text: "[反向] 翻转查看挂钟", next: 'mirror_clock_reversed' },
            { text: "[反向] 查看书架空缺", next: 'check_mirror_bookshelf' }
        ]
    },
    check_mirror_bookshelf: {
        description: "你走到右侧的书架前，发现它和第一关的书架是镜像的。第三层同样有一个空缺，看起来和第一关的位置对称。",
        actions: [
            { text: "[反向] 挪动书架空缺处书籍", next: 'move_mirror_bookshelf' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    mirror_notebook_normal: {
        description: "你俯身查看书桌上的笔记本，发现上面的字全是左右倒置的乱码，根本无法辨认。这印证了广播的提示：‘这里的一切都是反向的，正向查看看不到有效内容，试试选择翻转/反向操作的选项吧’。",
        actions: [
            { text: "[反向] 翻转查看笔记本", next: 'mirror_notebook_reversed' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    mirror_notebook_reversed: {
        description: "你按照广播的提示，将笔记本翻转过来。现在你看清了上面的红字：「钟停之时，镜像为钥，反序为码；书缺一本，动则有应」。这些文字清晰可见，似乎在暗示你需要找到挂钟的镜像时间作为密码，并且同样需要挪动书架上的书籍。",
        onEnter: () => {
            if (!gameState.flags.readMirrorNotebook) {
                gameState.flags.readMirrorNotebook = true;
                addClue("镜像书房线索：挂钟时间镜像反转是密码关键");
                logMessage("💭 线索提示挂钟时间的镜像反转是密码的关键...");
            }
        },
        actions: [
            { text: "[反向] 拉开上层抽屉", next: 'mirror_drawer_reversed' },
            { text: "[反向] 翻转查看挂钟", next: 'mirror_clock_reversed' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    mirror_drawer_normal: {
        description: "你尝试正向拉动抽屉，但抽屉纹丝不动。这印证了镜像房间的特性——一切都要反过来。提示：‘这里的抽屉是反向安装的，正向拉不开，试试选择反向拉开的动作选项吧’。",
        actions: [
            { text: "[反向] 反向拉开上层抽屉", next: 'mirror_drawer_reversed' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    mirror_drawer_reversed: {
        description: "你按照提示，反向拉开上层抽屉。抽屉顺利打开，里面静静躺着一把黄铜小钥匙。钥匙表面光滑，刻有精致的花纹，看起来和第一关的银色钥匙有些相似，但材质不同。",
        onEnter: () => {
            if (!gameState.flags.hasBrassKey) {
                gameState.flags.hasBrassKey = true;
                addItem("黄铜抽屉钥匙");
                showSaveHint("获得：黄铜抽屉钥匙");
                logMessage("💭 这把黄铜钥匙应该能打开下层抽屉...");
            }
        },
        actions: [
            { text: "[反向] 用黄铜钥匙打开下层抽屉", next: 'unlock_mirror_drawer', condition: () => gameState.flags.hasBrassKey },
            { text: "[反向] 翻转查看笔记本", next: 'mirror_notebook_reversed' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    unlock_mirror_drawer: {
        description: "你用黄铜钥匙反向打开下层抽屉，抽屉顺利打开。里面有一张倒置的纸条，你将它翻转过来，看到上面写着数字‘2’。这个数字应该是密码的第一个数字，与第一关的线索类似。",
        onEnter: () => {
            if (!gameState.flags.unlockedMirrorDrawer) {
                gameState.flags.unlockedMirrorDrawer = true;
                addClue("密码首位：2");
                logMessage("💭 第一个数字是2，现在需要找到挂钟的镜像时间作为剩余的密码...");
            }
        },
        actions: [
            { text: "[反向] 翻转查看挂钟", next: 'mirror_clock_reversed' },
            { text: "[反向] 挪动书架空缺处书籍", next: 'move_mirror_bookshelf' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    mirror_clock_reversed: {
        description: "你按照镜像房间的特性，将视线翻转，现在看清了挂钟的真实时间：11点07分。挂钟的指针清晰可见，时间确实是11:07。根据线索，这应该就是密码的后三位。",
        onEnter: () => {
            addClue("密码后三位：107");
            logMessage("💭 密码后三位是107，加上之前的2，完整密码应该是2107...");
        },
        actions: [
            { text: "🚪 前往大门输入密码", next: 'final_door_mirror' },
            { text: "[反向] 挪动书架空缺处书籍", next: 'move_mirror_bookshelf' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    move_mirror_bookshelf: {
        description: "你按照线索的提示，反向推动书架空缺处的书籍。书籍开始缓慢移动，书架内侧发出轻微的机械转动声。突然，一个暗格从书架中弹出，里面是最后一本日记碎片(4/4)！碎片上记录了富商设计镜像密室躲避追杀的往事，以及他隐藏的重要秘密。你仔细阅读，上面写着：「2021年8月，我设计了镜像密室作为最后的退路。如果有一天我被追杀，这里就是我的逃生通道。所有核心罪证都藏在双层保险库中，只有我知道密码。但我也知道，这些秘密终将暴露，只是时间问题...」",
        onEnter: () => {
            if (!gameState.flags.diaryComplete) {
                gameState.flags.diaryComplete = true;
                addItem("日记碎片 (4/4)");
                showSaveHint("集齐所有日记碎片！");
                addClue("日记已完整，揭示了富商的秘密");
                logMessage("🎉 你集齐了所有日记碎片，现在可以了解完整的故事了...");
                addClue("日记碎片4：记录了周承安设计镜像密室作为逃生通道");
            }
        },
        actions: [
            { text: "前往大门", next: 'final_door_mirror' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    final_door_mirror: {
        description: "你来到镜像书房的大门前，门上有一个倒置的密码盘。密码盘的数字是上下颠倒的，与房间的镜像特性一致。根据你收集的线索，完整密码是 2107。你准备输入这个密码。",
        actions: [
            { text: "输入密码 2, 1, 0, 7", next: 'win_level4' },
            { text: "返回镜像书房", next: 'enter_mirror_room' }
        ]
    },
    win_level4: {
        description: "你输入密码 2107 后，倒置的密码盘发出清脆的验证声，大门开始缓缓开启，发出低沉的机械声。门后是一间复古风格的邮局，暖黄色的灯光洒在褪色的木质地板上，空气中弥漫着淡淡的油墨和纸张的味道。你成功解开了镜像书房的谜题，第四关圆满通关！",
        onEnter: () => {
            showSaveHint("第四关通关！");
            logMessage("🎉 你成功解开了镜像书房的谜题，即将进入密语邮局...");
        },
        actions: [
            { text: "进入邮局，前往第五关", next: 'enter_post_office' },
            { text: "最后环顾一下镜像书房", next: 'enter_mirror_room' }
        ]
    },
    enter_post_office: {
        description: "你踏入一间充满复古气息的密语邮局，暖黄色的灯光温柔地洒在褪色的木质地板上，空气中弥漫着淡淡的油墨和纸张的味道。正前方是一扇厚重的混合密码门（3位字母+3位数字），门上的铜制装饰已有些氧化；左侧墙面挂着编号1-6的铜制信箱，在灯光下泛着温润的光泽，3号信箱上贴着一张褪色的标签；中央是一张老旧的木质服务柜台，上面散落着信件碎片、一台复古打字机和一瓶半满的墨水；右侧墙面挂着一幅褪色的邮局地图，角落里放着一个生锈的邮筒。身后的入口悄然闭合，你知道只有解开邮局的秘密才能继续前进。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            showSaveHint("第五关开始！");
            // 增加氛围提示
            logMessage("💭 邮局里安静得只能听到自己的呼吸声，仿佛时间在这里静止了很久...");
        },
        actions: [
            { text: "🚪 查看前方混合密码门", next: 'check_password_door' },
            { text: "📬 查看左侧编号信箱", next: 'check_mailboxes' },
            { text: "📝 检查中央柜台物品", next: 'check_counter' },
            { text: "🗺️ 查看墙上的邮局地图", next: 'check_post_office_map' }
        ]
    },
    check_post_office_map: {
        description: "你走到右侧墙面，仔细查看那张褪色的邮局地图。地图上标记着各个信箱的位置和功能，在角落的小字里你发现一行模糊的标注：「重要信件请投3号信箱」。这似乎是个重要的提示。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            addClue("地图提示：重要信件应投3号信箱");
        },
        actions: [
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    check_password_door: {
        description: "你走近密码门，门上镶嵌着一个混合密码盘，分为两部分：上半部分是3位字母转盘，下半部分是3位数字键盘。门框上刻着一行小字：「密语藏于信，数字隐于名」。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            if (!gameState.flags.checkedPasswordDoor) {
                gameState.flags.checkedPasswordDoor = true;
                addClue("密码门需要：3位字母+3位数字");
            }
        },
        actions: [
            { text: "尝试输入密码", next: 'try_password', condition: () => gameState.flags.fullPasswordReady },
            { text: "返回继续探索", next: 'enter_post_office' }
        ]
    },
    check_mailboxes: {
        description: "你走到左侧墙面前，6个铜制信箱整齐排列，编号从1到6。每个信箱都有一个小巧的锁孔。3号信箱似乎有些特别，上面贴着一张褪色的标签。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
        },
        actions: [
            { text: "🔑 用黄铜钥匙打开3号信箱", next: 'open_mailbox_3', condition: () => gameState.inventory.includes("黄铜抽屉钥匙") },
            { text: "查看3号信箱上的标签", next: 'check_mailbox_label' },
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    check_mailbox_label: {
        description: "你凑近细看3号信箱上的褪色标签，隐约能辨认出「收件人：Y.M.X」的字样，后面还有一行模糊的小字。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            addClue("3号信箱标签：收件人Y.M.X");
        },
        actions: [
            { text: "🔑 用黄铜钥匙打开3号信箱", next: 'open_mailbox_3', condition: () => gameState.inventory.includes("黄铜抽屉钥匙") },
            { text: "返回信箱区", next: 'check_mailboxes' }
        ]
    },
    open_mailbox_3: {
        description: "你拿出黄铜钥匙，插入3号信箱的锁孔，轻轻转动。信箱门弹开，里面躺着一封泛黄的信件，信封上印有邮戳日期和几个数字。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            if (!gameState.flags.openedMailbox3) {
                gameState.flags.openedMailbox3 = true;
                gameState.flags.hasLetter = true;
                addItem("泛黄信件");
                showSaveHint("获得：泛黄信件");
            }
        },
        actions: [
            { text: "✉️ 打开信件阅读", next: 'read_letter' },
            { text: "继续查看其他信箱", next: 'check_other_mailboxes' },
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    check_other_mailboxes: {
        description: "你依次检查其他信箱，但都锁着，无法打开。只有3号信箱里有东西。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
        },
        actions: [
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    read_letter: {
        description: "你拆开泛黄的信件，信纸上的字迹工整但有些褪色。信件内容是一段密语：「月明心照，夜深人静，寄语远方，思念无尽。」每句首字连起来是「月夜寄思」，落款处有三个数字：7、4、1。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            addClue("信件密语：月明心照、夜深人静、寄语远方、思念无尽");
            addClue("首字连读：月夜寄思 -> YMX");
            addClue("落款数字：7、4、1");
            gameState.flags.letterPasswordReady = true;
            gameState.flags.numberPasswordReady = true;
        },
        actions: [
            { text: "🔍 用放大镜查看信件细节", next: 'examine_letter_detail', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "前往密码门", next: 'check_password_door' },
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    examine_letter_detail: {
        description: "你用破碎放大镜仔细查看信件，在信纸角落发现一行极小的字：「密码组合YMX741，对应出口大门」。这验证了你的推断！",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            gameState.flags.fullPasswordReady = true;
            addClue("完整密码确认：YMX741");
            showSaveHint("密码已确认！");
        },
        actions: [
            { text: "🚪 前往密码门输入密码", next: 'check_password_door' },
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    check_counter: {
        description: "柜台由深色橡木制成，表面光滑。上面放着一台老式打字机、一瓶墨水，以及几片散落的信件碎片。柜台下方有一个小抽屉。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            if (!gameState.flags.checkedCounter) {
                gameState.flags.checkedCounter = true;
            }
        },
        actions: [
            { text: "查看信件碎片", next: 'check_letter_fragments' },
            { text: "打开柜台下方的抽屉", next: 'open_counter_drawer' },
            { text: "检查打字机", next: 'check_typewriter_5' },
            { text: "返回邮局大厅", next: 'enter_post_office' }
        ]
    },
    check_letter_fragments: {
        description: "你拿起柜台上的信件碎片，碎片边缘参差不齐，似乎是从同一封信上撕下来的。碎片上有残缺的字迹，但无法拼出完整内容。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            if (!gameState.flags.hasLetterFragments) {
                gameState.flags.hasLetterFragments = true;
                addItem("信件碎片");
            }
        },
        actions: [
            { text: "🔍 用放大镜查看碎片细节", next: 'examine_fragments_detail', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "返回柜台", next: 'check_counter' }
        ]
    },
    examine_fragments_detail: {
        description: "你用放大镜仔细查看碎片，发现碎片角落有一行极小的字迹：「完整密码见3号信箱」。看来需要找到那封信。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            addClue("碎片提示：完整密码在3号信箱");
        },
        actions: [
            { text: "前往信箱区", next: 'check_mailboxes' },
            { text: "返回柜台", next: 'check_counter' }
        ]
    },
    open_counter_drawer: {
        description: "你拉开柜台下方的无锁抽屉，里面放着一枚铜制门禁徽章、一支黑色金属钢笔，以及一份日记碎片的补充说明页。说明页记录了富商通过邮局与外界秘密通信的往事。你仔细阅读，上面写着：「2022年3月，密语邮局成为我与外界联系的唯一渠道。通过特殊的编码系统，我们能够安全地传递信息，而不被警方察觉。但我知道，这个系统终会被破解，我的秘密也将暴露。黑色金属钢笔是我签署所有重要文件的工具，它见证了我的所有罪行...」",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            if (!gameState.flags.hasBadge) {
                gameState.flags.hasBadge = true;
                addItem("铜制门禁徽章");
                showSaveHint("获得：铜制门禁徽章");
            }
            if (!gameState.flags.hasPen) {
                gameState.flags.hasPen = true;
                addItem("黑色金属钢笔");
                showSaveHint("获得：黑色金属钢笔");
            }
            addClue("补充说明页：记录了密语邮局的秘密通信系统");
        },
        actions: [
            { text: "返回柜台", next: 'check_counter' }
        ]
    },
    check_typewriter_5: {
        description: "老式打字机的按键有些生锈，但似乎还能使用。你注意到键盘上有几个键被频繁使用过：Y、M、X。这或许是个提示。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
            addClue("打字机提示：Y、M、X键磨损严重");
        },
        actions: [
            { text: "返回柜台", next: 'check_counter' }
        ]
    },
    try_password: {
        description: "你站在密码门前，准备输入你推导出的6位混合密码。",
        onEnter: () => {
            gameState.currentLocation = "密语邮局";
            updateLocation();
        },
        actions: [
            { text: "输入密码 Y, M, X, 7, 4, 1", next: 'win_level5' },
            { text: "返回密码门", next: 'check_password_door' }
        ]
    },
    win_level5: {
        description: "你依次输入Y、M、X、7、4、1。密码盘发出一声清脆的验证成功提示音，厚重的木门缓缓向内敞开。门后是一间全钢构造的密闭保险库，冷白色灯光从内透出，和邮局的暖光形成强烈反差。你成功逃离密语邮局，第五关圆满通关！",
        onEnter: () => {
            showSaveHint("第五关通关！");
            logMessage("🎉 你成功解开了密语邮局的密码，即将进入富商最核心的秘密区域...");
        },
        actions: [
            { text: "走进保险库，继续探索", next: 'enter_vault' }
        ]
    },
    enter_vault: {
        description: "你迈步走进保险库，身后的密码门缓缓关闭并发出机械锁死的声响。眼前是一条长长的金属通道，两侧的应急灯散发着冷白色的光芒，通道尽头是一扇巨大的双层保险门。空气中弥漫着冰冷的金属味，你能听到远处传来的微弱机械声。这条通道是通往富商最核心秘密的必经之路，每一步都需要格外小心。",
        onEnter: () => {
            gameState.currentLocation = "双层保险库通道";
            updateLocation();
            showSaveHint("进入保险库过渡区域");
            logMessage("💭 保险库内的气氛变得紧张起来，你知道真正的挑战才刚刚开始...");
        },
        actions: [
            { text: "继续深入，开始第六关挑战", next: 'enter_level6' }
        ]
    },
    enter_level6: {
        description: "你踏入全钢构造的双层保险库，冷白色应急灯在头顶忽明忽暗，投射出斑驳的光影，空气中充斥着冰冷的金属味和淡淡的机油气息。正前方是一扇巨大的双层钢制保险门，门上贴着醒目的红色提示条：「先通电，再验徽，后开锁，终输码，顺序乱则锁死」；左侧是一个厚重的应急电箱，表面布满了灰尘和划痕；右侧是一个不锈钢金属置物台，上面摆放着一些工具和设备。身后的入口已彻底封死，金属门发出沉闷的关闭声，你感到一种压迫感从四面袭来。这里是富商最核心的秘密所在地，每一步都必须小心翼翼。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            showSaveHint("第六关开始！");
            // 增加紧张氛围
            logMessage("💭 保险库内安静得可怕，只有应急灯的电流声在耳边嗡嗡作响...");
        },
        actions: [
            { text: "🚪 查看双层保险门", next: 'check_vault_door' },
            { text: "⚡ 检查左侧应急电箱", next: 'check_emergency_box' },
            { text: "🗄️ 查看右侧金属置物台", next: 'check_metal_shelf' },
            { text: "📋 整合日记碎片获取密码", next: 'assemble_diary_password' }
        ]
    },
    check_vault_door: {
        description: () => {
            if (!gameState.flags.powerOn) {
                return "双层保险门紧闭不通，门上没有任何灯光，显然是断电状态。门上提示条写着：「先通电，再验徽，后开锁，终输码」。";
            } else if (!gameState.flags.badgeVerified) {
                return "应急电源已启动，保险门上层的复合验证区亮起微弱的红光。上层设有铜制门禁徽章插槽和黄铜钥匙孔，下层是6位数字密码盘。";
            } else if (!gameState.flags.keyUnlocked) {
                return "徽章验证通过，钥匙孔已解除锁死状态。你需要用钥匙打开第一层机械锁。";
            } else {
                return "第一层机械锁已解开，密码盘完全激活，可以输入6位数字密码了。";
            }
        },
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
        },
        actions: () => {
            if (!gameState.flags.powerOn) {
                return [
                    { text: "前往应急电箱通电", next: 'check_emergency_box' },
                    { text: "返回", next: 'enter_level6' }
                ];
            } else if (!gameState.flags.badgeVerified) {
                const hasBadge = gameState.inventory.includes("铜制门禁徽章");
                return [
                    { text: hasBadge ? "🔷 插入铜制门禁徽章" : "🔷 需要铜制门禁徽章", next: 'insert_badge', condition: () => hasBadge },
                    { text: "返回", next: 'enter_level6' }
                ];
            } else if (!gameState.flags.keyUnlocked) {
                const hasKey = gameState.inventory.includes("黄铜抽屉钥匙");
                return [
                    { text: hasKey ? "🔑 插入黄铜抽屉钥匙" : "🔑 需要黄铜抽屉钥匙", next: 'insert_key', condition: () => hasKey },
                    { text: "返回", next: 'enter_level6' }
                ];
            } else {
                return [
                    { text: "🔢 输入6位数字密码", next: 'enter_vault_password', condition: () => gameState.flags.vaultPasswordReady },
                    { text: "返回整合日记碎片", next: 'assemble_diary_password' }
                ];
            }
        }
    },
    check_emergency_box: {
        description: () => {
            if (!gameState.flags.powerOn) {
                return "应急电箱箱门紧闭，表面布满了灰尘和划痕，显示出长时间未被使用的痕迹。电箱上方有一个齿轮卡槽，卡槽尺寸与你之前获得的黄铜齿轮完全匹配。电箱总闸处于断开状态，旁边贴着一张警告标签：「非专业人员请勿操作」。";
            } else {
                return "应急电源已启动，电箱内传来稳定的电流嗡鸣声。保险门的供电系统已恢复，电箱上的指示灯发出绿色的光芒，显示系统运行正常。";
            }
        },
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
        },
        actions: () => {
            if (!gameState.flags.powerOn) {
                const hasGear = gameState.inventory.includes("黄铜小齿轮");
                return [
                    { text: hasGear ? "⚙️ 插入黄铜小齿轮启动电源" : "⚙️ 需要黄铜小齿轮", next: 'activate_power', condition: () => hasGear },
                    { text: "仔细检查电箱细节", next: 'examine_emergency_box' },
                    { text: "返回", next: 'enter_level6' }
                ];
            } else {
                return [
                    { text: "前往保险门", next: 'check_vault_door' },
                    { text: "返回", next: 'enter_level6' }
                ];
            }
        }
    },
    examine_emergency_box: {
        description: "你仔细检查应急电箱的细节，发现电箱上有一些模糊的刻痕，似乎是之前有人尝试操作时留下的。在电箱的角落，你看到一行小字：「齿轮顺时针旋转三圈」。这可能是启动电源的关键提示。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            addClue("电箱提示：齿轮需顺时针旋转三圈");
        },
        actions: [
            { text: "返回电箱", next: 'check_emergency_box' }
        ]
    },
    activate_power: {
        description: "你将黄铜小齿轮对准电箱上的卡槽，平稳插入并顺时针转动。齿轮咬合的瞬间，电箱内传来嗡嗡的电流启动声，应急灯亮度骤然提升，保险门上层的复合验证区亮起微弱的红光。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            gameState.flags.powerOn = true;
            showSaveHint("应急电源已启动！");
        },
        actions: [
            { text: "前往保险门进行验证", next: 'check_vault_door' }
        ]
    },
    insert_badge: {
        description: "你将铜制门禁徽章对准保险门上层的插槽，轻轻推入。徽章完全嵌入的瞬间，验证区发出滴的一声轻响，红光转为柔和的绿光，钥匙孔同步解除机械锁死状态。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            gameState.flags.badgeVerified = true;
            showSaveHint("徽章验证成功！");
        },
        actions: [
            { text: "返回保险门", next: 'check_vault_door' }
        ]
    },
    insert_key: {
        description: '你拿出黄铜抽屉钥匙，对准已解锁的钥匙孔插入并轻轻转动。锁芯发出清脆的"咔嗒"声，双层保险门的第一层机械锁彻底解开，密码盘完全激活。',
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            gameState.flags.keyUnlocked = true;
            showSaveHint("钥匙解锁成功！");
        },
        actions: [
            { text: "返回保险门", next: 'check_vault_door' }
        ]
    },
    check_metal_shelf: {
        description: "金属置物台由不锈钢制成，表面一尘不染，反射着应急灯的冷光。台面上摆放着一个专门设计的碎片整合板，板上有明显的拼接纹路，显然是为全套日记碎片量身定制的。台下有一个无锁抽屉，旁边放着一些应急工具，包括手电筒、螺丝刀和绝缘胶带。置物台的角落还放着一个小型密码提示器，上面显示着一些模糊的数字。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            if (!gameState.flags.checkedMetalShelf) {
                gameState.flags.checkedMetalShelf = true;
                if (!gameState.flags.hasPen) {
                    gameState.flags.hasPen = true;
                    addItem("黑色金属钢笔");
                    showSaveHint("获得：黑色金属钢笔");
                }
                addClue("置物台提示：整合板专为日记碎片设计");
            }
        },
        actions: [
            { text: "在整合板上拼凑日记碎片", next: 'assemble_diary_password' },
            { text: "检查台下抽屉", next: 'check_shelf_drawer' },
            { text: "查看密码提示器", next: 'check_password_hint' },
            { text: "返回", next: 'enter_level6' }
        ]
    },
    check_password_hint: {
        description: "你查看置物台上的密码提示器，上面显示着一行闪烁的文字：「顺序是关键，碎片会指引你」。这似乎是在提示你需要按照正确的顺序整合日记碎片才能获得密码。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            addClue("提示器信息：顺序是关键，碎片会指引你");
        },
        actions: [
            { text: "返回置物台", next: 'check_metal_shelf' }
        ]
    },
    check_shelf_drawer: {
        description: "抽屉里放着一些应急工具：手电筒电池、绝缘胶带、小型螺丝刀。没有什么特别的发现。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
        },
        actions: [
            { text: "返回", next: 'check_metal_shelf' }
        ]
    },
    assemble_diary_password: {
        description: () => {
            if (!gameState.flags.diaryComplete) {
                return "你需要集齐全套4片日记碎片才能拼凑完整信息。目前你还缺少部分碎片。";
            } else {
                return "你将全套4片日记碎片放在整合板上，按照边缘纹路仔细拼凑。碎片上的字迹逐渐连成完整的句子：「保险库密码：376924，切记顺序，不可错乱」";
            }
        },
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
        },
        actions: () => {
            if (!gameState.flags.diaryComplete) {
                return [
                    { text: "继续寻找日记碎片", next: 'enter_level6' }
                ];
            } else {
                const hasMagnifier = gameState.inventory.includes("破碎放大镜");
                return [
                    { text: hasMagnifier ? "🔍 用放大镜核对密码" : "🔍 需要破碎放大镜", next: 'verify_password', condition: () => hasMagnifier },
                    { text: "👀 仔细核对密码数字", next: 'verify_password_manual', condition: () => !hasMagnifier },
                    { text: "前往保险门输入密码", next: 'check_vault_door' }
                ];
            }
        }
    },
    verify_password: {
        description: "你用破碎放大镜对准整合好的日记碎片，清晰看到数字边缘的标注，确认6位密码376924完全无误。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            gameState.flags.vaultPasswordReady = true;
            addClue("保险库密码确认：376924");
            showSaveHint("密码已确认！");
        },
        actions: [
            { text: "前往保险门输入密码", next: 'check_vault_door' }
        ]
    },
    verify_password_manual: {
        description: "你仔细查看整合好的日记碎片，虽然字迹有些模糊，但凭借应急灯的亮光，你确认6位密码是376924。",
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
            gameState.flags.vaultPasswordReady = true;
            addClue("保险库密码确认：376924");
            showSaveHint("密码已确认！");
        },
        actions: [
            { text: "前往保险门输入密码", next: 'check_vault_door' }
        ]
    },
    enter_vault_password: {
        description: () => {
            if (!gameState.flags.vaultPasswordReady) {
                return "密码盘已激活，但你还没有确认正确的密码。需要先整合日记碎片确认密码。";
            }
            return "你走到激活的密码盘前，准备输入6位数字密码。";
        },
        onEnter: () => {
            gameState.currentLocation = "双层钢制保险库";
            updateLocation();
        },
        actions: () => {
            if (!gameState.flags.vaultPasswordReady) {
                return [
                    { text: "返回整合日记碎片", next: 'assemble_diary_password' }
                ];
            }
            return [
                { text: "输入密码 3, 7, 6, 9, 2, 4", next: 'win_level6' }
            ];
        }
    },
    win_level6: {
        description: "你依次输入3、7、6、9、2、4。密码盘发出滴——的长音验证成功提示，双层保险门内部的双重锁芯同步转动，厚重的钢制大门缓缓向内侧平移敞开。通道尽头透出暖白色柔光，你成功突破了富商设置的最后一道核心防线！",
        onEnter: () => {
            showSaveHint("第六关通关！");
        },
        actions: [
            { text: "走进柔光通道，前往最终关卡", next: 'enter_final_room' }
        ]
    },
    enter_final_room: {
        description: "你迈步走进敞开的双层保险门，身后的应急灯电流嗡鸣渐渐远去，通道内的暖光越来越亮。这条柔光通道直通富商藏匿的最终密室，前五关收集的所有线索、集齐的全套日记碎片，将在这里揭开富商失踪的全部真相，以及这场密室之旅的最终结局。通道尽头是一扇厚重的钢制大门，上面刻着「抉择之地」四个字...",
        onEnter: () => {
            gameState.currentLocation = "最终密室通道";
            updateLocation();
            showSaveHint("进入最终密室过渡区域");
        },
        actions: [
            { text: "推开钢制大门，进入第七关", next: 'enter_level7' }
        ]
    },
    enter_level7: {
        description: "你推开保险库厚重的钢制大门，踏入一间堆满密封档案的机密档案室。冷白色射灯照亮三大核心区域：左侧是带双层锁孔的金属机密档案柜；中央是摆放红色逃生手册的应急逃生预案台；右侧是密封红木桌，上面放着一份神秘合作协议。身后的大门已彻底锁死。",
        onEnter: () => {
            gameState.currentLocation = "机密档案室";
            updateLocation();
            showSaveHint("第七关开始！");
        },
        actions: [
            { text: "📁 查看左侧机密档案柜", next: 'check_archive_cabinet' },
            { text: "📕 查看中央应急逃生预案台", next: 'check_escape_table' },
            { text: "📜 查看右侧神秘协议桌", next: 'check_agreement_table' },
            { text: "📝 查看中间档案整理台", next: 'check_organizing_table' }
        ]
    },
    check_archive_cabinet: {
        description: "你走到左侧金属档案柜前，柜体由厚重钢板制成，带双层锁孔。柜面贴着档案标签，标注着「核心证据·绝密」。这似乎是通往真相的唯一途径。",
        onEnter: () => {
            if (!gameState.flags.checkedArchiveCabinet) {
                gameState.flags.checkedArchiveCabinet = true;
            }
        },
        actions: [
            { text: "🔑 用黄铜钥匙和徽章开启档案柜", next: 'unlock_truth_path', condition: () => gameState.inventory.includes("黄铜抽屉钥匙") && gameState.inventory.includes("铜制门禁徽章") },
            { text: "返回", next: 'enter_level7' }
        ]
    },
    unlock_truth_path: {
        description: "你拿出黄铜抽屉钥匙和铜制门禁徽章，依次插入档案柜的双层锁孔。双重验证成功后，档案柜缓缓弹开，内部存放着富商整理的全套黑恶势力证据卷宗、加密硬盘与后续核查路线图。柜侧的通道自动开启，标注着「后续核查核心区」。",
        onEnter: () => {
            gameState.flags.truthPathUnlocked = true;
            gameState.flags.endingBranchChosen = true;
            showSaveHint("完美真相线锁定！");
            addClue("选择：完美真相线 - 揭露全部黑幕");
        },
        actions: [
            { text: "走进真相专属通道", next: 'enter_truth_path' }
        ]
    },
    check_escape_table: {
        description: "你走到中央应急逃生预案台前，台上摆放着一本红色紧急逃生手册，旁侧是一扇无锁的应急通道门。手册上写着：「放弃所有证据，优先保全自身，走应急通道可快速脱离密室」。",
        onEnter: () => {
            if (!gameState.flags.checkedEscapeTable) {
                gameState.flags.checkedEscapeTable = true;
            }
        },
        actions: [
            { text: "📖 翻开逃生手册查看", next: 'read_escape_manual' },
            { text: "🚪 开启应急通道门", next: 'unlock_escape_path' },
            { text: "返回", next: 'enter_level7' }
        ]
    },
    read_escape_manual: {
        description: "你翻开红色逃生手册，里面详细标注了应急通道的路线：「此通道直达地面出口，无复杂机关，路线简短，可快速脱离危险区域」。",
        actions: [
            { text: "开启应急通道", next: 'unlock_escape_path' },
            { text: "返回", next: 'check_escape_table' }
        ]
    },
    unlock_escape_path: {
        description: "你推开应急通道门，通道内无复杂机关，路线简短，灯光昏暗但足够照明。这是通往自由的捷径，但你将放弃所有证据。",
        onEnter: () => {
            gameState.flags.escapePathUnlocked = true;
            gameState.flags.endingBranchChosen = true;
            showSaveHint("仓促逃离线锁定！");
            addClue("选择：仓促逃离线 - 只求逃生");
        },
        actions: [
            { text: "走进应急逃生通道", next: 'enter_escape_path' }
        ]
    },
    check_agreement_table: {
        description: "你走到右侧密封红木桌前，桌上放着一份未签字的神秘合作协议。协议内容为富商与黑恶势力的私下妥协约定：放弃公开核心证据，换取自身安全与密室逃生资格。协议下方有一处签字凹槽。",
        onEnter: () => {
            if (!gameState.flags.checkedAgreementTable) {
                gameState.flags.checkedAgreementTable = true;
            }
        },
        actions: [
            { text: "✒️ 用黑色金属钢笔签字", next: 'unlock_compromise_path', condition: () => gameState.inventory.includes("黑色金属钢笔") },
            { text: "返回", next: 'enter_level7' }
        ]
    },
    unlock_compromise_path: {
        description: "你拿出黑色金属钢笔，在协议上模拟签字。协议生效的瞬间，桌下的隐蔽暗门缓缓开启，通道内光线昏暗。你选择了妥协，放弃部分真相以换取安全。",
        onEnter: () => {
            gameState.flags.compromisePathUnlocked = true;
            gameState.flags.endingBranchChosen = true;
            showSaveHint("妥协隐藏线锁定！");
            addClue("选择：妥协隐藏线 - 半真半假");
        },
        actions: [
            { text: "走进隐蔽暗门", next: 'enter_compromise_path' }
        ]
    },
    check_organizing_table: {
        description: "你走到中间档案整理台前，台面宽敞，适合放置物品复盘线索。你可以在这里整理前六关收集的全套日记碎片，梳理剧情脉络。",
        onEnter: () => {
            if (!gameState.flags.checkedOrganizingTable) {
                gameState.flags.checkedOrganizingTable = true;
            }
        },
        actions: [
            { text: "📋 放置日记碎片复盘线索", next: 'review_diary_clues' },
            { text: "🔍 用放大镜查看细节", next: 'examine_archive_details', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "返回", next: 'enter_level7' }
        ]
    },
    review_diary_clues: {
        description: "你将全套4片日记碎片整齐摆放在整理台上，按照时间顺序拼凑。碎片完整还原了富商躲避黑恶势力、设计多层密室的全过程。真相已经清晰，现在你需要做出最终选择。",
        onEnter: () => {
            addClue("日记复盘：富商被迫设计密室保护证据");
        },
        actions: [
            { text: "做出最终选择", next: 'enter_level7' }
        ]
    },
    examine_archive_details: {
        description: "你用破碎放大镜仔细查看档案室边角与协议暗纹，发现隐藏小字：「真相路难行，逃生路最简，妥协路藏险，三选一，定终局」。这进一步明确了三条分支的难度与结局差异。",
        onEnter: () => {
            addClue("隐藏提示：真相路难、逃生路简、妥协路险");
        },
        actions: [
            { text: "做出选择", next: 'enter_level7' }
        ]
    },
    enter_truth_path: {
        description: "你走进真相专属通道，通道内灯光常亮，前方标注着「后续核查核心区」。你选择了最艰难的道路——揭露全部黑幕，追求完美的真相结局。第七关通关！",
        onEnter: () => {
            gameState.currentLocation = "真相线·证据核查室";
            updateLocation();
            showSaveHint("第七关通关！进入完美真相线");
        },
        actions: [
            { text: "前往第八关·证据核查室", next: 'level8_truth' }
        ]
    },
    enter_escape_path: {
        description: "你走进应急逃生通道，通道内路线简短，无复杂机关。你选择了最简单的道路——放弃证据，只求保全自身，迎接仓促逃离结局。第七关通关！",
        onEnter: () => {
            gameState.currentLocation = "逃离线·应急通道间";
            updateLocation();
            showSaveHint("第七关通关！进入仓促逃离线");
        },
        actions: [
            { text: "前往第八关·应急通道间", next: 'level8_escape' }
        ]
    },
    enter_compromise_path: {
        description: "你走进隐蔽暗门，通道内光线昏暗。你选择了中间道路——接受妥协，半真半假地逃离，迎接隐藏的结局。第七关通关！",
        onEnter: () => {
            gameState.currentLocation = "隐藏线·妥协交涉间";
            updateLocation();
            showSaveHint("第七关通关！进入妥协隐藏线");
        },
        actions: [
            { text: "前往第八关·妥协交涉间", next: 'level8_compromise' }
        ]
    },
    level8_truth: {
        description: "你踏入全金属封闭的证据核查室，冷白色专业核查灯光照亮整个房间。左侧是核验台，中央是碎片核验板和证据卷宗，右侧是双层加密证据封存舱。身后的通道已彻底闭合。这里是富商核验核心证据的专属空间。",
        onEnter: () => {
            gameState.currentLocation = "证据核查室";
            updateLocation();
            showSaveHint("第八关·完美真相线开始！");
        },
        actions: [
            { text: "⚡ 用黄铜小齿轮启动核验台电源", next: 'truth_start_power', condition: () => gameState.inventory.includes("黄铜小齿轮") && !gameState.flags.truthPowerOn },
            { text: "📋 将日记碎片放在核验板", next: 'truth_verify_fragments', condition: () => gameState.flags.truthPowerOn && !gameState.flags.truthFragmentsVerified },
            { text: "🔷 用徽章打开证据卷宗", next: 'truth_unlock_dossier', condition: () => gameState.flags.truthFragmentsVerified && !gameState.flags.truthDossierUnlocked },
            { text: "🔍 用放大镜查看核验台细节", next: 'truth_examine_details', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "查看右侧证据封存舱", next: 'truth_check_cabinet' }
        ]
    },
    truth_start_power: {
        description: "你取出黄铜齿轮插入核验台供电卡槽，设备瞬间通电，比对屏亮起，显示「等待碎片核验」。供电完成。",
        onEnter: () => {
            gameState.flags.truthPowerOn = true;
            showSaveHint("核验台电源启动！");
        },
        actions: [
            { text: "继续核验流程", next: 'level8_truth' }
        ]
    },
    truth_verify_fragments: {
        description: () => {
            if (!gameState.flags.diaryComplete) {
                return "你缺少部分日记碎片，无法完成核验。需要集齐全套4片日记碎片。";
            }
            return "你将全套4片日记碎片放在核验板上，屏幕自动比对，显示「碎片核验通过，证据链完整」。";
        },
        onEnter: () => {
            if (gameState.flags.diaryComplete) {
                gameState.flags.truthFragmentsVerified = true;
                showSaveHint("碎片核验通过！");
            }
        },
        actions: [
            { text: "继续核验流程", next: 'level8_truth' }
        ]
    },
    truth_unlock_dossier: {
        description: "你将铜制门禁徽章插入证据卷宗锁孔，锁芯转动，卷宗自动弹开。里面是富商整理的黑恶势力核心证据清单和加密硬盘。",
        onEnter: () => {
            gameState.flags.truthDossierUnlocked = true;
            addItem("加密硬盘");
            showSaveHint("证据卷宗解锁！获得加密硬盘");
        },
        actions: [
            { text: "查看证据封存舱", next: 'truth_check_cabinet' }
        ]
    },
    truth_examine_details: {
        description: "你用破碎放大镜查看核验台细节，发现隐藏的操作提示：「按顺序：供电→碎片核验→卷宗解锁→封存舱开启」。",
        onEnter: () => {
            addClue("核验提示：供电→碎片核验→卷宗解锁→封存舱开启");
        },
        actions: [
            { text: "继续操作", next: 'level8_truth' }
        ]
    },
    truth_check_cabinet: {
        description: () => {
            if (!gameState.flags.truthDossierUnlocked) {
                return "双层加密证据封存舱紧闭，需要完成前三重核验才能解锁。";
            }
            return "证据封存舱已解锁，舱门缓缓打开，露出通往第九关终局证据室的通道。";
        },
        actions: () => {
            if (!gameState.flags.truthDossierUnlocked) {
                return [
                    { text: "返回继续核验", next: 'level8_truth' }
                ];
            }
            return [
                { text: "打开封存舱，进入第九关", next: 'level9_truth' }
            ];
        }
    },
    level9_truth: {
        description: "你踏入富商打造的终极证据封存空间——终局证据室。冷蓝色加密级灯光照亮中央的终极密封舱，舱体设有三层验证区。左侧是证据传输控制台，右侧是标注「真相通道」的终极出口闸门。身后的通道已彻底闭合。",
        onEnter: () => {
            gameState.currentLocation = "终局证据室";
            updateLocation();
            showSaveHint("第九关·完美真相线开始！");
        },
        actions: [
            { text: "⚙️ 用黄铜小齿轮启动密封舱电源", next: 'l9_truth_power', condition: () => gameState.inventory.includes("黄铜小齿轮") && !gameState.flags.l9TruthPowerOn },
            { text: "🔷 用徽章激活权限验证", next: 'l9_truth_badge', condition: () => gameState.flags.l9TruthPowerOn && !gameState.flags.l9TruthBadgeVerified },
            { text: "🔑 用钥匙激活密钥", next: 'l9_truth_key', condition: () => gameState.flags.l9TruthBadgeVerified && !gameState.flags.l9TruthKeyActivated },
            { text: "📋 放置日记碎片完成密钥验证", next: 'l9_truth_seal', condition: () => gameState.flags.l9TruthKeyActivated && !gameState.flags.l9TruthSealed },
            { text: "🔍 用放大镜查看密封舱细节", next: 'l9_truth_examine', condition: () => gameState.inventory.includes("破碎放大镜") },
            { text: "查看右侧真相通道出口", next: 'l9_truth_exit' }
        ]
    },
    l9_truth_power: {
        description: "你将黄铜齿轮插入密封舱供电口，舱体瞬间通电，警报指示灯由红转黄，显示「等待权限验证」。",
        onEnter: () => {
            gameState.flags.l9TruthPowerOn = true;
            showSaveHint("密封舱电源启动！");
        },
        actions: [
            { text: "继续验证流程", next: 'level9_truth' }
        ]
    },
    l9_truth_badge: {
        description: "你将铜制门禁徽章插入权限槽，舱体发出轻响，显示「权限验证通过，等待密钥激活」。",
        onEnter: () => {
            gameState.flags.l9TruthBadgeVerified = true;
            showSaveHint("权限验证通过！");
        },
        actions: [
            { text: "继续验证流程", next: 'level9_truth' }
        ]
    },
    l9_truth_key: {
        description: "你将黄铜抽屉钥匙插入密钥激活口，转动钥匙，舱体显示「密钥激活完成，等待最终封存」。",
        onEnter: () => {
            gameState.flags.l9TruthKeyActivated = true;
            showSaveHint("密钥激活完成！");
        },
        actions: [
            { text: "进行最终封存", next: 'level9_truth' }
        ]
    },
    l9_truth_seal: {
        description: () => {
            if (!gameState.flags.diaryComplete) {
                return "你缺少部分日记碎片，无法完成密钥验证。需要集齐全套4片日记碎片。";
            }
            return "你将全套日记碎片放入密钥台，舱体自动比对，显示「证据链完整，封存验证通过」。密封舱缓缓开启，露出通往第十关的真相通道。";
        },
        onEnter: () => {
            if (gameState.flags.diaryComplete) {
                gameState.flags.l9TruthSealed = true;
                showSaveHint("证据封存完成！");
            }
        },
        actions: [
            { text: "查看真相通道出口", next: 'l9_truth_exit' }
        ]
    },
    l9_truth_examine: {
        description: "你用破碎放大镜查看密封舱细节，发现隐藏的操作提示：「按顺序：齿轮供电→徽章权限→钥匙密钥→碎片封存」。",
        onEnter: () => {
            addClue("密封舱提示：齿轮→徽章→钥匙→碎片");
        },
        actions: [
            { text: "继续操作", next: 'level9_truth' }
        ]
    },
    l9_truth_exit: {
        description: () => {
            if (!gameState.flags.l9TruthSealed) {
                return "真相通道闸门紧闭，需要完成密封舱的三重验证才能解锁。";
            }
            return "真相通道闸门已自动解锁，前方直通第十关完美真相结局。你离揭露全部真相只差最后一步！";
        },
        actions: () => {
            if (!gameState.flags.l9TruthSealed) {
                return [
                    { text: "返回完成验证", next: 'level9_truth' }
                ];
            }
            return [
                { text: "走进真相通道，前往第十关", next: 'level10_truth' }
            ];
        }
    },
    level10_truth: {
        description: "你推开第九关的终极真相闸门，踏入一条通体透亮的长通道。通道两侧墙面内置证据传输显示屏，循环播放「证据已提交、真相已曝光」的提示字样。通道尽头是全开放式玻璃出口，门外是露天广场，阳光充足、空气清新。",
        onEnter: () => {
            gameState.currentLocation = "光明真相出口";
            updateLocation();
            showSaveHint("第十关·完美真相结局开始！");
            addClue("已保存【第十关-完美真相结局-开局】进度，全系列真相线完美通关锁定");
            logMessage("旁白：漫长的密室探索终于走到终点，你没有放弃线索、没有妥协退让，从第一关的初次探索，到第九关的终极证据核验，每一步坚守都有了意义。黑恶势力的罪证已完整提交，真相不会被掩埋，你不仅成功逃离了密室，更守住了正义与真相，这是属于你的完美终局。");
        },
        actions: [
            { text: "沿着真相通道向前走，走出玻璃出口，完成完美真相结局", next: 'truth_end' }
        ]
    },
    truth_end: {
        description: "你缓步走向通道尽头的玻璃出口，伸手推开玻璃门，温暖的阳光瞬间包裹全身，耳边传来外界的鸟鸣与风声，彻底告别密闭密室的压抑。通道内置的传输设备发出「证据传输完成」的提示音，屏幕定格在「罪证已受理，真相已昭雪」的字样。你成功走出密室，迎接属于你的完美真相结局。",
        onEnter: () => {
            gameState.flags.gameCompleted = true;
            showSaveHint("《深渊密径》全10关完美真相结局达成，解锁【真相守护者】专属成就，全道具收集、全线索核验100%完成");
        },
        actions: [
            { text: "📜 查看周承安的真实身份", next: 'truth_reveal_1' },
            { text: "🔍 查看密室的设计意图", next: 'truth_reveal_2' },
            { text: "💼 查看日记碎片的秘密", next: 'truth_reveal_3' },
            { text: "⚖️ 查看你的正义之举", next: 'truth_reveal_4' },
            { text: "🌟 查看结局评价", next: 'truth_reveal_5' }
        ]
    },
    truth_reveal_1: {
        description: `【真相大白】                    
📜 周承安的真实身份：
   表面上是成功的商界精英，实则是横跨十年的黑恶组织核心成员。
   他利用密室作为秘密据点，通过邮局与外界进行非法交易联络。
   
   从2018年开始，周承安逐步渗透商界，建立合法的商业帝国作为掩护。
   他与黑恶势力合作，提供资金通道和商业掩护，换取巨额利益。
   通过密语邮局的秘密渠道，他们的交易从未被警方发现。
   但随着调查深入，周承安的罪行逐渐暴露，他选择了失踪逃避。`,
        actions: [
            { text: "⬅️ 返回", next: 'truth_end' },
            { text: "➡️ 继续查看", next: 'truth_reveal_2' }
        ]
    },
    truth_reveal_2: {
        description: `  【真相大白】                    
🔍 密室的设计意图：
   第一关的封闭书房是周承安的日常办公区，挂钟机关通往秘密档案室；
   第二关的隐秘档案室存放着他与黑恶势力的往来证据；
   第三关的断电监控室是他故意切断电源以隐藏监控记录；
   第四关的镜像书房是他为躲避追杀而设计的逃生通道；
   第五关的密语邮局是他与外界秘密通信的中转站；
   第六关的双层保险库是他存放核心罪证的终极密室。
   
   整个密室系统设计精密，每一关都有特定的功能和防护机制。
   周承安精心布置了这些机关，既保护了秘密，也为可能的逃生留了后路。
   但他没有想到，这些机关最终成为了揭露他罪行的关键线索。`,
        actions: [
            { text: "⬅️ 返回", next: 'truth_end' },
            { text: "➡️ 继续查看", next: 'truth_reveal_3' }
        ]
    },
    truth_reveal_3: {
        description: `【真相大白】                    
💼 日记碎片的秘密：
   四片日记碎片完整记录了周承安的犯罪历程——
   
   碎片1（2018年3月）：记录了周承安在商界崛起的过程。
   他如何在商界站稳脚跟，建立密室作为据点，开始他的双重生活。
   
   碎片2（2019年6月）：记录了周承安与黑恶势力的秘密合作。
   他们通过邮局的秘密渠道进行交易，从未被发现，但他知道这是一条不归路。
   
   碎片3（2020年11月）：记录了周承安故意断电销毁监控证据。
   警方开始调查时，他切断了主电源，所有监控数据都消失了。
   
   碎片4（2021年8月）：记录了周承安设计镜像密室作为逃生通道。
   他预感到秘密终将暴露，为自己准备了最后的退路，但核心罪证仍藏在保险库中。`,
        actions: [
            { text: "⬅️ 返回", next: 'truth_end' },
            { text: "➡️ 继续查看", next: 'truth_reveal_4' }
        ]
    },
    truth_reveal_4: {
        description: `  【真相大白】                    
⚖️ 你的正义之举：
   作为私家侦探，你没有选择逃避，而是坚持收集全部证据；
   你破解了周承安精心设计的重重机关，揭露了他的双重身份；
   你将所有罪证完整提交，让真相大白于天下；
   你的勇敢与坚持，让正义最终战胜了邪恶。
   
   你从第一关的封闭书房开始，一步步破解了周承安设计的所有机关。
   你收集了四片日记碎片，拼凑出了完整的犯罪历程。
   你发现了密语邮局的秘密通信渠道，找到了双层保险库的核心罪证。
   你没有选择仓促逃离，也没有选择妥协交易，而是坚持到底。
   你完成了委托人的委托，也完成了作为侦探的使命。`,
        actions: [
            { text: "⬅️ 返回", next: 'truth_end' },
            { text: "➡️ 继续查看", next: 'truth_reveal_5' }
        ]
    },
    truth_reveal_5: {
        description: ` 【真相大白】                    
🌟 结局评价：【完美真相结局】
   你不仅成功逃离了密室，更完成了作为侦探的使命；
   周承安的犯罪网络已被彻底瓦解，等待他的将是法律的严惩；
   你守护了真相，也守护了正义，这是属于你的荣耀时刻！
   
   周承安的失踪案终于真相大白，他精心设计的密室成为了揭露他罪行的关键。
   警方根据你提供的证据，成功逮捕了周承安及其同伙。
   那些被他伤害的人，终于得到了正义的伸张。
   你作为私家侦探，不仅完成了委托，更守护了社会的公平与正义。
    感谢游玩《深渊密径》，真相永不缺席！         
终局结语：坚守到底，终见光明。你用耐心与严谨解开了层层谜题，不仅找到了逃生的路，更让隐藏的罪恶无处遁形，这场密室之旅，终以正义收尾。`,
        actions: [
            { text: "⬅️ 返回", next: 'truth_end' },
            { text: "🔄 重新开始游戏", next: 'start' }
        ]
    },
    level8_escape: {
        description: "你踏入应急通道间，通道内光线昏暗，地面散落着杂物。尽头是一扇机械闸门，看起来只需要简单操作就能开启。",
        onEnter: () => {
            gameState.currentLocation = "应急通道间";
            updateLocation();
            showSaveHint("第八关·仓促逃离线开始！");
        },
        actions: [
            { text: "🧹 清理地面杂物", next: 'escape_clear_obstacles' },
            { text: "🔦 用手电筒照亮角落", next: 'escape_use_flashlight', condition: () => gameState.inventory.includes("小型手电筒") },
            { text: "� 仔细检查通道角落", next: 'escape_check_corners', condition: () => !gameState.inventory.includes("小型手电筒") },
            { text: "� 拉动尽头闸门拉手", next: 'escape_open_gate' }
        ]
    },
    escape_clear_obstacles: {
        description: "你快速清理地面杂物，通道变得畅通无阻。全程没有发现任何危险。",
        onEnter: () => {
            gameState.flags.escapeObstaclesCleared = true;
            showSaveHint("障碍清理完成！");
        },
        actions: [
            { text: "继续前进", next: 'level8_escape' }
        ]
    },
    escape_use_flashlight: {
        description: "你打开小型手电筒，照亮通道角落。确认全程安全，没有任何隐藏机关或危险。",
        onEnter: () => {
            gameState.flags.escapeLightOn = true;
            showSaveHint("通道确认安全！");
        },
        actions: [
            { text: "继续前进", next: 'level8_escape' }
        ]
    },
    escape_check_corners: {
        description: "你仔细检查通道角落，虽然光线昏暗，但凭借应急灯的微光，你确认全程安全，没有任何隐藏机关或危险。",
        onEnter: () => {
            gameState.flags.escapeLightOn = true;
            showSaveHint("通道确认安全！");
        },
        actions: [
            { text: "继续前进", next: 'level8_escape' }
        ]
    },
    escape_open_gate: {
        description: () => {
            if (!gameState.flags.escapeObstaclesCleared) {
                return "地面杂物阻挡，无法到达闸门。需要先清理障碍。";
            }
            return "你握住闸门拉手用力拉动，机械闸门顺滑向上开启，通道尽头直接连通第九关快速逃生口。";
        },
        actions: () => {
            if (!gameState.flags.escapeObstaclesCleared) {
                return [
                    { text: "返回清理障碍", next: 'level8_escape' }
                ];
            }
            return [
                { text: "穿过闸门，进入第九关", next: 'level9_escape' }
            ];
        }
    },
    level9_escape: {
        description: "你踏入预备逃生舱，空间简洁，中央是一个启动按钮，旁边是逃生预备检查清单。前方是标注「快速出口」的逃生舱门。这里没有复杂机关，只需完成简单准备即可离开。",
        onEnter: () => {
            gameState.currentLocation = "预备逃生舱";
            updateLocation();
            showSaveHint("第九关·仓促逃离线开始！");
        },
        actions: [
            { text: "📋 检查逃生预备清单", next: 'l9_escape_checklist' },
            { text: "🔦 用手电筒确认舱内安全", next: 'l9_escape_flashlight', condition: () => gameState.inventory.includes("小型手电筒") },
            { text: "� 仔细检查舱内安全", next: 'l9_escape_check_safety', condition: () => !gameState.inventory.includes("小型手电筒") },
            { text: "� 按下启动按钮", next: 'l9_escape_launch' }
        ]
    },
    l9_escape_checklist: {
        description: "你查看逃生预备清单：1.确认舱内安全 2.按下启动按钮 3.逃生舱门自动开启。流程简单明了。",
        onEnter: () => {
            addClue("逃生流程：确认安全→启动按钮→舱门开启");
        },
        actions: [
            { text: "继续准备", next: 'level9_escape' }
        ]
    },
    l9_escape_flashlight: {
        description: "你用手电筒照亮舱内角落，确认全程安全，没有任何隐藏机关或危险。",
        onEnter: () => {
            gameState.flags.l9EscapePrepDone = true;
            showSaveHint("舱内安全确认！");
        },
        actions: [
            { text: "准备启动", next: 'level9_escape' }
        ]
    },
    l9_escape_check_safety: {
        description: "你仔细检查舱内每个角落，虽然光线昏暗，但凭借应急灯的微光，你确认舱内没有隐藏机关或危险。虽然不如手电筒清晰，但足够确认安全。",
        onEnter: () => {
            gameState.flags.l9EscapePrepDone = true;
            showSaveHint("舱内安全确认！");
        },
        actions: [
            { text: "准备启动", next: 'level9_escape' }
        ]
    },
    l9_escape_launch: {
        description: () => {
            if (!gameState.flags.l9EscapePrepDone) {
                return "建议先确认舱内安全，再启动逃生程序。";
            }
            return "你按下启动按钮，逃生舱门自动开启，前方直通第十关仓促逃离结局。自由就在眼前！";
        },
        actions: () => {
            if (!gameState.flags.l9EscapePrepDone) {
                return [
                    { text: "返回确认安全", next: 'level9_escape' }
                ];
            }
            return [
                { text: "走进逃生舱门，前往第十关", next: 'level10_escape' }
            ];
        }
    },
    level10_escape: {
        description: "你推开第九关的逃生预备门，进入一条短而窄的应急通道。通道内应急黄灯照明，无任何装饰、无机关、无显示屏。尽头是一扇普通金属应急门，门外是城郊僻静小路，植被茂密。",
        onEnter: () => {
            gameState.currentLocation = "应急户外出口";
            updateLocation();
            showSaveHint("第十关·仓促逃离结局开始！");
            addClue("已保存【第十关-仓促逃离结局-开局】进度，全系列逃离线通关锁定");
            logMessage("旁白：你放弃了深入探索真相的机会，选择了最直接、最快速的逃生路线，从第七关选择应急通道开始，一路清理障碍、启动设备，没有丝毫拖沓。此刻你距离外界只有一扇门的距离，没有复杂收尾，平安离开就是最好的结果。");
        },
        actions: [
            { text: "拉开应急金属门，走出密室，完成仓促逃离结局", next: 'escape_end' }
        ]
    },
    escape_end: {
        description: "你伸手拉开应急门，门外的新鲜空气涌入，没有阳光刺眼，只有僻静小路的安静，你快步走出，身后的应急门自动关闭，彻底与密室隔绝。你没有获得真相，也没有卷入纷争，只是平安逃离了密闭空间，达成了自己最初的逃生目标。",
        onEnter: () => {
            gameState.flags.gameCompleted = true;
            showSaveHint("《深渊密径》全10关仓促逃离结局达成，解锁【极速脱身者】专属成就，速通流程100%完成");
        },
        actions: [
            { text: "🏃 查看你的选择", next: 'escape_reveal_1' },
            { text: "❓ 查看未解之谜", next: 'escape_reveal_2' },
            { text: "⚠️ 查看后果与影响", next: 'escape_reveal_3' },
            { text: "🌙 查看结局评价", next: 'escape_reveal_4' }
        ]
    },
    escape_reveal_1: {
        description: `
                  【仓促逃离结局】                  
🏃 你的选择：
   当面对真相与安全的抉择时，你选择了保全自身；
   你放弃了深入探索的机会，选择了最直接的逃生路线；
   从第七关选择应急通道开始，你一路清理障碍、启动设备，
   没有丝毫拖沓，只为尽快离开这个危险的地方。
   
   作为私家侦探，你本应该坚持寻找真相，完成委托。
   但面对未知的危险和复杂的机关，你选择了退缩。
   你没有收集到足够的证据，也没有了解周承安失踪的真正原因。
   你只是活着走出了密室，但委托人的期待和真相都被你抛在了身后。`,
        actions: [
            { text: "⬅️ 返回", next: 'escape_end' },
            { text: "➡️ 继续查看", next: 'escape_reveal_2' }
        ]
    },
    escape_reveal_2: {
        description: `
                  【仓促逃离结局】                  
❓ 未解之谜：
   周承安的真实身份依然成谜，他的犯罪网络仍在暗处运作；
   四片日记碎片记录的秘密，你永远无法得知完整内容；
   密语邮局的泛黄信件、双层保险库的核心罪证，
   这些都将成为永远的秘密，埋藏在密室深处。
   
   你永远不会知道周承安是如何在商界崛起的；
   你永远不会知道他为什么要建立这个密室系统；
   你永远不会知道他失踪的真正原因；
   你永远不会知道那些被他伤害的人的命运。
   这些秘密将随着你的离开，永远消失在黑暗中。`,
        actions: [
            { text: "⬅️ 返回", next: 'escape_end' },
            { text: "➡️ 继续查看", next: 'escape_reveal_3' }
        ]
    },
    escape_reveal_3: {
        description: `
                  【仓促逃离结局】                  
⚠️ 后果与影响：
   你平安脱身，但没有带走任何证据；
   周承安的罪行没有被揭露，他将继续逍遥法外；
   那些被他伤害的人，依然无法得到正义的伸张；
   你虽然获得了自由，但内心或许永远会有一个疑问：
   '如果我当时选择留下，结局会不会不同？'
   
   委托人对你失望透顶，你的侦探生涯可能就此终结。
   周承安的犯罪网络继续运作，更多人将受到伤害。
   警方依然无法找到周承安，案件成为悬案。
   你虽然活着，但你的良心将永远受到谴责。`,
        actions: [
            { text: "⬅️ 返回", next: 'escape_end' },
            { text: "➡️ 继续查看", next: 'escape_reveal_4' }
        ]
    },
    escape_reveal_4: {
        description: `
                  【仓促逃离结局】                  
🌙 结局评价：【仓促逃离结局】
   你成功逃离了密室，完成了最基本的生存目标；
   但你放弃了作为侦探的使命，也放弃了追寻真相的机会；
   这是一个安全的结局，但不是一个圆满的结局；
   有时候，活着本身就需要勇气，你做到了。
   
   你选择了生存，但失去了尊严和使命感。
   你保全了自己，但牺牲了正义和真相。
   这是一个懦夫的选择，虽然可以理解，但无法被原谅。
   你本可以成为英雄，但你选择了做逃兵。
       感谢游玩《深渊密径》，生存亦是选择！         
终局结语：平安离场，亦是归途。你选择了最稳妥的方式逃离密室，远离了所有纷争与秘密，得到了属于自己的平静自由。但请记住，有些秘密，一旦放弃，就再也无法找回。`,
        actions: [
            { text: "⬅️ 返回", next: 'escape_end' },
            { text: "🔄 重新开始游戏", next: 'start' }
        ]
    },
    level8_compromise: {
        description: "你踏入低调密闭的妥协交涉间，暗棕色暖光照明，房间小巧。中央是一张复古红木桌，桌上摆放着完整的妥协协议和钢笔凹槽。墙角设有隐蔽通道口。",
        onEnter: () => {
            gameState.currentLocation = "妥协交涉间";
            updateLocation();
            showSaveHint("第八关·妥协隐藏线开始！");
        },
        actions: [
            { text: "📜 阅读桌上的妥协协议", next: 'compromise_read_agreement' },
            { text: "✒️ 用钢笔放入签字凹槽", next: 'compromise_sign', condition: () => gameState.inventory.includes("黑色金属钢笔") && gameState.flags.compromiseAgreementRead },
            { text: "🚪 查看墙面隐蔽口", next: 'compromise_check_exit' }
        ]
    },
    compromise_read_agreement: {
        description: "你拿起妥协协议完整阅读。协议内容明确：放弃公开核心证据，不泄露密室与黑恶势力信息，即可获得逃生资格。阅读完毕后，签字凹槽自动亮起。",
        onEnter: () => {
            gameState.flags.compromiseAgreementRead = true;
            showSaveHint("协议阅读完成！");
            addClue("妥协协议：放弃证据，换取逃生资格");
        },
        actions: [
            { text: "准备签字确认", next: 'level8_compromise' }
        ]
    },
    compromise_sign: {
        description: "你取出黑色金属钢笔放入凹槽，协议自动完成电子确认。桌面发出轻响，墙面隐蔽口缓缓开启，露出通往第九关暗线交易室的通道。",
        onEnter: () => {
            gameState.flags.compromiseSignatureDone = true;
            gameState.flags.compromiseExitOpened = true;
            showSaveHint("协议确认完成！");
        },
        actions: [
            { text: "走进隐蔽口，进入第九关", next: 'level9_compromise' }
        ]
    },
    compromise_check_exit: {
        description: () => {
            if (!gameState.flags.compromiseExitOpened) {
                return "隐蔽口紧闭无反应。提示：「需先确认妥协协议，完成约定，出口才会开启」。";
            }
            return "隐蔽口已开启，通道通往第九关暗线交易室。";
        },
        actions: () => {
            if (!gameState.flags.compromiseExitOpened) {
                return [
                    { text: "返回确认协议", next: 'level8_compromise' }
                ];
            }
            return [
                { text: "进入第九关", next: 'level9_compromise' }
            ];
        }
    },
    level9_compromise: {
        description: "你踏入私密的暗线交割室，暖黄色小灯照明，空间小巧隐蔽。中央是深色交割台，台上放置协议封存盒和证据隐匿抽屉。墙角是隐蔽式逃生口。",
        onEnter: () => {
            gameState.currentLocation = "暗线交割室";
            updateLocation();
            showSaveHint("第九关·妥协隐藏线开始！");
        },
        actions: [
            { text: "📜 将协议放入封存盒", next: 'l9_compromise_seal', condition: () => gameState.inventory.includes("黑色金属钢笔") },
            { text: "📁 将证据放入隐匿抽屉", next: 'l9_compromise_hide' },
            { text: "🔦 用手电筒查看隐蔽出口", next: 'l9_compromise_flashlight', condition: () => gameState.inventory.includes("小型手电筒") },
            { text: "� 仔细查看隐蔽出口", next: 'l9_compromise_check_exit', condition: () => !gameState.inventory.includes("小型手电筒") },
            { text: "� 查看隐蔽逃生口", next: 'l9_compromise_exit' }
        ]
    },
    l9_compromise_seal: {
        description: "你将妥协协议放入封存盒，插入黑色金属钢笔完成最终封存。封存盒自动扣合，弹出「协议交割完成」的轻响，约定正式生效。",
        onEnter: () => {
            gameState.flags.l9CompromiseAgreementSealed = true;
            showSaveHint("协议封存完成！");
        },
        actions: [
            { text: "继续交割流程", next: 'level9_compromise' }
        ]
    },
    l9_compromise_hide: {
        description: "你将非核心证据放入隐匿抽屉，抽屉自动闭合，完成证据隐匿。你履行了妥协约定的全部要求。",
        onEnter: () => {
            gameState.flags.l9CompromiseEvidenceHidden = true;
            showSaveHint("证据隐匿完成！");
        },
        actions: [
            { text: "继续交割流程", next: 'level9_compromise' }
        ]
    },
    l9_compromise_flashlight: {
        description: "你用手电筒照亮墙面角落，隐蔽逃生口的缝隙清晰显现，确认出口位置。",
        onEnter: () => {
            addClue("隐蔽出口位置已确认");
        },
        actions: [
            { text: "继续操作", next: 'level9_compromise' }
        ]
    },
    l9_compromise_check_exit: {
        description: "你仔细查看墙面角落，虽然光线昏暗，但凭借小灯的微光，你找到了隐蔽逃生口的缝隙位置。",
        onEnter: () => {
            addClue("隐蔽出口位置已确认");
        },
        actions: [
            { text: "继续操作", next: 'level9_compromise' }
        ]
    },
    l9_compromise_exit: {
        description: () => {
            if (!gameState.flags.l9CompromiseAgreementSealed || !gameState.flags.l9CompromiseEvidenceHidden) {
                return "隐蔽逃生口紧闭。提示：「请先完成协议封存与证据隐匿，履行约定后出口自动开启」。";
            }
            return "隐蔽逃生口已自动开启，前方直通第十关妥协隐藏结局。你完成了所有约定，可以安然而退。";
        },
        actions: () => {
            if (!gameState.flags.l9CompromiseAgreementSealed || !gameState.flags.l9CompromiseEvidenceHidden) {
                return [
                    { text: "返回完成约定", next: 'level9_compromise' }
                ];
            }
            return [
                { text: "走进隐蔽逃生口，前往第十关", next: 'level10_compromise' }
            ];
        }
    },
    level10_compromise: {
        description: "你走进第九关开启的隐蔽逃生口，穿过一条昏暗曲折的隐秘通道。通道内无灯光、无标识，仅靠微弱自然光透出出口缝隙。通道尽头是一处隐蔽的城郊围墙出口，被绿植遮挡，位置偏僻不易察觉。",
        onEnter: () => {
            gameState.currentLocation = "隐秘城郊出口";
            updateLocation();
            showSaveHint("第十关·妥协隐藏结局开始！");
            addClue("已保存【第十关-妥协隐藏结局-开局】进度，全系列隐藏线通关锁定");
            logMessage("旁白：你选择了折中妥协的道路，遵守了与对方的约定，封存了核心证据，换取了这条隐秘的逃生路。你没有揭开全部真相，也没有被困密室，在博弈中找到了属于自己的出路，全程低调离场，不留任何痕迹。");
        },
        actions: [
            { text: "拨开绿植遮挡，走出隐蔽出口，完成妥协隐藏结局", next: 'compromise_end' }
        ]
    },
    compromise_end: {
        description: "你顺着通道走到尽头，轻轻拨开遮挡的绿植，走出隐蔽出口，身处城郊僻静角落，四周无人打扰，身后的通道入口彻底被绿植掩盖，再也找不到痕迹。你履行了约定，也顺利脱身，这场密室之旅以低调隐秘的方式收尾，没有圆满正义，也没有危险缠身，是独属于妥协选择的折中结局。",
        onEnter: () => {
            gameState.flags.gameCompleted = true;
            showSaveHint("《深渊密径》全10关妥协隐藏结局达成，解锁【隐秘博弈者】专属成就，隐藏流程100%完成");
        },
        actions: [
            { text: "🤝 查看你的选择", next: 'compromise_reveal_1' },
            { text: "📜 查看协议的内容", next: 'compromise_reveal_2' },
            { text: "⚖️ 查看真相与谎言的边界", next: 'compromise_reveal_3' },
            { text: "🌫️ 查看后果与影响", next: 'compromise_reveal_4' },
            { text: "🌓 查看结局评价", next: 'compromise_reveal_5' }
        ]
    },
    compromise_reveal_1: {
        description: `【妥协交易结局】                  
🤝 你的选择：
   面对真相与安全的两难抉择，你选择了第三条路——妥协；
   你用黑色金属钢笔在神秘协议上签下名字，
   承诺放弃公开核心证据，换取自身安全与逃生资格；
   这是与魔鬼的交易，但你别无选择。
   
   作为私家侦探，你本应坚持正义，揭露真相。
   但面对周承安精心设计的密室和可能的生命危险，
   你选择了保全自己，放弃了作为侦探的使命感。
   你签署了协议，成为了周承安的共谋，
   虽然你活着走出了密室，但你的灵魂已经被出卖。`,
        actions: [
            { text: "⬅️ 返回", next: 'compromise_end' },
            { text: "➡️ 继续查看", next: 'compromise_reveal_2' }
        ]
    },
    compromise_reveal_2: {
        description: `
                  【妥协交易结局】                  
📜 协议的内容：
   你同意封存周承安的核心罪证，不向外界透露密室的存在；
   作为交换，你获得了这条隐秘的逃生通道；
   双方各退一步，你保全了性命，周承安保全了秘密；
   这是一份没有赢家的协议，只有暂时的和平。
   
   这份协议是你亲手签署的卖身契。
   你放弃了揭露真相的权利，放弃了为受害者伸张正义的机会。
   你成为了周承安的帮凶，帮助他继续隐藏罪行。
   虽然你获得了自由，但你失去了作为人的尊严和良知。
   这份协议将永远成为你心中的阴影，提醒你曾经的懦弱。`,
        actions: [
            { text: "⬅️ 返回", next: 'compromise_end' },
            { text: "➡️ 继续查看", next: 'compromise_reveal_3' }
        ]
    },
    compromise_reveal_3: {
        description: `
                  【妥协交易结局】                  
⚖️ 真相与谎言的边界：
   你知道周承安是黑恶组织成员，但选择了沉默；
   你保留了部分日记碎片，但永远无法拼凑完整真相；
   密语邮局的泛黄信件、双层保险库的罪证，
   这些都将被永远封存，成为历史的尘埃。
   
   你站在真相与谎言的边界上，选择了谎言。
   你知道周承安的罪行，但你选择了保护他而不是揭露他。
   你知道那些受害者还在等待正义，但你选择了无视他们的痛苦。
   你选择了沉默，成为了罪恶的帮凶。
   你的沉默不是金，而是对正义的背叛。`,
        actions: [
            { text: "⬅️ 返回", next: 'compromise_end' },
            { text: "➡️ 继续查看", next: 'compromise_reveal_4' }
        ]
    },
    compromise_reveal_4: {
        description: `
                  【妥协交易结局】                  
🌫️ 后果与影响：
   你平安脱身，但背负着沉重的秘密；
   周承安的罪行没有被完全揭露，他将继续在暗处活动；
   你或许会在深夜惊醒，想起那些被你放弃的证据；
   但你也告诉自己：活着，才有希望。
   
   你的妥协让周承安得以继续逍遥法外。
   他的犯罪网络继续运作，更多人将受到伤害。
   那些本可以得救的人，因为你的沉默而陷入绝望。
   你的良心将永远受到谴责，你的灵魂将永远无法安宁。
   你虽然活着，但你已经死了——死在良知的审判中。`,
        actions: [
            { text: "⬅️ 返回", next: 'compromise_end' },
            { text: "➡️ 继续查看", next: 'compromise_reveal_5' }
        ]
    },
    compromise_reveal_5: {
        description: `
                  【妥协交易结局】                  
🌓 结局评价：【妥协交易结局】
   你在真相与生存之间找到了平衡点；
   这不是最正义的结局，也不是最安全的结局；
   但你用自己的方式，在这场博弈中全身而退；
   有时候，妥协不是懦弱，而是另一种智慧。
   
   但这真的是智慧吗？还是只是懦弱的借口？
   你选择了生存，但失去了尊严和良知。
   你选择了妥协，但成为了罪恶的帮凶。
   这不是智慧，这是背叛——对正义的背叛，对良知的背叛。
   你本可以成为英雄，但你选择了做懦夫。
       感谢游玩《深渊密径》，博弈亦是生存！         
终局结语：择路而行，低调脱身。你在真相与脱身之间做出了自己的选择，遵守约定，全身而退，迎来了属于你的隐秘终局。但请记住，有些选择，一旦做出，就再也无法挽回。你的灵魂将永远背负着这份沉重的秘密。`,
        actions: [
            { text: "⬅️ 返回", next: 'compromise_end' },
            { text: "🔄 重新开始游戏", next: 'start' }
        ]
    }
};

function updateUI() {
    const scene = scenes[gameState.currentScene];
    const narrativeEl = document.getElementById('narrative-text');
    const actionsEl = document.getElementById('actions-list');
    
    // 随机显示环境氛围信息
    if (Math.random() > 0.7 && gameState.currentScene !== 'win' && !gameState.flags.gameCompleted) {
        const msg = atmosphericMessages[Math.floor(Math.random() * atmosphericMessages.length)];
        logMessage(`💭 ${msg}`);
    }

    if (gameState.currentLocation === "镜像书房") {
        narrativeEl.classList.add('mirrored');
    } else {
        narrativeEl.classList.remove('mirrored');
    }

    const description = typeof scene.description === 'function' ? scene.description() : scene.description;
    narrativeEl.innerHTML = description;
    narrativeEl.classList.remove('fade-in');
    void narrativeEl.offsetWidth; // 触发重绘
    narrativeEl.classList.add('fade-in');

    // 更新动作按钮
    actionsEl.innerHTML = '';
    let actions = typeof scene.actions === 'function' ? scene.actions() : scene.actions;
    
    // 按照原始顺序显示动作按钮，不进行随机排序
    actions.forEach(action => {
        if (!action.condition || action.condition()) {
            const btn = document.createElement('button');
            btn.className = 'action-btn';
            btn.textContent = action.text;
            btn.style.position = 'relative';
            btn.style.zIndex = '10';
            btn.style.cursor = 'pointer';
            btn.style.userSelect = 'none';
            
            // 使用闭包保存当前action的值
            (function(currentAction) {
                // 立即执行的点击处理
                btn.onclick = function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    const actionText = this.textContent;
                    logMessage(`你选择了：${actionText}`);
                    // 直接执行场景切换，不使用setTimeout
                    changeScene(currentAction.next);
                };
            })(action);
            
            // 添加鼠标按下效果
            btn.onmousedown = function() {
                this.style.transform = 'scale(0.95)';
                this.style.background = 'var(--btn-hover)';
            };
            
            // 添加鼠标释放效果
            btn.onmouseup = function() {
                this.style.transform = 'scale(1)';
            };
            
            actionsEl.appendChild(btn);
        }
    });

    // 更新背包和线索
    updateSidebar();
}

function changeScene(sceneId) {
    gameState.currentScene = sceneId;
    const scene = scenes[sceneId];
    if (scene.onEnter) scene.onEnter();
    updateUI();
    saveGame();
}

function addItem(name) {
    if (!gameState.inventory.includes(name)) {
        gameState.inventory.push(name);
        logMessage(`获得道具：${name}`);
        showNotification(`获得道具：${name}`, 'item');
    }
}

function addClue(text) {
    if (!gameState.clues.includes(text)) {
        gameState.clues.push(text);
        logMessage(`发现线索：${text}`);
        showNotification(`发现线索：${text}`, 'clue');
    }
}

function updateSidebar() {
    const itemList = document.getElementById('item-list');
    const clueList = document.getElementById('clue-list');
    
    itemList.innerHTML = gameState.inventory.map(item => `<li>📦 ${item}</li>`).join('');
    clueList.innerHTML = gameState.clues.map(clue => `<li>🔍 ${clue}</li>`).join('');
}

function updateLocation() {
    document.getElementById('location').textContent = `当前位置：${gameState.currentLocation}`;
}

function logMessage(msg) {
    const log = document.getElementById('message-log');
    const entry = document.createElement('div');
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    log.prepend(entry);
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    
    // 移除之前的类型类
    notification.classList.remove('item-notification', 'clue-notification');
    
    // 根据类型添加对应的类
    if (type === 'item') {
        notification.classList.add('item-notification');
    } else if (type === 'clue') {
        notification.classList.add('clue-notification');
    }
    
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3500); // 延长到3.5秒
}

function showSaveHint(text) {
    const hint = document.getElementById('save-hint');
    hint.textContent = text || "进度已保存";
    hint.style.opacity = 1;
    setTimeout(() => {
        hint.style.opacity = 0;
    }, 2000);
}

function saveGame() {
    localStorage.setItem('deep_abyss_save', JSON.stringify(gameState));
    showSaveHint();
}

function loadGame() {
    const saved = localStorage.getItem('deep_abyss_save');
    if (saved) {
        const parsed = JSON.parse(saved);
        // 恢复进度
        Object.assign(gameState, parsed);
    }
}

function resetGame() {
    if (confirm("确定要重新开始游戏吗？所有进度将丢失。")) {
        localStorage.removeItem('deep_abyss_save');
        location.reload();
    }
}

// 初始化
window.onload = () => {
    document.getElementById('reset-btn').onclick = resetGame;
    loadGame();
    updateUI();
};
