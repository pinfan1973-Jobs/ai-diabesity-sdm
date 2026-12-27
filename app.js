// 預設資料（離線/直接雙擊 index.html 開啟時的同步 fallback）
// 已同步自 Gemini NotebookLM「AI Diabesity SDM」（2026-12-27）
// 部署在伺服器（如 GitHub Pages）時，會優先讀取 data/*.json
const DEFAULT_DATA = {
  drugs: [
    {
      id: "mounjaro",
      name: "猛健樂（Mounjaro）｜Tirzepatide",
      shortName: "猛健樂（雙重腸泌素週針）",
      category: "針劑",
      route: "weekly_injection",
      routeLabel: "每週固定 1 次皮下注射（筆針，需冷藏）",
      glycemicEffect: "極強（SURPASS-2 降糖優於 Semaglutide 1.0 mg）",
      glycemicScore: 5,
      weightLossEffect: "T2D 平均 11.5%～15.7%（非糖尿病可達 15%～22%+）",
      weightLossScore: 5,
      cardioRenal: "強力消除內臟脂肪、縮腰圍、降三酸甘油酯與收縮壓，改善脂肪肝",
      costLevel: "self_pay",
      costLabel: "自費考量（校正純藥費約 NT$ 4,000～8,000／月；半劑量含看診約 4,000～9,000／月）",
      hypoRisk: "低（單獨使用時；併用胰島素／SU 需調降原藥）",
      commonSideEffects: ["初期食慾大幅抑制、噁心", "嘔吐、腹脹、胃酸逆流", "腹瀉或便秘"],
      cautions: [
        "MTC 個人／家族史、MEN 2、懷孕／哺乳禁用",
        "胰臟炎病史或重度胃輕癱須審慎評估",
        "手術／無痛胃鏡麻醉前須依指引提前停藥防吸入性肺炎",
        "突發無痛性視力惡化（罕見 NAION 警訊）須立即就醫"
      ],
      suitableFor: ["追求最高幅度減重與強力控糖", "內臟脂肪堆積、腰圍大或高三酸甘油酯", "可接受每週 1 次注射"],
      summary: "結合 GIP＋GLP-1 雙機轉的每週針劑，在控糖、減重與消除深層內臟脂肪上表現最強；建議搭配足量蛋白質與肌力訓練防肌少症。"
    },
    {
      id: "wegovy",
      name: "週纖達（Wegovy）｜Semaglutide 2.4 mg",
      shortName: "週纖達（GLP-1 週針）",
      category: "針劑",
      route: "weekly_injection",
      routeLabel: "每週固定 1 次皮下注射（筆針，需冷藏）",
      glycemicEffect: "強（平穩血糖、減少升糖素）",
      glycemicScore: 4,
      weightLossEffect: "T2D 平均 9.6%～10.6%（非糖尿病約 15%～17%）",
      weightLossScore: 4,
      cardioRenal: "SELECT 證實降低 20% 重大心血管事件（MACE）；改善脂肪肝炎（MASH）與慢性發炎",
      costLevel: "self_pay",
      costLabel: "自費體重管理適應症（校正純藥費約 NT$ 2,000～4,000／月；半劑量含看診約 3,000～5,000／月）",
      hypoRisk: "低（單獨使用時；併用胰島素／SU 需調降原藥）",
      commonSideEffects: ["初期噁心、嘔吐", "胃酸逆流、打嗝", "腹瀉或便秘"],
      cautions: [
        "MTC 個人／家族史、MEN 2、懷孕／備孕（停藥至少 2 個月）及哺乳禁用",
        "胰臟炎病史或重度胃輕癱須審慎評估",
        "手術／無痛胃鏡麻醉前須依指引提前停藥防吸入性肺炎",
        "突發無痛性視力惡化（罕見 NAION 警訊）須立即就醫"
      ],
      suitableFor: ["重視心血管保護、脂肪肝（MASH）或慢性發炎", "可接受每週 1 次注射", "輪班／作息不固定族群"],
      summary: "每週一針且擁有最完整心血管保護、全身抗發炎與改善脂肪肝炎大型實證的高劑量 GLP-1 針劑。"
    },
    {
      id: "rybelsus",
      name: "瑞倍適（Rybelsus）｜口服 Semaglutide",
      shortName: "瑞倍適（口服 GLP-1）",
      category: "口服",
      route: "oral",
      routeLabel: "每日早晨空腹口服 1 次（配 <120cc 白開水，乾等滿 30 分鐘）",
      glycemicEffect: "強（14 mg 單藥 26 週 HbA1c 降約 1.4%）",
      glycemicScore: 4,
      weightLossEffect: "T2D 平均 4.0%～5.7%（約 3.6～5.1 公斤）",
      weightLossScore: 3,
      cardioRenal: "具備基礎心血管安全性",
      costLevel: "mixed",
      costLabel: "自費純藥費約 NT$ 2,500～5,500／月（中低劑量含看診約 3,500～6,000／月）",
      hypoRisk: "低（單獨使用時）",
      commonSideEffects: ["初期輕至中度噁心", "食慾過低、胃脹氣", "便秘或輕微腹瀉"],
      cautions: [
        "吸收條件嚴格：未空腹、配水過多或未等滿 30 分鐘會大幅降低藥效",
        "MTC、MEN 2、懷孕／哺乳禁用；胰臟炎或重度胃輕癱須評估",
        "留意罕見 NAION 突發視力惡化警訊"
      ],
      suitableFor: ["極度抗拒打針、偏好口服", "早晨生活作息極規律（能空腹等 30 分鐘）", "溫和控糖與減重目標"],
      summary: "免打針的口服腸泌素入門選擇，適合能嚴格遵守晨間空腹等 30 分鐘規律作息的族群。"
    },
    {
      id: "ozempic",
      name: "胰妥讚（Ozempic）｜Semaglutide（控糖針）",
      shortName: "胰妥讚（糖尿病週針）",
      category: "針劑",
      route: "weekly_injection",
      routeLabel: "每週固定 1 次皮下注射（0.25 mg 起逐步調升至 1 mg）",
      glycemicEffect: "強（台灣核准用於第二型糖尿病治療）",
      glycemicScore: 4,
      weightLossEffect: "具顯著減重附帶效益（惟非台灣核准之單純減重專用藥）",
      weightLossScore: 4,
      cardioRenal: "台灣核准仿單包含糖尿病相關心血管及腎臟風險降低用途",
      costLevel: "nhi",
      costLabel: "符合條件之第二型糖尿病可評估健保給付；單純減重屬仿單外自費使用（Off-label）",
      hypoRisk: "低（併用胰島素／SU 類須防低血糖）",
      commonSideEffects: ["噁心、嘔吐、腹脹", "腹瀉或便秘", "食慾下降"],
      cautions: [
        "台灣核准適應症為第二型糖尿病；用於非糖尿病減重屬 Off-label use（可能影響藥害救濟審查）",
        "留意膽囊疾病、脫水急性腎損傷、胰臟炎、視網膜病變與罕見 NAION 警訊",
        "不可自行加量或縮短施打間隔"
      ],
      suitableFor: ["符合適應症之第二型糖尿病患者", "合併肥胖且具心腎風險、希望評估健保給付者"],
      summary: "台灣核准用於第二型糖尿病控糖與降低心腎風險的每週 GLP-1 針劑；若用於單純減重屬仿單外使用，須充分知情同意。"
    },
    {
      id: "saxenda",
      name: "善纖達（Saxenda）｜Liraglutide（每日針）",
      shortName: "善纖達（每日 GLP-1 針）",
      category: "針劑",
      route: "daily_injection",
      routeLabel: "每日固定 1 次皮下注射（筆型旋鈕可 0.6～3.0 mg 彈性微調）",
      glycemicEffect: "穩定控糖（經典 GLP-1 促效劑）",
      glycemicScore: 3,
      weightLossEffect: "平均約 5%～8%",
      weightLossScore: 3,
      cardioRenal: "具心血管保護（LEADER）與改善脂肪肝／發炎（LEAN）實證",
      costLevel: "self_pay",
      costLabel: "自費減重適應症（約 NT$ 6,000～12,000／月，視劑量支數而定）",
      hypoRisk: "低（單獨使用時）",
      commonSideEffects: ["初期噁心、反胃、胃飽脹", "便秘、腹瀉", "打嗝有異味（可每日退格微調減緩）"],
      cautions: [
        "需每日施打、外出須攜帶針頭與酒精棉片",
        "禁忌症同 GLP-1 類（MTC、MEN 2、胰臟炎病史、懷孕／哺乳）及 NAION 警訊"
      ],
      suitableFor: ["腸胃極為敏感、希望每天彈性微調劑量", "重視長期心血管與脂肪肝實證"],
      summary: "臨床歷史悠久、可每日彈性微調劑量來減輕腸胃不適的經典 GLP-1 針劑。"
    },
    {
      id: "sglt2i",
      name: "排糖藥（SGLT2 抑制劑／SGLT2i）",
      shortName: "SGLT2 排糖藥（健保口服）",
      category: "口服",
      route: "oral",
      routeLabel: "每日 1 次口服錠劑",
      glycemicEffect: "中強（常規口服降血糖藥）",
      glycemicScore: 3,
      weightLossEffect: "溫和至中等，平均約 3%～5%",
      weightLossScore: 2,
      cardioRenal: "具明確保護心臟（心衰竭）與保護腎臟（慢性腎病／蛋白尿）多重效益",
      costLevel: "nhi",
      costLabel: "多數符合健保給付條件（純健保 0 元自費減重方案核心）",
      hypoRisk: "低（單獨使用時）",
      commonSideEffects: ["泌尿生殖道感染", "排尿量增加"],
      cautions: [
        "需留意適量喝水與清潔，降低泌尿生殖道感染風險",
        "生病發燒、嚴重食慾不振或手術前後需先詢問醫師是否暫停"
      ],
      suitableFor: ["排斥打針、預算有限（優先健保給付）", "合併心衰竭或慢性腎臟病", "期待溫和減重與護心腎"],
      summary: "具健保給付、0 元自費負擔且兼顧護心腎與溫和減重（約 3%～5%）的親民口服降糖藥。"
    },
    {
      id: "insulin-frc",
      name: "基礎胰島素／胰島素＋腸泌素複方（Xultophy／Soliqua）",
      shortName: "基礎胰島素／雙效複方針",
      category: "針劑",
      route: "daily_injection",
      routeLabel: "皮下注射（筆型針劑）",
      glycemicEffect: "強效且直接（降糖無天花板，穩固空腹與飯後血糖）",
      glycemicScore: 5,
      weightLossEffect: "單用胰島素體重持平或微增；複方（FRC）可藉腸泌素抵消增重顧慮",
      weightLossScore: 2,
      cardioRenal: "迅速解除高血糖毒性，保護全身血管",
      costLevel: "nhi",
      costLabel: "基礎胰島素健保給付明確普遍",
      hypoRisk: "中（需定時進食並留意低血糖；併用減重飲食時須動態調降劑量）",
      commonSideEffects: ["注射局部反應", "低血糖（心悸、手抖、冒冷汗）", "複方需兼顧 GLP-1 腸胃反應"],
      cautions: [
        "劑量調整需細緻並配合定時進食",
        "複方（Xultophy／Soliqua）同受 GLP-1 類禁忌與 NAION 警訊規範"
      ],
      suitableFor: ["嚴重高血糖（如 HbA1c > 10%～11%、口渴多尿、快速消瘦）", "嚴重胃輕癱或胰臟炎病史無法使用單一腸泌素", "空腹血糖高但擔心打胰島素變胖者（可討論複方）"],
      summary: "不可或缺的血糖救援底座；與腸泌素並非二選一，複方更能兼顧穩固空腹血糖與控制食慾。"
    },
    {
      id: "xenical",
      name: "羅氏鮮（Xenical®／Orlistat，油脂吸收抑制劑）",
      shortName: "羅氏鮮（口服排油）",
      category: "口服",
      route: "oral",
      routeLabel: "口服錠劑",
      glycemicEffect: "非降糖藥物",
      glycemicScore: 1,
      weightLossEffect: "溫和至中等，約 3%～5%",
      weightLossScore: 2,
      cardioRenal: "筆記本未提及額外心腎效益",
      costLevel: "mixed",
      costLabel: "純自費減重口服藥，費用中等",
      hypoRisk: "極低",
      commonSideEffects: ["油脂便", "排氣頻率增加"],
      cautions: ["停藥後若未建立良好飲食習慣，容易逐漸回到原點"],
      suitableFor: ["排斥打針", "減重目標期待溫和且預算有限者"],
      summary: "透過抑制腸胃道油脂吸收達到溫和減重的傳統口服藥，須留意油脂便副作用。"
    }
  ],
  personas: [
    {
      id: "sales",
      label: "外勤業務／常跑客戶應酬",
      pain: "常在外面跑客戶、飯局多，不便隨身帶冷藏針劑與針具",
      recommendedDrugId: "rybelsus",
      reason: "口服免帶針具與保冷袋，隱蔽性與便利度高，能自然減少應酬大吃大喝",
      tip: "早上起床第一件事就要先空腹吞藥，等滿 30 分鐘後再去買早餐或喝咖啡，避免因趕著出門拜訪客戶而影響藥物吸收。"
    },
    {
      id: "driver",
      label: "長途司機／常在外面開車",
      pain: "作息日夜顛倒、超商便當居多，怕低血糖頭暈且不便帶藥上車",
      recommendedDrugId: "mounjaro",
      reason: "一週只需休假在家打一次，不怕車內高溫破壞藥性，且消內臟脂肪與降三酸甘油酯最強",
      tip: "初期食慾會大幅下降，車上需常備茶葉蛋、豆漿等優質蛋白，避免長途駕駛整天不吃造成體力虛脫。"
    },
    {
      id: "homemaker",
      label: "全職家庭主婦／備餐家長",
      pain: "常做全家三餐、容易順手吃剩菜或開冰箱，合併脂肪肝風險",
      recommendedDrugId: "wegovy",
      reason: "護肝消炎實證最充足，能提升飽足感並自然阻斷順手撿菜尾與吃零食的習慣",
      tip: "趁著一年藥效期，將全家菜單同步微調為「少油炸、多蔬菜原型食物」，順便重塑家庭健康飲食習慣。"
    },
    {
      id: "shift_worker",
      label: "輪三班護理師／輪班技術員",
      pain: "沒有固定早晨起床時間，極難落實早起空腹等 30 分鐘規定",
      recommendedDrugId: "wegovy",
      reason: "固定休假日每週打一次，不受日夜班別切換干擾，免除早晨空腹等待困擾",
      tip: "大夜班下班若胃口被壓制，不要直接空腹入睡，應先補充足量水分與少許蛋白質，預防排便不順。"
    },
    {
      id: "executive",
      label: "高階主管／頻繁出差",
      pain: "壓力大、時間成本高、跨國差旅頻繁，希望高效率減脂減重",
      recommendedDrugId: "mounjaro",
      reason: "雙機轉提供最強降脂減重與縮腰圍效益，配合週末每週施打一次不影響平日會議與差旅",
      tip: "不可因藥效強而忽視肌力訓練，差旅期間應維持阻力運動，保住骨骼肌量。"
    },
    {
      id: "senior",
      label: "退休銀髮族／長輩",
      pain: "腸胃較弱、常吃多種慢性病藥，害怕自己打針或嚴重嘔吐",
      recommendedDrugId: "rybelsus",
      reason: "從低劑量 3 mg 口服起步，心理接受度高、減重溫和穩健，較不易引發肌少症",
      tip: "床頭放一小杯水（約半杯），早上醒來第一件事先吃這顆，30 分鐘後再吃降血壓等其他常規藥物與早餐。"
    },
    {
      id: "food_vendor",
      label: "餐飲老闆／夜市攤販",
      pain: "營業時間長、收攤常在半夜大吃消夜，合併胃酸逆流與高血糖",
      recommendedDrugId: "mounjaro",
      reason: "強力關閉深夜高熱量與炸物食慾，同時強效壓制高血糖與胰島素阻抗",
      tip: "收攤後即使想吃東西也需嚴格克制，因胃排空放慢，深夜進食易加重胃酸逆流。"
    },
    {
      id: "office",
      label: "久坐上班族／內勤行政會計",
      pain: "朝九晚五作息固定但缺乏運動，下午常有手搖飲與甜點誘惑",
      recommendedDrugId: "rybelsus",
      reason: "作息穩定最容易養成空腹吞藥等 30 分鐘的習慣，並能壓抑下午茶甜食慾望",
      tip: "服藥時水不可喝超過半杯，且服藥後的 30 分鐘內不可偷喝任何黑咖啡或無糖茶。"
    },
    {
      id: "cardiac_history",
      label: "曾有心肌梗塞／心臟支架病史",
      pain: "心血管疾病風險極高，最擔心再次中風或心肌梗塞",
      recommendedDrugId: "wegovy",
      reason: "擁有 SELECT 試驗背書，證實降低 20% 重大心血管事件並顯著抗血管發炎",
      tip: "應定期追蹤血壓與心跳，並持續配合心臟科用藥，不可擅自停用抗血小板藥物。"
    },
    {
      id: "freelancer",
      label: "接案設計師／自由創作者",
      pain: "常熬夜趕稿、整天忘記吃飯後暴飲暴食點外送，容易胃不適",
      recommendedDrugId: "wegovy",
      reason: "每週一次不受趕稿熬夜影響，並能撫平「飢餓一整天後暴食」的惡性循環",
      tip: "工作桌旁需準備常溫水與小份量原型堅果，避免長時間不吃後突然進食引發胃痙攣或嚴重噁心。"
    }
  ],
  steps: [
    {
      id: "cost",
      type: "single",
      title: "第一步：您的荷包舒適圈（完全無壓力）",
      prompt: "減重與代謝健康是一場為期半年到一年的生活重塑旅程。每個人適合的節奏、生活型態與預算都不同，這裡沒有標準答案！\n\n健康投資有很多種方式，請問您目前最能輕鬆負擔、不會造成生活壓力的每月預算是？",
      helper: "這個資料只留在您的手機裡，先幫您篩選合適的方向，進診間完全不用覺得不好意思。",
      options: [
        {
          value: "nhi_first",
          label: "0 元（以健保給付藥物為優先）",
          desc: "希望不增加每月額外支出，穩穩配合健保藥物與飲食調整",
          empathyReply: "完全沒問題！健保目前也有很好的排糖藥物與飲食指引，待會醫師會為您針對健保給付的最佳方案做規劃，一步一步來也很棒！"
        },
        {
          value: "mixed_ok",
          label: "每月約 NT$ 3,000～6,000 元",
          desc: "穩健型自費／半劑量維持（含看診，例如週纖達半劑量或瑞倍適中低劑量）",
          empathyReply: "謝謝您的坦誠分享！這個區間非常務實，我們可以幫您整理性價比高、身體也容易適應的穩健型選項，讓長期治療更輕鬆。"
        },
        {
          value: "self_pay_ok",
          label: "每月約 NT$ 4,000～9,000 元以上",
          desc: "希望評估更高階減重效果與便利性（例如猛健樂等進階每週針劑）",
          empathyReply: "了解您的想法！把健康投資放在優先，待會會特別幫您整理減重幅度與便利性最高的進階選項，讓您跟醫師仔細評估是否合適。"
        }
      ]
    },
    {
      id: "commitment",
      type: "single",
      title: "第二步：預計給自己的時間軸",
      prompt: "減重藥不是「打一個月就停的魔法」，而是幫我們借來一段把食慾靜下來的時間。您預計給自己多久來重塑飲食習慣呢？",
      options: [
        {
          value: "one_year",
          label: "給自己一年時間，建立不復胖的生活模式",
          desc: "希望趁這一年把胃口縮小、養成「水→肉蛋→菜→飯」與運動習慣",
          empathyReply: "非常棒的心態！把一年當作「習慣定型期」，未來停藥時身體才不容易反彈，您已經掌握成功最關鍵的祕訣了。"
        },
        {
          value: "half_year",
          label: "先試試 3～6 個月，看適應狀況再決定",
          desc: "先從溫和適應開始，再與醫師一起評估下一步",
          empathyReply: "一步步來很安心！前 3～6 個月正好可以讓身體適應、觀察血糖與體重的變化，隨時都能跟醫師彈性調整。"
        },
        {
          value: "steady_pace",
          label: "先求穩定控糖，不急著給自己設定期限",
          desc: "保持輕鬆心情，配合每次回診逐步調整就好",
          empathyReply: "完全可以！把節奏放慢、沒有心理壓力，反而更容易走得長久。"
        }
      ]
    },
    {
      id: "persona",
      type: "single",
      title: "第三步：您的職業／生活作息型態",
      prompt: "不同工作作息會影響藥物方不方便配合。請問您平常的生活節奏最接近哪一種？（沒有很像的也可以直接跳過）",
      options: [
        { value: "sales", label: "外勤業務／常跑客戶應酬", desc: "不便隨身帶冷藏針具", empathyReply: "了解！外勤跑客戶確實最需要方便、不引人注目的方式。" },
        { value: "driver", label: "長途司機／常在外面開車", desc: "作息日夜顛倒、超商便當居多", empathyReply: "辛苦了！開車安全絕對第一，待會會特別提醒您車上補給的小撇步。" },
        { value: "homemaker", label: "全職家庭主婦／備餐家長", desc: "常煮三餐、容易順手吃剩菜", empathyReply: "非常懂那種不想浪費食物的心情！這其實是可以靠藥物跟飲食微調一起改善的。" },
        { value: "shift_worker", label: "輪三班護理師／輪班技術員", desc: "沒有固定早晨起床時間", empathyReply: "輪班真的很耗體力！我們會幫您特別留意不需要早起空腹乾等的選項。" },
        { value: "executive", label: "高階主管／頻繁出差", desc: "壓力大、時間成本高、跨國差旅", empathyReply: "明白！我們會優先考量高效率且不影響差旅節奏的選項。" },
        { value: "senior", label: "退休銀髮族／長輩", desc: "重視安全溫和、平常有其他慢性病藥", empathyReply: "完全理解！長輩我們會把溫和好配合與保留肌力放在第一位。" },
        { value: "food_vendor", label: "餐飲老闆／夜市攤販", desc: "收攤常在半夜、容易吃消夜", empathyReply: "餐飲業真的超辛苦！待會會特別幫您附上防深夜胃酸逆流的提醒。" },
        { value: "office", label: "久坐上班族／內勤行政會計", desc: "作息固定、下午常有甜點手搖飲", empathyReply: "固定作息其實超加分，無論口服或每週針劑都更容易養成習慣！" },
        { value: "cardiac_history", label: "曾有心肌梗塞／心臟支架病史", desc: "最擔心再次心血管事件", empathyReply: "保護心臟血管絕對是首要任務，待會會優先標示具實證的護心選項。" },
        { value: "freelancer", label: "接案設計師／自由創作者", desc: "常熬夜趕稿、作息不規律", empathyReply: "懂那種靈感一來忘記吃飯的感覺！每週一次的節奏往往比較不會漏掉。" },
        { value: "none", label: "以上都不太像／先跳過", empathyReply: "沒問題！我們接著看健康狀況就好。" }
      ]
    },
    {
      id: "conditions",
      type: "multi",
      title: "第四步：您的健康狀況",
      prompt: "為了幫您優先找出真正有保護價值的選項，請問您目前是否有以下狀況？（可複選，沒有可直接按「下一步」）",
      empathyReply: "收到！我已經幫您記下這些重點，待會會優先把保護力與安全性都考慮進去。",
      options: [
        { value: "cvd", label: "曾有心血管疾病／高風險", desc: "例如心肌梗塞、中風、裝支架或醫師曾提醒" },
        { value: "mash", label: "脂肪肝／肝指數偏高", desc: "超音波有脂肪肝或醫師提過脂肪肝炎（MASH）" },
        { value: "hf", label: "心衰竭", desc: "心臟幫浦功能較弱或容易喘、下肢水腫" },
        { value: "ckd", label: "慢性腎臟病／蛋白尿", desc: "腎功能指數偏低或尿液檢查有蛋白尿" },
        { value: "high_a1c", label: "血糖非常高或莫名消瘦", desc: "例如 HbA1c > 10%、極度口渴多尿" },
        { value: "gi_sensitive", label: "腸胃比較敏感", desc: "平時容易噁心、脹氣、胃食道逆流或腹瀉" },
        { value: "pancreatitis", label: "曾有胰臟炎病史", desc: "醫師需特別評估是否適合腸泌素" },
        { value: "hypo_concern", label: "曾經低血糖或需開車輪班", desc: "特別擔心低血糖風險" },
        { value: "none", label: "以上都沒有／不確定", exclusive: true }
      ]
    },
    {
      id: "goal",
      type: "single",
      title: "第五步：這次最希望達成的目標",
      prompt: "如果要在控制血糖與體重之間排先後順序，您目前最希望達成什麼？",
      options: [
        {
          value: "strong_weight_loss",
          label: "希望有明顯的減重效果",
          desc: "除了控糖，也想盡可能減輕體重與消除內臟脂肪",
          empathyReply: "好目標！其實只要減去初始體重的 5%～10%，血糖與脂肪肝就能看到很明顯的改善。"
        },
        {
          value: "organ_protection",
          label: "優先保護心臟、腎臟與肝臟",
          desc: "希望能降低未來心腎併發症與脂肪肝惡化風險",
          empathyReply: "這正是現代糖尿病治療最重要的觀念——不只是看血糖數字，更是守護未來好日子！"
        },
        {
          "value": "gentle_safe",
          "label": "穩穩控糖、少副作用最重要",
          "desc": "減重慢慢來沒關係，先求舒服好配合",
          "empathyReply": "沒錯，舒服能長期持續的治療，才是最好的治療。"
        }
      ]
    },
    {
      id: "route",
      type: "single",
      title: "第六步：用藥方式與生活作息",
      prompt: "您對於「打針」或「吃藥」的接受程度如何？",
      options: [
        {
          value: "oral_only",
          label: "只想考慮口服藥",
          desc: "目前不想打針（若選口服腸泌素需早上空腹等 30 分鐘）",
          empathyReply: "完全尊重您的選擇！我們會優先幫您挑出口服選項，並提醒服藥小細節。"
        },
        {
          value: "weekly_ok",
          label: "可以接受每週打一次針",
          desc: "一週一次最方便，也適合輪班或早上趕時間的人",
          empathyReply: "現在的筆針針頭很細短，很多病人都說比量血糖扎手指還不痛，一週只要記一次也很省心。"
        },
        {
          value: "any",
          label: "口服或打針都可以",
          desc: "只要適合我，我都願意跟醫師討論",
          empathyReply: "太好了，這樣您能選擇的彈性最大，可以挑最適合自己生活作息的方案！"
        }
      ]
    },
    {
      id: "side_effect_worry",
      type: "single",
      title: "最後一步：最在意的副作用",
      prompt: "您最擔心或最不想遇到的副作用是哪一種？我們會把注意事項一起整理出來給醫師參考。",
      options: [
        {
          value: "gi",
          label: "噁心、脹氣、腹瀉等腸胃不適",
          desc: "擔心影響食慾與日常生活",
          empathyReply: "很實用的考量！我馬上幫您把藥物排序與防噁心小技巧整理好，帶進診間就很清楚。"
        },
        {
          value: "uti",
          label: "泌尿道／生殖器感染或頻尿",
          desc: "曾發生過感染或平時較怕跑廁所",
          empathyReply: "了解您的擔心！待會的摘要也會特別提醒醫師一起評估感染預防方法。"
        },
        {
          value: "hypo",
          label: "低血糖（冒冷汗、心悸、手抖）",
          desc: "特別擔心安全風險",
          empathyReply: "安全絕對第一！我們會特別優先標註低血糖風險低的選項。"
        },
        {
          value: "none",
          label: "目前沒有特別擔心",
          desc: "想先了解各類藥物的整體利弊",
          empathyReply: "太好了！全部 7 題都完成，馬上為您整理專屬的用藥比較與診間摘要。"
        }
      ]
    }
  ],
  faqs: [
    {
      id: "faq-weight-expectation",
      category: "減重期待",
      question: "這些藥真的能瘦嗎？到底能瘦多少？",
      answer: "減重幅度會因藥物種類以及是否有糖尿病而不同。在第二型糖尿病患的臨床試驗中，口服瑞倍適平均可減輕約 4.0%～5.7% 體重（約 3.6～5.1 公斤），每週週纖達平均約減 9.6%～10.6%，每週猛健樂平均可達 11.5%～15.7%（非糖尿病族群針劑可達 15%～22%）。其實只要減去初始體重的 5%～10%，就能明顯改善血糖與脂肪肝。"
    },
    {
      id: "faq-stop-rebound",
      category: "減重期待",
      question: "停藥之後會不會馬上復胖？是不是一輩子都要一直用藥？",
      answer: "減重藥物主要是幫您借來一段約「一年的食慾寧靜期」，暫時把大腦的飢餓噪音關小。若用藥期間沒改變飲食習慣，停藥 1 年約可能回升已減去體重的三分之二。不復胖的關鍵是趁這一年把「水 → 肉／蛋 → 菜 → 飯」順序、吃七分飽與肌力訓練練成習慣；未來停藥時也可由醫師評估逐步減量或拉長間隔。"
    },
    {
      id: "faq-oral-vs-injection",
      category: "用藥方式",
      question: "我很怕打針，可以只吃口服藥就好嗎？口服藥有什麼規定？",
      answer: "怕打針可選擇口服瑞倍適（Rybelsus），免帶針具或保冷袋。但它的吸收條件很嚴格：每天早晨完全空腹，搭配不到半杯白開水（小於 120cc）整顆吞服，之後要乾等滿 30 分鐘才能吃早餐、喝咖啡或吃其他藥。如果早上趕時間或作息不固定，其實「一週打一次」的針劑反而比較輕鬆。"
    },
    {
      id: "faq-insulin-vs-glp1",
      category: "用藥方式",
      question: "腸泌素（瘦瘦針）跟胰島素差在哪？打胰島素代表很嚴重嗎？",
      answer: "兩者不是二選一的對立關係。胰島素是「直接補能系統」，幫血糖進入細胞，體重通常持平或微增；腸泌素則是「食慾剎車系統」，延緩胃排空並增加飽足感，只在血糖高時協助分泌胰島素。若血糖極高且出現口渴、快速消瘦，仍須優先靠胰島素救援；有時兩者也可以合併（例如雙效複方針劑）。"
    },
    {
      id: "faq-gi-side-effects",
      category: "副作用處理",
      question: "聽說打針或吃藥會一直想吐、反胃，真的每個人都會嗎？",
      answer: "初期確實可能出現輕度到中度的噁心、胃脹氣、胃酸逆流、便秘或腹瀉，但並非每個人都會發生，多半是胃排空變慢的正常適應現象，幾週後會逐漸改善。醫師會從低劑量慢慢往上調，配合少量多餐、少吃油膩與汽水、多喝水就能明顯減輕。"
    },
    {
      id: "faq-sarcopenia",
      category: "副作用處理",
      question: "瘦這麼快會不會把肌肉都減掉，導致肌少症？",
      answer: "若體重掉太快（每週超過體重的 1.5%～2%），身體會流失肌肉與基礎代謝率。安全穩妥的做法是透過階梯微調劑量，讓體重維持在每週下降 0.5%～1.0% 的黃金區間；同時每天補充足夠蛋白質（建議每公斤體重 1.2～1.5 克）並搭配肌力或阻力運動。"
    },
    {
      id: "faq-cost-nhi",
      category: "費用給付",
      question: "這些減重藥健保有給付嗎？自費每個月大概要花多少錢？",
      answer: "健保不給付單純減重用途；但預算有限完全沒關係，健保已有具護心腎與溫和減重（約 3%～5%）的口服排糖藥（SGLT2i），0 元自費藥費一樣有完整照護。若評估自費腸泌素，採穩妥半劑量維持策略並加計每月看診費（約 1,000 元），每月總支出大約可控制在：週纖達 3,000～5,000 元、瑞倍適 3,500～6,000 元、猛健樂 4,000～9,000 元之間（依實際劑量階梯而定）。"
    },
    {
      id: "faq-organ-protection",
      category: "共病保護",
      question: "除了降血糖和變瘦，對脂肪肝、心臟血管或腎臟有幫助嗎？",
      answer: "有的！週纖達（Wegovy）證實能降低 20% 重大心血管事件（心肌梗塞、中風）風險，對脂肪肝炎（MASH）與慢性發炎改善實證最充足；猛健樂（Mounjaro）消除深層內臟脂肪、縮腰圍與降三酸甘油酯最強；口服排糖藥（SGLT2i）則具明確心衰竭與慢性腎病保護效益。"
    },
    {
      id: "faq-hypoglycemia",
      category: "用藥安全",
      question: "我常開車或延誤吃飯，用這些藥會不會低血糖？",
      answer: "單獨使用腸泌素（GLP-1 類）時極少引起低血糖，對開車或輪班族群相對安全。但如果您原本正在使用胰島素或磺醯尿素類（SU）降血糖藥，加入減重藥或食量變小後，務必由醫師預先幫忙調降原藥劑量，避免低血糖。"
    },
    {
      id: "faq-contraindications-surgery",
      category: "用藥安全",
      question: "哪些人不適合用腸泌素？要做無痛胃鏡或開刀怎麼辦？",
      answer: "若本人或家族有甲狀腺髓質癌（MTC）、MEN 2 病史，或正在懷孕、備孕（須停藥至少 2 個月）及哺乳期間禁用；胰臟炎病史或嚴重胃輕癱須審慎評估。此外，若需全身麻醉手術或無痛胃鏡／大腸鏡檢查，因胃排空變慢恐增加吸入性肺炎風險，務必主動告知醫療團隊並依指引提前停藥（如術前一週）。"
    },
    {
      id: "faq-red-flags",
      category: "用藥安全",
      question: "用藥期間出現什麼警訊症狀需要馬上停藥或掛急診？",
      answer: "切勿自行加量或縮短打針間隔。若出現以下紅旗警訊請立即停藥就醫：(1) 劇烈且持續的上腹痛（可能痛到背後）、持續嘔吐無法進食飲水、皮膚眼白發黃（黃疸）；(2) 單眼或雙眼突發性、無痛性的視力下降或視野缺損（須警覺極罕見的 NAION 視神經病變並立即看眼科急診）。"
    }
  ]
};

const state = {
  drugs: DEFAULT_DATA.drugs,
  personas: DEFAULT_DATA.personas,
  steps: DEFAULT_DATA.steps,
  faqs: DEFAULT_DATA.faqs,
  currentStepIndex: 0,
  answers: {},
  pickedDrugIds: new Set(),
  activeFaqCategory: "全部",
  openFaqId: null,
  loadedSource: "local_fallback"
};

// DOM References
const el = {
  welcomeSection: document.getElementById("welcomeSection"),
  chatSection: document.getElementById("chatSection"),
  resultSection: document.getElementById("resultSection"),
  startBtn: document.getElementById("startBtn"),
  restartBtn: document.getElementById("restartBtn"),
  progressBar: document.getElementById("progressBar"),
  chatLog: document.getElementById("chatLog"),
  chatInputArea: document.getElementById("chatInputArea"),
  drugList: document.getElementById("drugList"),
  faqCategories: document.getElementById("faqCategories"),
  faqList: document.getElementById("faqList"),
  summaryDate: document.getElementById("summaryDate"),
  summaryBody: document.getElementById("summaryBody"),
  suggestedQuestions: document.getElementById("suggestedQuestions"),
  copySummaryBtn: document.getElementById("copySummaryBtn"),
  printSummaryBtn: document.getElementById("printSummaryBtn"),
  copyToast: document.getElementById("copyToast"),
  goSummaryBtn: document.getElementById("goSummaryBtn"),
  dataStatusHint: document.getElementById("dataStatusHint")
};

async function loadExternalData() {
  try {
    const [drugsRes, questionsRes, faqRes, personasRes] = await Promise.all([
      fetch("./data/drugs.json"),
      fetch("./data/questions.json"),
      fetch("./data/faq.json"),
      fetch("./data/personas.json")
    ]);
    if (!drugsRes.ok || !questionsRes.ok || !faqRes.ok) return;
    const [drugsData, questionsData, faqData] = await Promise.all([
      drugsRes.json(),
      questionsRes.json(),
      faqRes.json()
    ]);
    if (personasRes.ok) {
      const personasData = await personasRes.json();
      if (Array.isArray(personasData.personas) && personasData.personas.length) {
        state.personas = personasData.personas;
      }
    }
    if (Array.isArray(drugsData.drugs) && drugsData.drugs.length) {
      state.drugs = drugsData.drugs;
    }
    if (Array.isArray(questionsData.steps) && questionsData.steps.length) {
      state.steps = questionsData.steps;
    }
    if (Array.isArray(faqData.faqs) && faqData.faqs.length) {
      state.faqs = faqData.faqs;
    }
    state.loadedSource = "json";
    if (drugsData._meta?.status === "notebooklm_synced") {
      el.dataStatusHint.textContent = `資料已同步自 NotebookLM「${drugsData._meta.sourceNotebook || "AI Diabesity SDM"}」（${drugsData._meta.lastUpdated || ""}）。`;
    }
  } catch {
    el.dataStatusHint.textContent = "資料已同步自 NotebookLM「AI Diabesity SDM」（離線模式）。";
  }
}

function updateProgress() {
  if (!el.welcomeSection.hidden) {
    el.progressBar.style.width = "0%";
    return;
  }
  if (!el.resultSection.hidden) {
    el.progressBar.style.width = "100%";
    return;
  }
  const pct = Math.round(((state.currentStepIndex + 1) / (state.steps.length + 1)) * 100);
  el.progressBar.style.width = `${pct}%`;
}

function startFlow() {
  state.currentStepIndex = 0;
  state.answers = {};
  state.pickedDrugIds.clear();
  el.welcomeSection.hidden = true;
  el.resultSection.hidden = true;
  el.chatSection.hidden = false;
  el.restartBtn.hidden = false;
  el.chatLog.innerHTML = "";
  renderCurrentStep();
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function appendBubble(sender, html) {
  const row = document.createElement("div");
  row.className = `bubble-row ${sender}`;
  if (sender === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🩺";
    row.appendChild(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = `bubble ${sender}`;
  bubble.innerHTML = html;
  row.appendChild(bubble);
  el.chatLog.appendChild(row);
  setTimeout(() => {
    row.scrollIntoView({ behavior: "smooth", block: "end" });
  }, 40);
}

function renderCurrentStep() {
  const step = state.steps[state.currentStepIndex];
  if (!step) {
    finishFlow();
    return;
  }

  let botHtml = `<div class="bubble-step">${escapeHtml(step.title)}</div><div>${escapeHtml(step.prompt).replaceAll("\n", "<br>")}</div>`;
  if (step.helper) {
    botHtml += `<div class="bubble-helper">${escapeHtml(step.helper)}</div>`;
  }
  appendBubble("bot", botHtml);

  el.chatInputArea.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "option-grid";

  if (step.type === "multi") {
    const selected = new Set();
    const buttons = new Map();

    step.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-label">${escapeHtml(opt.label)}</span>` +
        (opt.desc ? `<span class="option-desc">${escapeHtml(opt.desc)}</span>` : "");
      btn.addEventListener("click", () => {
        if (opt.exclusive) {
          selected.clear();
          buttons.forEach((b) => b.classList.remove("selected"));
          selected.add(opt.value);
          btn.classList.add("selected");
        } else {
          step.options.filter((o) => o.exclusive).forEach((exOpt) => {
            selected.delete(exOpt.value);
            buttons.get(exOpt.value)?.classList.remove("selected");
          });
          if (selected.has(opt.value)) {
            selected.delete(opt.value);
            btn.classList.remove("selected");
          } else {
            selected.add(opt.value);
            btn.classList.add("selected");
          }
        }
      });
      buttons.set(opt.value, btn);
      grid.appendChild(btn);
    });

    el.chatInputArea.appendChild(grid);

    const nav = document.createElement("div");
    nav.className = "chat-nav-row";
    if (state.currentStepIndex > 0) {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn-secondary";
      backBtn.textContent = "上一步";
      backBtn.addEventListener("click", goBack);
      nav.appendChild(backBtn);
    }
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn-primary";
    nextBtn.textContent = "下一步";
    nextBtn.addEventListener("click", () => {
      const values = selected.size ? Array.from(selected) : ["none"];
      state.answers[step.id] = values;
      const labels = values
        .map((v) => step.options.find((o) => o.value === v)?.label)
        .filter(Boolean);
      appendBubble("user", labels.map(escapeHtml).join("、"));
      state.currentStepIndex += 1;
      updateProgress();
      if (step.empathyReply) {
        el.chatInputArea.innerHTML = "";
        setTimeout(() => appendBubble("bot", escapeHtml(step.empathyReply)), 180);
        setTimeout(renderCurrentStep, 520);
      } else {
        setTimeout(renderCurrentStep, 220);
      }
    });
    nav.appendChild(nextBtn);
    el.chatInputArea.appendChild(nav);
  } else {
    step.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-label">${escapeHtml(opt.label)}</span>` +
        (opt.desc ? `<span class="option-desc">${escapeHtml(opt.desc)}</span>` : "");
      btn.addEventListener("click", () => {
        state.answers[step.id] = opt.value;
        appendBubble("user", escapeHtml(opt.label));
        state.currentStepIndex += 1;
        updateProgress();
        if (opt.empathyReply) {
          el.chatInputArea.innerHTML = "";
          setTimeout(() => appendBubble("bot", escapeHtml(opt.empathyReply)), 180);
          setTimeout(renderCurrentStep, 520);
        } else {
          setTimeout(renderCurrentStep, 220);
        }
      });
      grid.appendChild(btn);
    });
    el.chatInputArea.appendChild(grid);

    if (state.currentStepIndex > 0) {
      const nav = document.createElement("div");
      nav.className = "chat-nav-row";
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn-ghost";
      backBtn.textContent = "← 回到上一步重新選";
      backBtn.addEventListener("click", goBack);
      nav.appendChild(backBtn);
      el.chatInputArea.appendChild(nav);
    }
  }
  setTimeout(() => {
    el.chatInputArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 80);
}

function goBack() {
  if (state.currentStepIndex <= 0) return;
  state.currentStepIndex -= 1;
  el.chatLog.innerHTML = "";
  for (let i = 0; i < state.currentStepIndex; i++) {
    const s = state.steps[i];
    appendBubble("bot", `<div class="bubble-step">${escapeHtml(s.title)}</div><div>${escapeHtml(s.prompt)}</div>`);
    const ans = state.answers[s.id];
    if (ans) {
      const arr = Array.isArray(ans) ? ans : [ans];
      const text = arr.map((v) => s.options.find((o) => o.value === v)?.label || v).join("、");
      appendBubble("user", escapeHtml(text));
    }
  }
  updateProgress();
  renderCurrentStep();
}

function scoreDrugs() {
  const conds = new Set(state.answers.conditions || []);
  const goal = state.answers.goal;
  const route = state.answers.route;
  const cost = state.answers.cost;
  const worry = state.answers.side_effect_worry;
  const personaId = state.answers.persona;
  const activePersona = state.personas.find((p) => p.id === personaId);
  const glpIds = new Set(["mounjaro", "wegovy", "rybelsus", "ozempic", "saxenda"]);

  return state.drugs
    .map((drug) => {
      let score = 50;
      const reasons = [];
      const cautions = [...(drug.cautions || [])];

      // 職業／生活作息加分（權重溫和，尊重 0 元荷包防護牆與禁忌症）
      if (activePersona && activePersona.recommendedDrugId === drug.id) {
        score += 18;
        reasons.push(`生活作息符合「${activePersona.label}」：${activePersona.reason}`);
      }

      // 目標加分
      if (goal === "strong_weight_loss") {
        score += drug.weightLossScore * 9;
        if (drug.id === "mounjaro") reasons.push("目前降糖、減重與消除內臟脂肪表現最強（T2D 平均減重 11.5%～15.7%）");
        else if (drug.id === "wegovy") reasons.push("T2D 平均減重 9.6%～10.6%，兼顧強效控糖與減重");
      } else if (goal === "organ_protection") {
        if (drug.id === "wegovy") {
          score += 28;
          reasons.push("SELECT 證實降低 20% 重大心血管事件（MACE），且具脂肪肝炎（MASH）實證");
        }
        if (drug.id === "sglt2i") {
          score += 28;
          reasons.push("具明確心衰竭與慢性腎臟病（蛋白尿）保護效益");
        }
        if (drug.id === "ozempic") {
          score += 18;
          reasons.push("台灣核准用於第二型糖尿病並涵蓋相關心腎風險降低用途");
        }
      } else if (goal === "gentle_safe") {
        if (drug.id === "sglt2i") {
          score += 22;
          reasons.push("口服方便、溫和減重（約 3%～5%）且耐受度佳");
        } else if (drug.id === "saxenda") {
          score += 14;
          reasons.push("可每日彈性退格微調劑量，較易減少初期腸胃不適");
        }
      }

      // 共病加分
      if (conds.has("high_a1c") && drug.id === "insulin-frc") {
        score += 48;
        reasons.push("嚴重高血糖或出現消瘦口渴時，基礎胰島素是不可或缺的救援底座");
      }
      if ((conds.has("hf") || conds.has("ckd")) && drug.id === "sglt2i") {
        score += 34;
        reasons.push("對心衰竭或慢性腎臟病／蛋白尿具重要保護角色");
      }
      if (conds.has("cvd")) {
        if (drug.id === "wegovy") {
          score += 30;
          reasons.push("大型研究證實可降低 20% 重大心血管事件（MACE）");
        } else if (drug.id === "ozempic" || drug.id === "sglt2i") {
          score += 22;
          reasons.push("對合併心血管風險族群具保護效益");
        }
      }
      if (conds.has("mash")) {
        if (drug.id === "wegovy") {
          score += 28;
          reasons.push("具充足實證可改善脂肪肝炎（MASH）與慢性發炎");
        } else if (drug.id === "mounjaro") {
          score += 22;
          reasons.push("藉由強力消除內臟脂肪帶動脂肪肝改善");
        }
      }
      if (conds.has("hypo_concern") && drug.id !== "insulin-frc") {
        score += 6;
        reasons.push("單獨使用時低血糖風險低，適合開車或輪班族群");
      }

      // 給藥偏好
      if (route === "oral_only") {
        if (drug.route === "oral") {
          score += 26;
          reasons.push("符合您「只想考慮口服藥」的偏好");
          if (drug.id === "rybelsus") {
            cautions.unshift("須每天早晨空腹配 <120cc 白開水吞服，並乾等滿 30 分鐘");
          }
        } else {
          score -= 24;
          cautions.unshift("此類為注射針劑；若您暫不考慮打針，可優先看口服選項");
        }
      } else if (route === "weekly_ok" && drug.route === "weekly_injection") {
        score += 16;
        reasons.push("每週一次注射，省去每日吃藥／打針的負擔");
      }

      // 費用考量
      if (cost === "nhi_first") {
        if (drug.costLevel === "nhi") {
          score += 24;
          reasons.push("可評估健保給付（減少每月額外支出）");
        } else if (drug.costLevel === "self_pay") {
          score -= 20;
          cautions.unshift("目前多屬自費考量，建議確認預算是否合適");
        }
      } else if (cost === "mixed_ok" && (drug.id === "wegovy" || drug.id === "rybelsus")) {
        score += 10;
        reasons.push("採半劑量維持策略時，總支出較有機會落在每月 3,000～6,000 元範圍");
      } else if (cost === "self_pay_ok" && drug.id === "mounjaro") {
        score += 12;
      }

      // 副作用顧慮
      if (conds.has("pancreatitis") && glpIds.has(drug.id)) {
        score -= 40;
        cautions.unshift("您勾選曾有胰臟炎病史，務必先告知醫師評估是否禁用或改用其他藥");
      }
      if ((conds.has("gi_sensitive") || worry === "gi") && glpIds.has(drug.id)) {
        if (drug.id === "saxenda") {
          score += 6;
          reasons.push("可每日微調劑量，對腸胃敏感者較具彈性");
        } else {
          score -= 10;
          cautions.unshift("您較在意腸胃不適，可討論從低劑量慢調並配合少量多餐");
        }
      }
      if (worry === "uti" && drug.id === "sglt2i") {
        score -= 10;
        cautions.unshift("您較在意泌尿生殖道感染，使用時需特別留意多喝水與清潔");
      }
      if (worry === "hypo" && drug.id === "insulin-frc") {
        score -= 12;
        cautions.unshift("胰島素具低血糖風險，須定時進食並密切監測血糖");
      }

      return { drug, score, reasons, cautions };
    })
    .sort((a, b) => b.score - a.score);
}

function finishFlow() {
  el.chatSection.hidden = true;
  el.resultSection.hidden = false;
  updateProgress();
  renderDrugResults();
  renderFaq();
  renderSummary();
  switchTab("drugsTab");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderDrugResults() {
  const ranked = scoreDrugs();
  el.drugList.innerHTML = "";

  ranked.forEach(({ drug, reasons, cautions }, index) => {
    const isTop = index < 2;
    const isPicked = state.pickedDrugIds.has(drug.id);
    const card = document.createElement("article");
    card.className = `drug-card${isTop ? " top-match" : ""}${isPicked ? " picked" : ""}`;

    const reasonsHtml = reasons.length
      ? `<div class="reason-box"><strong>符合您這次偏好的地方：</strong><ul>${reasons
          .map((r) => `<li>${escapeHtml(r)}</li>`)
          .join("")}</ul></div>`
      : "";

    const cautionsHtml = cautions.length
      ? `<div class="caution-box"><strong>需要跟醫師確認／留意的事項：</strong><ul>${cautions
          .slice(0, 3)
          .map((c) => `<li>${escapeHtml(c)}</li>`)
          .join("")}</ul></div>`
      : "";

    card.innerHTML = `
      <div class="drug-card-top">
        <div>
          <span class="match-badge${isTop ? "" : " secondary"}">
            ${isTop ? `優先建議討論 #${index + 1}` : `其他可了解選項 #${index + 1}`}
          </span>
          <h3 class="drug-name">${escapeHtml(drug.name)}</h3>
        </div>
        <button type="button" class="pick-checkbox${isPicked ? " picked" : ""}" data-drug-id="${escapeHtml(drug.id)}">
          ${isPicked ? "✓ 已加入摘要" : "+ 想跟醫師討論"}
        </button>
      </div>
      <p class="drug-summary">${escapeHtml(drug.summary)}</p>
      <div class="metric-grid">
        <div class="metric-item"><span class="metric-label">減重效果</span><span class="metric-val">${escapeHtml(drug.weightLossEffect)}</span></div>
        <div class="metric-item"><span class="metric-label">控糖效果</span><span class="metric-val">${escapeHtml(drug.glycemicEffect)}</span></div>
        <div class="metric-item"><span class="metric-label">給藥方式</span><span class="metric-val">${escapeHtml(drug.routeLabel)}</span></div>
        <div class="metric-item"><span class="metric-label">費用方向</span><span class="metric-val">${escapeHtml(drug.costLabel)}</span></div>
        <div class="metric-item"><span class="metric-label">心腎與代謝保護</span><span class="metric-val">${escapeHtml(drug.cardioRenal)}</span></div>
        <div class="metric-item"><span class="metric-label">常見副作用</span><span class="metric-val">${escapeHtml((drug.commonSideEffects || []).join("、"))}</span></div>
      </div>
      ${reasonsHtml}
      ${cautionsHtml}
    `;

    card.querySelector(".pick-checkbox").addEventListener("click", () => {
      if (state.pickedDrugIds.has(drug.id)) {
        state.pickedDrugIds.delete(drug.id);
      } else {
        state.pickedDrugIds.add(drug.id);
      }
      renderDrugResults();
      renderSummary();
    });

    el.drugList.appendChild(card);
  });
}

function renderFaq() {
  const categories = ["全部", ...new Set(state.faqs.map((f) => f.category))];
  el.faqCategories.innerHTML = "";
  categories.forEach((cat) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `cat-chip${state.activeFaqCategory === cat ? " active" : ""}`;
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      state.activeFaqCategory = cat;
      renderFaq();
    });
    el.faqCategories.appendChild(chip);
  });

  const filtered = state.activeFaqCategory === "全部"
    ? state.faqs
    : state.faqs.filter((f) => f.category === state.activeFaqCategory);

  el.faqList.innerHTML = "";
  filtered.forEach((faq) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    const isOpen = state.openFaqId === faq.id;
    item.innerHTML = `
      <button type="button" class="faq-q-btn" aria-expanded="${isOpen}">
        <span>${escapeHtml(faq.question)}</span>
        <span aria-hidden="true">${isOpen ? "−" : "+"}</span>
      </button>
      ${isOpen ? `<div class="faq-a">${escapeHtml(faq.answer)}</div>` : ""}
    `;
    item.querySelector(".faq-q-btn").addEventListener("click", () => {
      state.openFaqId = isOpen ? null : faq.id;
      renderFaq();
    });
    el.faqList.appendChild(item);
  });
}

function getOptionLabel(stepId, value) {
  const step = state.steps.find((s) => s.id === stepId);
  return step?.options.find((o) => o.value === value)?.label || value;
}

function buildSummaryData() {
  const condLabels = (state.answers.conditions || []).map((v) => getOptionLabel("conditions", v));
  const commitmentLabel = getOptionLabel("commitment", state.answers.commitment);
  const activePersona = state.personas.find((p) => p.id === state.answers.persona);
  const goalLabel = getOptionLabel("goal", state.answers.goal);
  const routeLabel = getOptionLabel("route", state.answers.route);
  const costLabel = getOptionLabel("cost", state.answers.cost);
  const worryLabel = getOptionLabel("side_effect_worry", state.answers.side_effect_worry);

  const ranked = scoreDrugs();
  const pickedDrugs = ranked
    .filter(({ drug }) => state.pickedDrugIds.has(drug.id))
    .map(({ drug }) => drug.shortName || drug.name);
  const suggestedDrugs = pickedDrugs.length
    ? pickedDrugs
    : ranked.slice(0, 2).map(({ drug }) => drug.shortName || drug.name);

  const questions = [
    `依照我目前的糖化血色素（HbA1c）、腎功能與脂肪肝狀況，適合先考慮「${suggestedDrugs.join("」或「")}」嗎？`,
    `在我目前能輕鬆負擔的預算「${costLabel}」內，這個選項每月實際總支出大約是多少？`,
    "我原本正在吃的糖尿病藥物（如胰島素或 SU 類）需要配合調整嗎？未來如果要做無痛胃鏡或慢慢停藥該怎麼規劃？"
  ];
  return { condLabels, commitmentLabel, activePersona, goalLabel, routeLabel, costLabel, worryLabel, pickedDrugs, suggestedDrugs, questions };
}

function renderSummary() {
  const now = new Date();
  el.summaryDate.textContent = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;

  const data = buildSummaryData();
  const personaHtml = data.activePersona
    ? `
    <div class="summary-block">
      <h3>我的職業／作息情境與衛教提醒</h3>
      <div class="summary-tags" style="margin-bottom:6px;">
        <span class="summary-tag">${escapeHtml(data.activePersona.label)}</span>
      </div>
      <div class="reason-box"><strong>專屬作息小撇步：</strong>${escapeHtml(data.activePersona.tip)}</div>
    </div>`
    : "";

  el.summaryBody.innerHTML = `
    <div class="summary-block">
      <h3>我的舒適預算與時間承諾</h3>
      <div class="summary-tags">
        <span class="summary-tag highlight">預算：${escapeHtml(data.costLabel)}</span>
        <span class="summary-tag highlight">時間規劃：${escapeHtml(data.commitmentLabel)}</span>
      </div>
    </div>
    ${personaHtml}
    <div class="summary-block">
      <h3>我目前的健康狀況勾選</h3>
      <div class="summary-tags">
        ${data.condLabels.map((l) => `<span class="summary-tag">${escapeHtml(l)}</span>`).join("")}
      </div>
    </div>
    <div class="summary-block">
      <h3>我的治療偏好</h3>
      <div class="summary-tags">
        <span class="summary-tag">目標：${escapeHtml(data.goalLabel)}</span>
        <span class="summary-tag">方式：${escapeHtml(data.routeLabel)}</span>
        <span class="summary-tag">最在意副作用：${escapeHtml(data.worryLabel)}</span>
      </div>
    </div>
    <div class="summary-block">
      <h3>${data.pickedDrugs.length ? "我主動勾選想討論的選項" : "系統依偏好建議優先討論"}</h3>
      <div class="summary-tags">
        ${data.suggestedDrugs.map((d) => `<span class="summary-tag highlight">${escapeHtml(d)}</span>`).join("")}
      </div>
    </div>
  `;

  el.suggestedQuestions.innerHTML = data.questions
    .map((q) => `<li>${escapeHtml(q)}</li>`)
    .join("");
}

function getSummaryPlainText() {
  const data = buildSummaryData();
  const lines = [
    "【控糖減重用藥診前偏好摘要】",
    `• 舒適預算：${data.costLabel}`,
    `• 時間承諾：${data.commitmentLabel}`
  ];
  if (data.activePersona) {
    lines.push(`• 職業／作息：${data.activePersona.label}`);
    lines.push(`• 專屬提醒：${data.activePersona.tip}`);
  }
  lines.push(
    `• 健康狀況：${data.condLabels.join("、")}`,
    `• 優先目標：${data.goalLabel}`,
    `• 用藥方式：${data.routeLabel}`,
    `• 最在意副作用：${data.worryLabel}`,
    `• 想討論的選項：${data.suggestedDrugs.join("、")}`,
    "",
    "我想請問醫師：",
    ...data.questions.map((q, i) => `${i + 1}. ${q}`)
  );
  return lines.join("\n");
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabId;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const active = panel.id === tabId;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Event Listeners
el.startBtn.addEventListener("click", startFlow);
el.restartBtn.addEventListener("click", () => {
  el.copyToast.textContent = "";
  el.chatSection.hidden = true;
  el.resultSection.hidden = true;
  el.welcomeSection.hidden = false;
  el.restartBtn.hidden = true;
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

el.goSummaryBtn.addEventListener("click", () => {
  renderSummary();
  switchTab("summaryTab");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

el.copySummaryBtn.addEventListener("click", async () => {
  const text = getSummaryPlainText();
  try {
    await navigator.clipboard.writeText(text);
    el.copyToast.textContent = "已複製摘要文字，可直接貼給醫療團隊或傳到 LINE 備忘！";
  } catch {
    el.copyToast.textContent = "瀏覽器限制自動複製，建議直接截圖或按「列印 / 另存 PDF」。";
  }
});

el.printSummaryBtn.addEventListener("click", () => window.print());

loadExternalData();
updateProgress();
