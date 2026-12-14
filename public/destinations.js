
// 台灣旅遊目的地資料庫
const travelDestinations = [

    {
        name: "台北",
        region: "北部",
        description: "探索城市文化、特色商圈與美食。",
        styles: ["美食", "文化", "放鬆"],
        attractions: ["台北101", "西門町", "故宮博物院", "象山"],
        dailyFood: 500,
        accommodation: 1100,
        dailyActivity: 300,
        missions: [
            "搭捷運前往一個沒去過的車站。",
            "尋找一家特色咖啡廳。",
            "拍下一張具有城市特色的照片。"
        ]
    },

    {
        name: "新北",
        region: "北部",
        description: "探索山城老街、海岸與自然風景。",
        styles: ["自然", "美食", "文化"],
        attractions: ["九份老街", "淡水老街", "十分瀑布", "野柳地質公園"],
        dailyFood: 400,
        accommodation: 900,
        dailyActivity: 250,
        missions: [
            "尋找一家老街特色小店。",
            "拍下一張山海風景照。"
        ]
    },

    {
        name: "基隆",
        region: "北部",
        description: "感受港口城市的魅力與夜市美食。",
        styles: ["美食", "自然", "文化"],
        attractions: ["基隆廟口", "和平島地質公園", "正濱漁港"],
        dailyFood: 400,
        accommodation: 850,
        dailyActivity: 200,
        missions: [
            "品嚐一道基隆特色小吃。",
            "拍下彩色漁港的風景。"
        ]
    },

    {
        name: "桃園",
        region: "北部",
        description: "體驗客家文化、老街與山林風光。",
        styles: ["自然", "文化", "美食"],
        attractions: ["大溪老街", "石門水庫", "拉拉山", "虎頭山"],
        dailyFood: 350,
        accommodation: 850,
        dailyActivity: 200,
        missions: [
            "品嚐一道客家料理。",
            "尋找一項具有地方特色的商品。"
        ]
    },

    {
        name: "新竹市",
        region: "北部",
        description: "探索風城的歷史、美食與城市文化。",
        styles: ["文化", "美食"],
        attractions: ["新竹城隍廟", "新竹公園", "新竹市立動物園"],
        dailyFood: 350,
        accommodation: 800,
        dailyActivity: 200,
        missions: [
            "品嚐新竹米粉或貢丸。",
            "拍下一張歷史建築照片。"
        ]
    },

    {
        name: "新竹縣",
        region: "北部",
        description: "享受客家聚落與山林小旅行。",
        styles: ["自然", "文化", "放鬆"],
        attractions: ["內灣老街", "北埔老街", "司馬庫斯"],
        dailyFood: 350,
        accommodation: 850,
        dailyActivity: 250,
        missions: [
            "尋找一家客家特色小店。",
            "記錄旅途中最喜歡的山林景色。"
        ]
    },

    {
        name: "苗栗",
        region: "中部",
        description: "享受悠閒山城與客家文化。",
        styles: ["自然", "文化", "放鬆"],
        attractions: ["勝興車站", "龍騰斷橋", "南庄老街", "三義木雕博物館"],
        dailyFood: 350,
        accommodation: 800,
        dailyActivity: 250,
        missions: [
            "品嚐一道客家特色料理。",
            "尋找一件木雕藝術作品。"
        ]
    },

    {
        name: "台中",
        region: "中部",
        description: "探索城市藝術、特色市集與美食。",
        styles: ["美食", "文化", "放鬆"],
        attractions: ["高美濕地", "審計新村", "逢甲夜市", "國家歌劇院"],
        dailyFood: 450,
        accommodation: 900,
        dailyActivity: 300,
        missions: [
            "尋找一家獨立特色小店。",
            "拍下一張具有藝術感的照片。"
        ]
    },

    {
        name: "彰化",
        region: "中部",
        description: "探索傳統老街、古蹟與在地小吃。",
        styles: ["文化", "美食"],
        attractions: ["鹿港老街", "八卦山大佛", "扇形車庫"],
        dailyFood: 350,
        accommodation: 700,
        dailyActivity: 200,
        missions: [
            "品嚐彰化肉圓。",
            "尋找一項傳統工藝品。"
        ]
    },

    {
        name: "南投",
        region: "中部",
        description: "走進湖泊與山林，享受自然療癒。",
        styles: ["自然", "冒險", "放鬆"],
        attractions: ["日月潭", "清境農場", "溪頭", "集集車站"],
        dailyFood: 400,
        accommodation: 1000,
        dailyActivity: 400,
        missions: [
            "拍下一張湖泊或山林照片。",
            "品嚐一杯南投特色茶飲。"
        ]
    },

    {
        name: "雲林",
        region: "中部",
        description: "體驗農村風情與傳統文化。",
        styles: ["文化", "美食", "放鬆"],
        attractions: ["北港朝天宮", "虎尾糖廠", "古坑綠色隧道"],
        dailyFood: 300,
        accommodation: 700,
        dailyActivity: 200,
        missions: [
            "品嚐一杯古坑咖啡。",
            "探索一處傳統文化景點。"
        ]
    },

    {
        name: "嘉義市",
        region: "南部",
        description: "感受木都文化與地方美食。",
        styles: ["文化", "美食", "放鬆"],
        attractions: ["檜意森活村", "文化路夜市", "嘉義公園"],
        dailyFood: 350,
        accommodation: 750,
        dailyActivity: 200,
        missions: [
            "品嚐一碗嘉義火雞肉飯。",
            "拍下一棟木造建築。"
        ]
    },

    {
        name: "嘉義縣",
        region: "南部",
        description: "探索森林鐵道與山林景色。",
        styles: ["自然", "冒險", "文化"],
        attractions: ["阿里山", "奮起湖", "故宮南院"],
        dailyFood: 400,
        accommodation: 1000,
        dailyActivity: 350,
        missions: [
            "品嚐阿里山茶。",
            "拍下一張森林風景照片。"
        ]
    },

    {
        name: "台南",
        region: "南部",
        description: "穿梭歷史巷弄，探索古蹟與美食。",
        styles: ["美食", "文化", "放鬆"],
        attractions: ["安平古堡", "赤崁樓", "神農街", "奇美博物館"],
        dailyFood: 400,
        accommodation: 850,
        dailyActivity: 300,
        missions: [
            "品嚐三種台南特色小吃。",
            "拍下一棟具有歷史特色的老房子。"
        ]
    },

    {
        name: "高雄",
        region: "南部",
        description: "感受港都藝術、海景與城市美食。",
        styles: ["美食", "文化", "自然"],
        attractions: ["駁二藝術特區", "西子灣", "旗津", "蓮池潭"],
        dailyFood: 400,
        accommodation: 850,
        dailyActivity: 250,
        missions: [
            "尋找一件公共藝術作品。",
            "拍下一張港口風景照片。"
        ]
    },

    {
        name: "屏東",
        region: "南部",
        description: "享受南國陽光、海岸與熱帶風情。",
        styles: ["自然", "冒險", "放鬆"],
        attractions: ["墾丁", "鵝鑾鼻公園", "東港", "小琉球"],
        dailyFood: 400,
        accommodation: 1000,
        dailyActivity: 400,
        missions: [
            "拍下一張南國風情照片。",
            "品嚐一道在地海鮮料理。"
        ]
    },

    {
        name: "宜蘭",
        region: "東部",
        description: "享受山海風景、溫泉與在地美食。",
        styles: ["自然", "美食", "放鬆"],
        attractions: ["礁溪溫泉", "羅東夜市", "傳藝中心", "冬山河"],
        dailyFood: 400,
        accommodation: 950,
        dailyActivity: 300,
        missions: [
            "品嚐一道宜蘭特色小吃。",
            "拍下一張田園風景照片。"
        ]
    },

    {
        name: "花蓮",
        region: "東部",
        description: "探索壯麗山脈與太平洋海岸。",
        styles: ["自然", "冒險", "放鬆"],
        attractions: ["七星潭", "鯉魚潭", "東大門夜市"],
        dailyFood: 400,
        accommodation: 950,
        dailyActivity: 300,
        missions: [
            "拍下一張海岸風景照。",
            "品嚐一項花蓮特色美食。"
        ]
    },

    {
        name: "台東",
        region: "東部",
        description: "體驗慢活旅行與東部自然風光。",
        styles: ["自然", "冒險", "放鬆"],
        attractions: ["伯朗大道", "三仙台", "鐵花村周邊", "鹿野高台"],
        dailyFood: 350,
        accommodation: 900,
        dailyActivity: 300,
        missions: [
            "拍下一張田野風景照片。",
            "尋找一項原住民族特色美食。"
        ]
    },

    {
        name: "澎湖",
        region: "離島",
        description: "探索海島風光與特色聚落。",
        styles: ["自然", "冒險", "美食"],
        attractions: ["跨海大橋", "雙心石滬", "二崁聚落"],
        dailyFood: 500,
        accommodation: 1200,
        dailyActivity: 500,
        missions: [
            "拍下一張海島風景照片。",
            "品嚐一道澎湖特色料理。"
        ]
    },

    {
        name: "金門",
        region: "離島",
        description: "探索戰地歷史與閩南傳統聚落。",
        styles: ["文化", "美食", "放鬆"],
        attractions: ["翟山坑道", "水頭聚落", "莒光樓"],
        dailyFood: 400,
        accommodation: 900,
        dailyActivity: 300,
        missions: [
            "尋找一棟閩南傳統建築。",
            "品嚐一道金門特色美食。"
        ]
    },

    {
        name: "連江",
        region: "離島",
        description: "感受馬祖島嶼風光與特色石屋。",
        styles: ["自然", "文化", "冒險"],
        attractions: ["芹壁聚落", "北海坑道", "八八坑道"],
        dailyFood: 450,
        accommodation: 1100,
        dailyActivity: 350,
        missions: [
            "拍下一張特色石屋照片。",
            "品嚐一道馬祖特色料理。"
        ]
    }

];

console.log(
    "台灣旅遊資料庫載入成功，共",
    travelDestinations.length,
    "筆目的地"
);
