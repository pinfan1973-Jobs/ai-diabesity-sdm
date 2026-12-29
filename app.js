// Google Sheet 匿名統計 Web App 網址（依照 GOOGLE_SHEET_SETUP.md 部署後填入）
// 留空時，網頁所有功能仍正常運作，僅不會送出匿名統計
const SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxqHFspxSP3JOVZ3EkWcN2CUgwUK45berapnisXzKmh67aSra9eyBMffE-GebrwoNu4xA/exec";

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
      id: "sglt2i",
      name: "排糖藥（SGLT2 抑制劑／SGLT2i）",
      shortName: "SGLT2 排糖藥（口服）",
      category: "口服",
      route: "oral",
      routeLabel: "每日 1 次口服錠劑",
      glycemicEffect: "中強（常規口服降血糖藥）",
      glycemicScore: 3,
      weightLossEffect: "溫和至中等，平均約 3%～5%",
      weightLossScore: 2,
      cardioRenal: "具明確保護心臟（心衰竭）與保護腎臟（慢性腎病／蛋白尿）多重效益",
      costLevel: "nhi",
      costLabel: "符合條件可享健保給付；若需自費，費用仍明顯比針劑與瑞倍適少很多",
      hypoRisk: "低（單獨使用時）",
      commonSideEffects: ["泌尿生殖道感染", "排尿量增加"],
      cautions: [
        "需留意適量喝水與清潔，降低泌尿生殖道感染風險",
        "生病發燒、嚴重食慾不振或手術前後需先詢問醫師是否暫停"
      ],
      suitableFor: ["排斥打針、預算考量較精省", "合併心衰竭或慢性腎臟病／蛋白尿", "期待溫和減重與護心腎"],
      summary: "每日口服、護心腎實證明確且溫和減重（約 3%～5%）；無論健保或自費，費用都比腸泌素針劑與瑞倍適少很多。"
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
      id: "route",
      type: "single",
      title: "第一步：用藥方式與對針頭的接受度",
      prompt: "減重與代謝健康是一場為期半年到一年的生活重塑旅程，沒有標準答案！\n\n首先跟剛剛語音提到的一樣，您對於「打針」或「吃藥」的接受程度如何？",
      helper: "所有資料只留在您的手機裡，請依您最舒適的狀態來選擇。",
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
      id: "persona",
      type: "single",
      title: "第二步：早晨作息規律性／職業型態",
      prompt: "不同工作與早晨作息會影響藥物方不方便配合。請問您平常的生活節奏最接近哪一種？（沒有很像的也可以直接跳過）",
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
        { value: "none", label: "以上都不太像／先跳過", empathyReply: "沒問題！我們接著看您的核心保護目標。" }
      ]
    },
    {
      id: "goal",
      type: "single",
      title: "第三步：核心器官的保護目標",
      prompt: "接下來，在保護核心器官、控制血糖與體重之間，您目前最希望達成什麼？",
      options: [
        {
          value: "organ_protection",
          label: "優先保護心臟、腎臟與肝臟",
          desc: "希望能降低未來心腎併發症與脂肪肝惡化風險",
          empathyReply: "這正是現代糖尿病治療最重要的觀念——不只是看血糖數字，更是守護未來好日子！"
        },
        {
          value: "strong_weight_loss",
          label: "希望有明顯的減重效果",
          desc: "除了控糖，也想盡可能減輕體重與消除內臟脂肪",
          empathyReply: "好目標！其實只要減去初始體重的 5%～10%，血糖與脂肪肝就能看到很明顯的改善。"
        },
        {
          value: "gentle_safe",
          label: "穩穩控糖、少副作用最重要",
          desc: "減重慢慢來沒關係，先求舒服好配合",
          empathyReply: "沒錯，舒服能長期持續的治療，才是最好的治療。"
        }
      ]
    },
    {
      id: "cost",
      type: "single",
      title: "第四步：每月自費或健保預算考量",
      prompt: "健康投資有很多種方式，請問您目前最能輕鬆負擔、不會造成生活壓力的每月預算是？",
      helper: "先幫您篩選合適的方向，進診間完全不用覺得不好意思。",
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
      title: "第五步：預計給自己的時間軸",
      prompt: "就像剛剛語音說的，減重藥是幫我們借來一段「食慾寧靜期」，不是打一個月就停的魔法。您預計給自己多久來重塑飲食習慣呢？",
      options: [
        {
          value: "one_year",
          label: "給自己一年時間，建立不復胖的生活模式",
          desc: "希望趁這一年把胃口縮小、養成「水→肉蛋→菜→飯」與運動習慣",
          empathyReply: "非常棒的心態！把一年當作「黃金習慣重塑期」，未來停藥時才不容易反彈，您已經掌握成功最關鍵的祕訣了。"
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
      id: "conditions",
      type: "multi",
      title: "第六步：您的健康狀況",
      prompt: "為了幫您優先把安全性也顧到，請問您目前是否有以下狀況？（可複選，沒有可直接按「下一步」）",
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
      id: "side_effect_worry",
      type: "multi",
      title: "最後一步：最在意的副作用",
      prompt: "請勾選您平常比較擔心、不想遇到的單一副作用（可複選，沒有可直接按「完成並看結果」）。",
      empathyReply: "收到您的考量！全部 7 題都完成，馬上為您整理專屬的用藥比較與診間摘要。",
      options: [
        { value: "nausea", label: "噁心／反胃" },
        { value: "uti", label: "泌尿道感染" },
        { value: "hypo_sweat", label: "冒冷汗／低血糖" },
        { value: "bloating", label: "脹氣／打嗝" },
        { value: "freq_urine", label: "頻尿" },
        { value: "diarrhea", label: "腹瀉／拉肚子" },
        { value: "palpitation", label: "心悸／手抖" },
        { value: "constipation", label: "便秘" },
        { value: "genital_inf", label: "生殖器感染／搔癢" },
        { value: "none", label: "目前沒有特別擔心", exclusive: true }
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
  extraQuestions: [],
  aiInitialized: false,
  sessionId: "",
  recordSaved: false,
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
  saveRecordBtn: document.getElementById("saveRecordBtn"),
  copyToast: document.getElementById("copyToast"),
  goSummaryBtn: document.getElementById("goSummaryBtn"),
  dataStatusHint: document.getElementById("dataStatusHint"),
  aiChatLog: document.getElementById("aiChatLog"),
  aiChatForm: document.getElementById("aiChatForm"),
  aiChatInput: document.getElementById("aiChatInput")
};

async function loadExternalData() {
  const bust = `?v=${Date.now()}`;
  try {
    const [drugsRes, questionsRes, faqRes, personasRes] = await Promise.all([
      fetch(`./data/drugs.json${bust}`, { cache: "no-store" }),
      fetch(`./data/questions.json${bust}`, { cache: "no-store" }),
      fetch(`./data/faq.json${bust}`, { cache: "no-store" }),
      fetch(`./data/personas.json${bust}`, { cache: "no-store" })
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

function generateSessionId() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SDM-${ymd}-${rand}`;
}

function startFlow() {
  state.currentStepIndex = 0;
  state.answers = {};
  state.pickedDrugIds.clear();
  state.extraQuestions = [];
  state.aiInitialized = false;
  state.sessionId = generateSessionId();
  state.recordSaved = false;
  if (el.aiChatLog) el.aiChatLog.innerHTML = "";
  if (el.saveRecordBtn) {
    el.saveRecordBtn.disabled = false;
    el.saveRecordBtn.textContent = "✓ 匿名記錄本次結果（供醫師團隊統計回顧）";
  }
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
    nextBtn.textContent = state.currentStepIndex === state.steps.length - 1 ? "完成並看結果" : "下一步";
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
  const rawWorry = state.answers.side_effect_worry;
  const worries = new Set(Array.isArray(rawWorry) ? rawWorry : (rawWorry ? [rawWorry] : []));
  const activeWorryCount = [...worries].filter((w) => w !== "none").length;
  const personaId = state.answers.persona;
  const activePersona = state.personas.find((p) => p.id === personaId);
  const glpIds = new Set(["mounjaro", "wegovy", "rybelsus"]);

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
      const hasGiWorry = ["nausea", "bloating", "diarrhea", "constipation", "gi"].some((k) => worries.has(k));
      const hasUtiWorry = ["uti", "freq_urine", "genital_inf"].some((k) => worries.has(k));
      if ((conds.has("gi_sensitive") || hasGiWorry) && glpIds.has(drug.id)) {
        score -= 10;
        cautions.unshift("您較在意腸胃不適，可討論從低劑量慢調並配合少量多餐");
      }
      if (hasUtiWorry && drug.id === "sglt2i") {
        score -= 10;
        cautions.unshift("您較在意泌尿生殖道感染或頻尿，使用時需特別留意多喝水與清潔");
      }
      if (activeWorryCount >= 3 && drug.id === "mounjaro") {
        score += 45;
        reasons.unshift("您同時在意 3 項以上副作用，優先考量整體副作用較少的猛健樂（Mounjaro）與醫師討論");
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
  initAiChat();
  renderFaq();
  renderSummary();
  switchTab("drugsTab");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================
// 三色護欄 · AI 衛教對話小幫手（純前端受控知識庫）
// 未來若需升級接 Gemini API，只需替換 respondToPatientQuestion()
// ============================================================
function initAiChat() {
  if (!el.aiChatLog || state.aiInitialized) return;
  state.aiInitialized = true;
  const activePersona = state.personas.find((p) => p.id === state.answers.persona);
  const intro = activePersona
    ? `您好！我已經記下您的預算偏好與「${activePersona.label}」作息。看完藥物選項後如果還有小疑問，可以直接點下方按鈕或打字問我喔！`
    : "您好！看完藥物選項後，如果心裡還有額外的小疑問，可以直接點下方按鈕或打字問我喔！";
  appendAiBubble("green", "🟢 衛教小幫手", intro, "我會區分「一般衛教」與「需由醫師判斷的專業問題」，重要問題會自動幫您記進診間摘要。");
}

function appendAiBubble(senderOrTier, tagText, bodyText, sourceText) {
  if (!el.aiChatLog) return;
  const row = document.createElement("div");
  if (senderOrTier === "user") {
    row.className = "bubble-row user";
    const bubble = document.createElement("div");
    bubble.className = "bubble user";
    bubble.textContent = bodyText;
    row.appendChild(bubble);
  } else {
    row.className = "bubble-row bot";
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = senderOrTier === "red" ? "⚠️" : senderOrTier === "amber" ? "🩺" : "💬";
    row.appendChild(avatar);

    const bubble = document.createElement("div");
    bubble.className = `bubble tier-${senderOrTier}`;
    let html = "";
    if (tagText) html += `<div class="tier-tag">${escapeHtml(tagText)}</div>`;
    html += `<div>${escapeHtml(bodyText).replaceAll("\n", "<br>")}</div>`;
    if (sourceText) html += `<div class="bubble-source">${escapeHtml(sourceText)}</div>`;
    bubble.innerHTML = html;
    row.appendChild(bubble);
  }
  el.aiChatLog.appendChild(row);
  el.aiChatLog.scrollTop = el.aiChatLog.scrollHeight;
}

function addExtraQuestionForDoctor(question) {
  const cleaned = question.trim();
  if (!cleaned) return false;
  if (!state.extraQuestions.includes(cleaned)) {
    state.extraQuestions.push(cleaned);
    renderSummary();
    return true;
  }
  return false;
}

function respondToPatientQuestion(rawText) {
  const q = rawText.trim();
  if (!q) return;
  const lower = q.toLowerCase();

  // 🔴 第一層：紅旗警訊（立即提醒就醫）
  const redKeywords = [
    "劇烈腹痛", "上腹痛", "痛到背", "一直吐", "吐不停", "無法進食", "黃疸",
    "眼白發黃", "皮膚發黃", "視力模糊", "看不到", "突然模糊", "視野缺損", "naion",
    "胸痛", "很喘", "喘不過氣", "昏迷", "意識不清", "暈倒"
  ];
  if (redKeywords.some((k) => lower.includes(k))) {
    addExtraQuestionForDoctor(q);
    return {
      tier: "red",
      tag: "🔴 安全警訊 · 請優先尋求醫療協助",
      text: "您提到的症狀屬於需要醫療人員馬上評估的警訊，請不要自行加量或調整藥物。\n\n如果現在正有這些不舒服，請立即通知現場護理人員或前往急診就醫（突發視力變化請立即看眼科急診）。",
      source: "已先幫您記進「診間摘要」，提醒務必第一時間告訴醫師。"
    };
  }

  // 🟡 第二層：需醫師依個人病史／抽血數值判斷的問題（不亂猜，自動加入診間摘要）
  const amberKeywords = [
    "抽血", "hba1c", "糖化", "egfr", "腎功能", "肌酸酐", "蛋白尿", "指數", "報告",
    "交互作用", "一起吃", "併用", "換藥", "停幾天", "調劑量", "加劑量", "減量",
    "懷孕", "備孕", "哺乳", "甲狀腺", "men2", "men 2", "胰臟炎", "胃輕癱",
    "開刀", "手術", "麻醉", "胃鏡", "大腸鏡", "我適不適合", "我可以用", "開給我", "處方"
  ];
  if (amberKeywords.some((k) => lower.includes(k))) {
    const added = addExtraQuestionForDoctor(q);
    let extraTip = "";
    if (lower.includes("胃鏡") || lower.includes("大腸鏡") || lower.includes("開刀") || lower.includes("手術") || lower.includes("麻醉")) {
      extraTip = "\n\n一般衛教小提醒：因腸泌素會讓胃排空變慢，麻醉或無痛內視鏡前一定要主動告知醫療團隊，並依醫師指引提前停藥（如術前一週）。";
    } else if (lower.includes("懷孕") || lower.includes("備孕") || lower.includes("哺乳")) {
      extraTip = "\n\n一般衛教小提醒：懷孕、備孕或哺乳期間禁用腸泌素（備孕通常需提前停藥），請務必讓醫師為您安排最安全的控糖方式。";
    }
    return {
      tier: "amber",
      tag: "🟡 交給醫師個別評估最安全",
      text: `這個問題需要醫師綜合您的抽血數值、病史與目前用藥才能安全判斷，我不能替您直接做醫療決定喔。${extraTip}\n\n${added ? "✓ 我已經自動幫您把這個問題加入「診間摘要」了，待會直接拿給醫師看就行！" : "✓ 這個問題已經在您的「診間摘要」待問清單裡囉！"}`,
      source: "拿捏原則：不亂猜、不開處方，幫您把問題記牢帶進診間。"
    };
  }

  // 🟢 第三層：知識庫內的一般衛教直接白話回答
  if (lower.includes("痛") && (lower.includes("針") || lower.includes("打"))) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "目前每週施打的腸泌素筆針（猛健樂、週纖達）針頭都非常細短，多數病人反映比量血糖扎手指還不痛，而且一週只需固定一天打一次。進診間時也可以請衛教師先示範給您看喔！",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("噁心") || lower.includes("想吐") || lower.includes("反胃") || lower.includes("脹氣") || lower.includes("便秘") || lower.includes("腹瀉") || lower.includes("腸胃") || lower.includes("副作用")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "初期確實可能出現輕至中度噁心、脹氣、反胃、便秘或腹瀉，這是胃排空變慢的常見適應現象，通常幾週後會緩解。\n\n小撇步：醫師會從低劑量慢慢調，搭配「少量多餐、少油膩與汽水、多喝水」會舒服很多喔！",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("猛健樂") && (lower.includes("週纖達") || lower.includes("周纤达"))) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "兩者都是每週打一次的筆針：\n• 猛健樂（雙重腸泌素）：第二型糖尿病平均減重約 11.5%～15.7%，消除內臟脂肪與強效降糖表現最強（含看診半劑量約 NT$ 4,000～9,000／月）。\n• 週纖達（單一 GLP-1）：平均減重約 9.6%～10.6%，擁有最完整的心血管保護（降低 20% 重大事件）與改善脂肪肝炎（MASH）實證（含看診半劑量約 NT$ 3,000～5,000／月）。",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("sglt2") || lower.includes("排糖")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "排糖藥（SGLT2i）是每日口服一次，能兼顧保護心臟（心衰竭）與腎臟（蛋白尿），平均溫和減重約 3%～5%。\n\n費用方面：符合條件可享健保給付；就算需自費，費用也比腸泌素針劑和瑞倍適少很多。日常記得多喝水、維持清潔，預防泌尿生殖道感染。",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("瑞倍適") || lower.includes("空腹") || (lower.includes("口服") && lower.includes("怎麼吃"))) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "瑞倍適（口服 GLP-1）免打針，但吸收條件很嚴格：每天早晨起床「完全空腹」，配不到半杯白開水（小於 120cc）整顆吞下，吞完後要乾等滿 30 分鐘才能吃早餐、喝咖啡／茶或吃其他慢性病藥喔！",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("復胖") || lower.includes("停藥") || lower.includes("一輩子")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "減重藥主要是幫我們借來一段約「一年的食慾寧靜期」。如果沒改變原本的飲食習慣，停藥後體重確實可能回升。不復胖的關鍵是趁這一年把「水 → 肉／蛋 → 菜 → 飯」、吃七分飽與肌力訓練練成習慣。",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("肌少") || lower.includes("肌肉") || lower.includes("蛋白")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "預防肌少症的關鍵是不要掉太快（建議每週穩步下降體重的 0.5%～1.0%），同時每天補充足量優質蛋白質（約每公斤體重 1.2～1.5 克）並搭配適度肌力／阻力運動，就能留住珍貴肌肉！",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("錢") || lower.includes("費用") || lower.includes("價格") || lower.includes("貴") || lower.includes("健保") || lower.includes("預算")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "目前健保不給付單純減重用途。如果預算考量較精省，排糖藥（SGLT2i）符合條件可健保給付（即使自費也比針劑與瑞倍適少很多）。\n\n若評估自費腸泌素，採穩妥半劑量含看診費每月總支出大約落在：週纖達 NT$ 3,000～5,000、瑞倍適 NT$ 3,500～6,000、猛健樂 NT$ 4,000～9,000。",
      source: "依據 AI Diabesity SDM 衛教知識庫（實際費用請依院內公告為準）"
    };
  }
  if (lower.includes("脂肪肝") || lower.includes("心臟") || lower.includes("腎") || lower.includes("保護")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "這幾種藥物都有不同的器官保護亮點：\n• 週纖達：降低 20% 重大心血管事件，脂肪肝炎（MASH）實證最充足。\n• 猛健樂：消除深層內臟脂肪、縮腰圍與降三酸甘油酯最強。\n• 排糖藥（SGLT2i）：具明確心衰竭與慢性腎病／蛋白尿保護效益。",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }
  if (lower.includes("低血糖") || lower.includes("開車") || lower.includes("輪班")) {
    return {
      tier: "green",
      tag: "🟢 一般衛教回答",
      text: "單獨使用腸泌素（猛健樂、週纖達、瑞倍適）或排糖藥（SGLT2i）時，低血糖風險都很低，對開車或輪班族群相對安心。但若您原本就在用胰島素或 SU 類降血糖藥，就一定要讓醫師預先協助調降劑量喔！",
      source: "依據 AI Diabesity SDM 衛教知識庫 · 僅供診前參考"
    };
  }

  // 未命中的自由提問 → 安全地轉成 🟡 交給醫師評估並自動加入摘要
  const added = addExtraQuestionForDoctor(q);
  return {
    tier: "amber",
    tag: "🟡 這個問題我想幫您留給醫師",
    text: `這題超出我目前內建的衛教資料範圍，為了安全起見我不會亂猜答案喔。\n\n${added ? "✓ 我已經幫您把這個問題加入「診間摘要」了，待會進診間直接請教醫師最安心！" : "✓ 這個問題已經在您的「診間摘要」待問清單裡囉！"}`,
    source: "您也可以試試上方快捷提問，或到「常見問題」分頁逛逛。"
  };
}

function handleAiSubmit(text) {
  const q = text.trim();
  if (!q) return;
  appendAiBubble("user", "", q, "");
  const reply = respondToPatientQuestion(q);
  setTimeout(() => {
    appendAiBubble(reply.tier, reply.tag, reply.text, reply.source);
  }, 240);
}

function renderDrugResults() {
  const ranked = scoreDrugs();
  el.drugList.innerHTML = "";

  if (state.answers.cost === "nhi_first") {
    const nhiNote = document.createElement("div");
    nhiNote.className = "nhi-note-card";
    nhiNote.innerHTML = `
      <strong>💚 預算友善提醒</strong>
      完全沒問題！待會進診間醫師會優先幫您評估 <strong>排糖藥（SGLT2i）搭配飲食調整</strong>（符合條件可享健保給付；若需自費，費用也比針劑與瑞倍適少很多）。下方也列出其他 <strong>3 款主流腸泌素</strong>供您比較參考。
    `;
    el.drugList.appendChild(nhiNote);
  }

  ranked.forEach(({ drug, reasons, cautions }, index) => {
    const isTop = index === 0;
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
  const rawWorry = state.answers.side_effect_worry;
  const worryArr = Array.isArray(rawWorry) ? rawWorry : (rawWorry ? [rawWorry] : []);
  const worryLabel = worryArr.map((v) => getOptionLabel("side_effect_worry", v)).join("、");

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
    "我原本正在吃的糖尿病藥物（如胰島素或 SU 類）需要配合調整嗎？未來如果要做無痛胃鏡或慢慢停藥該怎麼規劃？",
    ...state.extraQuestions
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
    .map((q) => {
      const isExtra = state.extraQuestions.includes(q);
      if (isExtra) {
        return `<li><strong>[我的提問]</strong> ${escapeHtml(q)} <button type="button" class="btn-remove-q no-print" data-extra-q="${escapeHtml(q)}">移除</button></li>`;
      }
      return `<li>${escapeHtml(q)}</li>`;
    })
    .join("");

  el.suggestedQuestions.querySelectorAll(".btn-remove-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.extraQ;
      state.extraQuestions = state.extraQuestions.filter((item) => item !== target);
      renderSummary();
    });
  });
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

async function submitAnonymousRecord() {
  if (state.recordSaved) return;
  if (!SHEET_WEBHOOK_URL) {
    el.copyToast.textContent = "尚未連結 Google Sheet 接收網址（請依 GOOGLE_SHEET_SETUP.md 設定 SHEET_WEBHOOK_URL）。";
    return;
  }
  const data = buildSummaryData();
  const ranked = scoreDrugs();
  const payload = {
    sessionId: state.sessionId || generateSessionId(),
    budget: data.costLabel,
    commitment: data.commitmentLabel,
    persona: data.activePersona ? data.activePersona.label : "未選／跳過",
    conditions: data.condLabels.join("、"),
    goal: data.goalLabel,
    route: data.routeLabel,
    sideEffectWorry: data.worryLabel,
    top1: ranked[0]?.drug.shortName || "",
    top2: ranked[1]?.drug.shortName || "",
    pickedDrugs: data.pickedDrugs.join("、"),
    extraQuestions: state.extraQuestions.join(" | ")
  };

  el.saveRecordBtn.disabled = true;
  el.saveRecordBtn.textContent = "送出中…";
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    state.recordSaved = true;
    el.saveRecordBtn.textContent = "✓ 已匿名記錄，感謝您的回饋！";
    el.copyToast.textContent = `已匿名記錄本次偏好（代號：${payload.sessionId}），不含任何個資。`;
  } catch {
    el.saveRecordBtn.disabled = false;
    el.saveRecordBtn.textContent = "✓ 匿名記錄本次結果（供醫師團隊統計回顧）";
    el.copyToast.textContent = "目前網路連線不穩，暫時無法送出；您仍可直接截圖或複製摘要給醫師。";
  }
}

if (el.saveRecordBtn) {
  el.saveRecordBtn.addEventListener("click", submitAnonymousRecord);
}

// AI 衛教小幫手事件
if (el.aiChatForm && el.aiChatInput) {
  el.aiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = el.aiChatInput.value;
    if (!val.trim()) return;
    el.aiChatInput.value = "";
    handleAiSubmit(val);
  });
}
document.querySelectorAll(".quick-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    handleAiSubmit(chip.dataset.q || chip.textContent);
  });
});

loadExternalData();
updateProgress();
