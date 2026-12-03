'use strict';
const AREAS = [
{id:'garden',name:'Khu vườn chữ cái',en:'Hangul Garden',icon:'flower',emoji:'🌷',color:'#eaf0df',x:22,y:73,seed:'Hạt sáng khởi đầu',intro:'Cánh cổng khu vườn đã quên mất âm thanh của mình. Cùng Tokki ghép những chữ đầu tiên để đánh thức một hạt sáng nhé!',skill:'Chữ cái & ghép âm',friend:'Bướm Momo'},
{id:'forest',name:'Khu rừng từ vựng',en:'Vocabulary Forest',icon:'tree',emoji:'🌳',color:'#e4eddc',x:24,y:33,seed:'Hạt sáng tình bạn',intro:'Cáo Nari làm rơi giỏ đồ trên đường về nhà. Tìm tên tiếng Hàn của những món đồ để giúp bạn ấy nhé!',skill:'Từ vựng qua hình ảnh',friend:'Cáo Nari'},
{id:'lake',name:'Hồ nước âm thanh',en:'Listening Lake',icon:'headphones',emoji:'💧',color:'#e1eef0',x:48,y:56,seed:'Hạt sáng lắng nghe',intro:'Cá nhỏ Bori gửi lời nhắn theo những gợn nước. Lắng nghe để tìm chiếc cầu đá dẫn sang bờ bên kia.',skill:'Nghe hiểu',friend:'Cá Bori'},
{id:'tower',name:'Tháp giọng nói',en:'Speaking Tower',icon:'mic',emoji:'🔔',color:'#ece5f1',x:52,y:22,seed:'Hạt sáng can đảm',intro:'Chiếc chuông nhỏ chỉ thức dậy khi nghe một lời chào. Cùng cú Dodo luyện nói, thật chậm và theo cách của bạn.',skill:'Nghe mẫu & luyện nói',friend:'Cú Dodo'},
{id:'village',name:'Ngôi làng Hàn Quốc',en:'Korean Village',icon:'home',emoji:'🏡',color:'#f1e8d9',x:77,y:46,seed:'Hạt sáng sẻ chia',intro:'Làng Mây đang chuẩn bị buổi tiệc trà. Hãy chào hỏi những người bạn mới và cùng chọn một món quà nhỏ.',skill:'Hội thoại & văn hóa',friend:'Gấu Haru'},
{id:'castle',name:'Lâu đài tri thức',en:'Knowledge Castle',icon:'castle',emoji:'🏰',color:'#f0e8d9',x:81,y:18,seed:'Hạt sáng khám phá',intro:'Sáu hạt sáng sẽ kể lại bí mật của vương quốc. Mang những điều đã học đến cánh cửa cuối, không cần vội vàng!',skill:'Ôn tập tổng hợp',friend:'Người giữ vườn'}
];
const VOCAB = [
{ko:'ㅏ',vi:'Nguyên âm a',pron:'a',emoji:'🌱',cat:'Hangul',hint:'Một nét dọc và một nét nhỏ hướng sang phải.'},
{ko:'ㄱ',vi:'Phụ âm giyeok',pron:'g/k',emoji:'🌿',cat:'Hangul',hint:'Hình một góc vuông. Khi ghép với ㅏ, ta có 가.'},
{ko:'가',vi:'Âm tiết ga',pron:'ga',emoji:'🌷',cat:'Hangul',hint:'ㄱ + ㅏ = 가. Cùng nghe rồi đọc theo nhé.'},
{ko:'나',vi:'Âm tiết na',pron:'na',emoji:'🍃',cat:'Hangul',hint:'ㄴ + ㅏ = 나. Chú ý nét chữ ㄴ ở góc dưới.'},
{ko:'사과',vi:'Quả táo',pron:'sa-gwa',emoji:'🍎',cat:'Đồ ăn',hint:'Một loại trái cây tròn, thường có màu đỏ. 사과를 먹어요: Mình ăn táo.'},
{ko:'빵',vi:'Bánh mì',pron:'ppang',emoji:'🍞',cat:'Đồ ăn',hint:'Một món ăn làm từ bột, thường được nướng trong lò.'},
{ko:'우유',vi:'Sữa',pron:'u-yu',emoji:'🥛',cat:'Đồ ăn',hint:'Đồ uống màu trắng. 우유를 마셔요: Mình uống sữa.'},
{ko:'물',vi:'Nước',pron:'mul',emoji:'💧',cat:'Đồ ăn',hint:'Thứ mình uống mỗi ngày. 물을 마셔요: Mình uống nước.'},
{ko:'토끼',vi:'Con thỏ',pron:'to-kki',emoji:'🐰',cat:'Động vật',hint:'Một người bạn có đôi tai dài. Tokki cũng có nghĩa là thỏ.'},
{ko:'강아지',vi:'Chó con',pron:'gang-a-ji',emoji:'🐶',cat:'Động vật',hint:'Người bạn nhỏ thường kêu gâu gâu.'},
{ko:'고양이',vi:'Con mèo',pron:'go-yang-i',emoji:'🐱',cat:'Động vật',hint:'Người bạn nhỏ thường kêu meo meo.'},
{ko:'여우',vi:'Con cáo',pron:'yeo-u',emoji:'🦊',cat:'Động vật',hint:'Bạn Nari là một chú cáo có chiếc đuôi bông.'},
{ko:'엄마',vi:'Mẹ',pron:'eom-ma',emoji:'👩',cat:'Gia đình',hint:'Cách gọi mẹ thân mật trong gia đình.'},
{ko:'아빠',vi:'Bố',pron:'a-ppa',emoji:'👨',cat:'Gia đình',hint:'Cách gọi bố thân mật trong gia đình.'},
{ko:'학교',vi:'Trường học',pron:'hak-gyo',emoji:'🏫',cat:'Trường học',hint:'Nơi mình gặp bạn bè và học những điều mới.'},
{ko:'책',vi:'Quyển sách',pron:'chaek',emoji:'📖',cat:'Trường học',hint:'Mở ra là có biết bao câu chuyện!'},
{ko:'연필',vi:'Bút chì',pron:'yeon-pil',emoji:'✏️',cat:'Trường học',hint:'Đồ dùng để viết và vẽ, có thể tẩy được.'},
{ko:'가방',vi:'Cặp sách',pron:'ga-bang',emoji:'🎒',cat:'Trường học',hint:'Đồ dùng để mang sách vở đến lớp.'},
{ko:'빨간색',vi:'Màu đỏ',pron:'ppal-gan-saek',emoji:'🔴',cat:'Màu sắc',hint:'Màu của nhiều quả táo chín.'},
{ko:'파란색',vi:'Màu xanh dương',pron:'pa-ran-saek',emoji:'🔵',cat:'Màu sắc',hint:'Màu của bầu trời trong xanh.'},
{ko:'노란색',vi:'Màu vàng',pron:'no-ran-saek',emoji:'🟡',cat:'Màu sắc',hint:'Màu của ánh nắng ấm áp.'},
{ko:'읽어요',vi:'Đọc',pron:'il-geo-yo',emoji:'📚',cat:'Hoạt động',hint:'책을 읽어요: Mình đọc sách.'},
{ko:'먹어요',vi:'Ăn',pron:'meo-geo-yo',emoji:'🥄',cat:'Hoạt động',hint:'사과를 먹어요: Mình ăn táo.'},
{ko:'안녕하세요',vi:'Xin chào',pron:'an-nyeong-ha-se-yo',emoji:'👋',cat:'Giao tiếp',hint:'Lời chào lịch sự khi gặp người khác.'},
{ko:'감사합니다',vi:'Cảm ơn',pron:'gam-sa-ham-ni-da',emoji:'💛',cat:'Giao tiếp',hint:'Lời cảm ơn lịch sự khi được giúp đỡ.'},
{ko:'씨앗',vi:'Hạt giống',pron:'ssi-at',emoji:'🌱',cat:'Trong truyện',hint:'Một hạt nhỏ có thể lớn thành cây khi được chăm sóc.'},
{ko:'꽃',vi:'Bông hoa',pron:'kkot',emoji:'🌼',cat:'Trong truyện',hint:'씨앗에서 꽃이 피어요: Một bông hoa nở từ hạt giống.'}
];
const q=(type,title,options,answer,word,hint,explain,extra={})=>({type,title,options,answer,word,hint,explain,...extra});
const LESSONS = [
{id:'garden-1',area:'garden',title:'Đánh thức cánh cổng nhỏ',description:'Làm quen ㅏ, ㄱ và ghép âm 가.',words:['ㅏ','ㄱ','가'],minutes:4,activities:[
q('listen','Lắng nghe. Đâu là nguyên âm “a”?',['ㅗ','ㅏ','ㄴ'],1,'ㅏ','Tìm chữ có một nét dọc và nét nhỏ hướng sang phải.','ㅏ là nguyên âm a. Mình đã tìm được âm đầu tiên!'),
q('compose','Ghép hai chữ để tạo thành 가',['ㄴ','ㅏ','ㄱ','ㅗ'],['ㄱ','ㅏ'],'가','Chọn phụ âm ㄱ trước, rồi thêm nguyên âm ㅏ.','ㄱ + ㅏ = 가. Cánh cổng vừa lóe sáng!',{tokens:['ㄴ','ㅏ','ㄱ','ㅗ']}),
q('choice','Chữ nào được ghép từ ㄱ + ㅏ?',['나','다','가'],2,'가','Hãy giữ lại hình góc vuông của ㄱ bên trái.','Chính là 가! Đọc gần giống “ga”.')
]},
{id:'garden-2',area:'garden',title:'Những chiếc lá biết nói',description:'Nhận ra 가 và 나 qua trò chơi ghép đôi.',words:['가','나','ㅏ'],minutes:4,activities:[
q('choice','ㄴ + ㅏ tạo thành chữ nào?',['가','나','다'],1,'나','Phụ âm ㄴ giống một góc vuông ở phía dưới.','ㄴ + ㅏ = 나, đọc gần giống “na”.'),
q('match','Ghép mỗi chữ với cách đọc gần đúng.',[],null,'가','Chọn một thẻ bên trái, rồi chọn nghĩa bên phải.','Bạn đã nhận ra hai âm tiết và nguyên âm!',{pairs:[['가','ga'],['나','na'],['ㅏ','a']]}),
q('listen','Nghe âm, rồi tìm chiếc lá đúng.',['나','가','ㅏ'],0,'나','Âm này bắt đầu với n.','나 đọc gần giống “na”.')
]},
{id:'forest-1',area:'forest',title:'Chiếc giỏ của cáo Nari',description:'Tìm táo, chó con và người bạn Tokki.',words:['사과','강아지','토끼'],minutes:4,activities:[
q('picture','Đâu là tên tiếng Hàn của quả táo?',['학교','사과','토끼'],1,'사과','Từ này gồm hai âm tiết: 사 và 과.','사과 nghĩa là quả táo.',{picture:'🍎'}),
q('match','Giúp Nari ghép từ với những người bạn.',[],null,'토끼','Tokki có đôi tai dài. 강아지 là chó con.','Mỗi từ đã tìm được đúng hình của mình!',{pairs:[['사과','🍎 Quả táo'],['강아지','🐶 Chó con'],['토끼','🐰 Con thỏ']]}),
q('find','Tìm “강아지” trong khu rừng.',['🐱','🐶','🐰'],1,'강아지','Người bạn này kêu gâu gâu.','강아지 là chó con. Nari đã lấy lại chiếc giỏ!')
]},
{id:'forest-2',area:'forest',title:'Chiếc cặp đến trường',description:'Khám phá những đồ vật trong lớp học.',words:['학교','책','연필'],minutes:4,activities:[
q('picture','Quyển sách được gọi là gì?',['책','물','사과'],0,'책','Từ này có một âm tiết.','책 nghĩa là quyển sách.',{picture:'📖'}),
q('listen','Nghe và chọn đồ dùng đúng.',['✏️ Bút chì','🎒 Cặp sách','📖 Quyển sách'],0,'연필','Vật này dùng để viết và có thể tẩy.','연필 là bút chì.'),
q('choice','학교 là nơi nào?',['Công viên','Trường học','Cửa hàng'],1,'학교','Đây là nơi mình đến học và gặp bạn bè.','학교 nghĩa là trường học.')
]},
{id:'lake-1',area:'lake',title:'Lời nhắn từ những gợn nước',description:'Nghe các từ và câu ngắn cùng cá Bori.',words:['물','사과','먹어요'],minutes:4,activities:[
q('listen','Nghe lời nhắn và chọn hình phù hợp.',['🍎 Ăn táo','📖 Đọc sách','🥛 Uống sữa'],0,'사과를 먹어요','Bạn nghe thấy 사과: quả táo.','사과를 먹어요 nghĩa là “Mình ăn táo”.'),
q('listen','Bori đang tìm thứ gì?',['🍞 Bánh mì','💧 Nước','✏️ Bút chì'],1,'물','Một thứ mình uống mỗi ngày.','물 nghĩa là nước.'),
q('listen','Nghe câu rồi chọn nghĩa đúng.',['Mình uống nước','Mình ăn táo','Mình đi học'],0,'물을 마셔요','물 là nước, 마셔요 là uống.','물을 마셔요: Mình uống nước. Chiếc cầu đã hiện ra!')
]},
{id:'lake-2',area:'lake',title:'Âm thanh buổi sớm',description:'Phân biệt các từ đã học bằng tai.',words:['토끼','고양이','우유'],minutes:3,activities:[
q('listen','Nghe và tìm người bạn được gọi tên.',['🐶 Chó con','🐱 Con mèo','🐰 Con thỏ'],2,'토끼','Đó là tên của người bạn đồng hành với mình.','토끼 là con thỏ.'),
q('listen','Món đồ uống nào đang được nhắc đến?',['💧 Nước','🥛 Sữa','🍎 Táo'],1,'우유','Đồ uống này có màu trắng.','우유 là sữa.'),
q('listen','Người bạn này là ai?',['🐱 Con mèo','🦊 Con cáo','🐰 Con thỏ'],0,'고양이','Người bạn này kêu meo meo.','고양이 là con mèo.')
]},
{id:'tower-1',area:'tower',title:'Một lời chào đánh thức chuông',description:'Nghe, đọc theo và tự tin cất tiếng.',words:['안녕하세요','감사합니다'],minutes:4,activities:[
q('speak','Cùng nói một lời chào với Dodo.',[],null,'안녕하세요','Bạn có thể nghe chậm, luyện đọc và bỏ qua ghi âm.','Cảm ơn bạn đã thử! Mình luyện theo nhịp của riêng mình nhé.'),
q('choice','안녕하세요 có nghĩa là gì?',['Xin chào','Tạm biệt','Quả táo'],0,'안녕하세요','Mình nói câu này khi gặp một người.','안녕하세요 là lời chào lịch sự.'),
q('speak','Gửi lời cảm ơn đến người bạn nhỏ.',[],null,'감사합니다','Nghe mẫu từng lần, không cần nói nhanh.','감사합니다 nghĩa là cảm ơn. Chiếc chuông đã thức dậy!')
]},
{id:'tower-2',area:'tower',title:'Tiếng nói của riêng mình',description:'Luyện nói tên đồ vật quen thuộc.',words:['사과','토끼','학교'],minutes:3,activities:[
q('speak','Đọc tên của Tokki bằng tiếng Hàn.',[],null,'토끼','Nghe mẫu, rồi nói thật thoải mái.','토끼 nghĩa là con thỏ.'),
q('speak','Gọi tên một quả táo nhỏ.',[],null,'사과','Có hai âm tiết: 사 – 과.','사과 nghĩa là quả táo.'),
q('choice','Mình nói 감사합니다 khi nào?',['Khi được giúp đỡ','Khi gọi con mèo','Khi đọc số'],0,'감사합니다','Đây là một lời cảm ơn.','Đúng rồi! Một lời cảm ơn khiến bạn bè thấy ấm áp.')
]},
{id:'village-1',area:'village',title:'Buổi tiệc trà ở làng Mây',description:'Chào hỏi và chọn lời đáp trong hội thoại.',words:['안녕하세요','감사합니다','물'],minutes:4,activities:[
q('dialogue','Haru chào: “안녕하세요!” Bạn đáp lại thế nào?',['안녕하세요!','사과!','학교!'],0,'안녕하세요','Mình đáp lại bằng một lời chào nhé.','안녕하세요! Chào Haru, thật vui được gặp bạn.',{speaker:'🐻 Haru'}),
q('arrange','Sắp xếp lời nhờ lấy nước: “Cho mình nước, làm ơn.”',['주세요','물'],['물','주세요'],'물 주세요','물 nghĩa là nước; 주세요 dùng để nhờ đưa cho mình.','물 주세요. Một lời nhờ lịch sự!',{tokens:['주세요','물']}),
q('dialogue','Haru đưa cốc nước cho bạn. Hãy nói…',['감사합니다.','토끼예요.','사과예요.'],0,'감사합니다','Đừng quên cảm ơn người bạn đã giúp mình.','감사합니다. Cảm ơn bạn! Buổi tiệc đã sẵn sàng.',{speaker:'🐻 Haru'})
]},
{id:'village-2',area:'village',title:'Món quà cho bạn mới',description:'Luyện giới thiệu và chọn món đồ phù hợp.',words:['책','사과','안녕하세요'],minutes:4,activities:[
q('dialogue','“이름이 뭐예요?” — Bạn tên là gì?',['저는 토끼예요.','물을 마셔요.','사과를 먹어요.'],0,'저는 토끼예요','저는…예요 là một cách giới thiệu mình.','저는 토끼예요. Mình là Tokki.',{speaker:'🦊 Nari'}),
q('find','Nari nhờ: “책을 찾아요.” Tìm quyển sách nhé!',['🍎','📖','🥛'],1,'책을 찾아요','책 nghĩa là quyển sách.','Bạn đã tìm đúng sách cho Nari!'),
q('arrange','Sắp xếp câu: “Mình ăn táo.”',['먹어요','사과를'],['사과를','먹어요'],'사과를 먹어요','Đặt 사과를 trước, rồi đến hành động 먹어요.','사과를 먹어요. Mình ăn táo.',{tokens:['먹어요','사과를']})
]},
{id:'castle-1',area:'castle',title:'Bí mật sáu hạt sáng',description:'Ghép những điều đã học để mở cửa lâu đài.',words:['가','사과','안녕하세요'],minutes:5,activities:[
q('compose','Khôi phục chữ trên cánh cửa: 가',['ㅏ','ㄴ','ㄱ'],['ㄱ','ㅏ'],'가','Bắt đầu với ㄱ rồi thêm ㅏ.','ㄱ + ㅏ = 가. Khóa thứ nhất đã mở.',{tokens:['ㅏ','ㄴ','ㄱ']}),
q('listen','Nghe lời nhắn bên trong lâu đài.',['Mình ăn táo','Mình đọc sách','Mình uống sữa'],1,'책을 읽어요','책 nghĩa là quyển sách; 읽어요 là đọc.','책을 읽어요. Mình đọc sách.'),
q('dialogue','Người giữ vườn giúp bạn mở cửa. Bạn nói gì?',['감사합니다!','물!','연필!'],0,'감사합니다','Gửi một lời cảm ơn nhé.','Bạn đã mở bí mật: ánh sáng lớn lên mỗi khi mình học hỏi và sẻ chia!',{speaker:'🌼 Người giữ vườn'})
]},
{id:'castle-2',area:'castle',title:'Một hành trình mới bắt đầu',description:'Cùng ôn tập nhẹ nhàng trước chuyến đi tiếp theo.',words:['토끼','꽃','물'],minutes:4,activities:[
q('match','Kết nối những ký ức từ cuộc hành trình.',[],null,'토끼','Chọn từng từ rồi chọn đúng hình.','Mỗi từ là một người bạn mới!',{pairs:[['토끼','🐰 Con thỏ'],['물','💧 Nước'],['꽃','🌼 Bông hoa']]}),
q('arrange','Sắp xếp câu “Mình uống nước.”',['마셔요','물을'],['물을','마셔요'],'물을 마셔요','Đặt 물을 trước động từ 마셔요.','물을 마셔요: Mình uống nước.',{tokens:['마셔요','물을']}),
q('choice','Bạn có thể làm gì khi chưa hiểu một từ?',['Nhờ Tokki gợi ý','Phải bỏ cuộc','Không được hỏi'],0,'토끼','Chúng mình luôn có thể học từng chút một.','Bạn luôn có thể nhờ giúp đỡ, nghe lại và thử theo cách của mình.')
]}
];
const STORIES = [
{id:'seed',title:'Tokki và hạt sáng đầu tiên',koTitle:'토끼와 작은 씨앗',level:'Cấp 1',theme:'Tình bạn',time:4,desc:'Một hạt giống bé xíu. Một điều kỳ diệu đang chờ được đánh thức.',position:'20% 75%',pages:[
{ko:'토끼는 작은 씨앗을 찾아요.',vi:'Tokki tìm thấy một hạt giống nhỏ.',words:['토끼','씨앗'],position:'20% 75%',note:'Trong khu vườn im lặng, Tokki thấy một hạt nhỏ đang tỏa ánh sáng.'},
{ko:'여우가 와요. “안녕, 토끼야!”',vi:'Cáo đến. “Chào Tokki!”',words:['여우','토끼'],position:'20% 30%',note:'Nari ghé đến. Hai người bạn quyết định cùng chăm sóc hạt giống.'},
{ko:'토끼와 여우는 물을 찾아요.',vi:'Tokki và cáo đi tìm nước.',words:['토끼','여우','물'],position:'50% 56%',note:'Tiếng nước dẫn hai bạn tới chiếc hồ nhỏ. Một giọt nước cũng có thể tạo điều kỳ diệu.'},
{ko:'“여기 물이 있어요!”',vi:'“Ở đây có nước!”',words:['물'],position:'55% 60%',note:'Nari reo lên. Hai bạn mang nước trở về khu vườn.'},
{ko:'씨앗에서 꽃이 피어요.',vi:'Một bông hoa nở từ hạt giống.',words:['씨앗','꽃'],position:'25% 78%',note:'Dưới ánh nắng, hạt giống nở thành bông hoa nhỏ, sáng như một ngôi sao.'},
{ko:'“고마워!” 토끼가 웃어요.',vi:'“Cảm ơn!” Tokki mỉm cười.',words:['토끼'],position:'25% 70%',note:'Bông hoa đầu tiên đã trở lại. Trên cánh hoa xuất hiện một dấu chân dẫn vào rừng…'}
],question:'Điều gì giúp hạt giống nở hoa?',options:['Được hai bạn chăm sóc và tưới nước','Bị giấu trong chiếc hộp','Chạy thật nhanh'],answer:0},
{id:'nari',title:'Chiếc giỏ của Nari',koTitle:'여우의 사과',level:'Cấp 1',theme:'Chia sẻ',time:3,desc:'Những quả táo ngọt sẽ ngon hơn khi được chia cho bạn bè.',position:'22% 25%',pages:[
{ko:'여우는 사과를 찾아요.',vi:'Cáo đi tìm táo.',words:['여우','사과'],position:'20% 30%',note:'Nari muốn chuẩn bị một chiếc giỏ cho buổi dã ngoại.'},
{ko:'토끼가 와요.',vi:'Tokki đến.',words:['토끼'],position:'25% 65%',note:'Tokki mang theo một chiếc khăn nhỏ để đựng trái cây.'},
{ko:'토끼와 여우는 사과를 먹어요.',vi:'Tokki và cáo cùng ăn táo.',words:['토끼','여우','사과'],position:'20% 35%',note:'Hai bạn ngồi dưới gốc cây, chia nhau những quả táo.'},
{ko:'“감사합니다!”',vi:'“Cảm ơn bạn!”',words:['감사합니다'],position:'30% 40%',note:'Hạt sáng tình bạn xuất hiện, ấm áp như một lời cảm ơn.'}
],question:'Nari và Tokki cùng ăn gì?',options:['Quả táo','Bánh mì','Cơm'],answer:0},
{id:'cloud',title:'Lời chào ở làng Mây',koTitle:'안녕하세요, 친구!',level:'Cấp 2',theme:'Giao tiếp',time:3,desc:'Một lời chào nho nhỏ có thể bắt đầu một tình bạn lớn.',position:'80% 48%',pages:[
{ko:'토끼는 학교에 가요.',vi:'Tokki đến trường.',words:['토끼','학교'],position:'80% 45%',note:'Hôm nay là ngày đầu tiên Tokki tới ngôi trường ở làng Mây.'},
{ko:'“안녕하세요!”',vi:'“Xin chào!”',words:['안녕하세요'],position:'75% 50%',note:'Tokki nhìn thấy Haru. Chỉ cần một lời chào để làm quen.'},
{ko:'“책을 읽어요.”',vi:'“Mình cùng đọc sách nhé.”',words:['책','읽어요'],position:'78% 50%',note:'Haru mở một quyển sách với nhiều hình vẽ đẹp.'},
{ko:'“감사합니다!”',vi:'“Cảm ơn bạn!”',words:['감사합니다'],position:'80% 48%',note:'Mỗi người bạn có một câu chuyện để kể. Câu chuyện tiếp theo sẽ là của bạn!'}
],question:'Tokki làm gì khi gặp bạn mới?',options:['Nói lời chào','Trốn sau cánh cửa','Bỏ đi'],answer:0}
];
const GAMES=[
{id:'letters',title:'Xưởng ghép chữ',emoji:'🧩',description:'Chọn những mảnh chữ để tạo âm tiết.',skill:'Hangul',activity:q('compose','Tạo âm tiết 가 từ hai mảnh chữ.',['ㅏ','ㄴ','ㄱ','ㅗ'],['ㄱ','ㅏ'],'가','Chọn ㄱ, sau đó chọn ㅏ.','ㄱ + ㅏ = 가!',{tokens:['ㅏ','ㄴ','ㄱ','ㅗ']})},
{id:'picture',title:'Túi đồ bí mật',emoji:'🎒',description:'Tìm từ tiếng Hàn sau mỗi bức hình.',skill:'Từ vựng',activity:q('picture','Trong túi có một quả táo. Từ nào đúng?',['학교','사과','물'],1,'사과','Từ có hai âm tiết: 사 và 과.','사과 là quả táo.',{picture:'🍎'})},
{id:'listen',title:'Gợn sóng thì thầm',emoji:'🎧',description:'Nghe thật kỹ rồi chọn một người bạn.',skill:'Lắng nghe',activity:q('listen','Ai đang được gọi tên?',['🐱','🐰','🐶'],1,'토끼','Đó là người bạn đồng hành có đôi tai dài.','토끼 là con thỏ.')},
{id:'match',title:'Những cặp bạn thân',emoji:'🍃',description:'Kết nối từ và nghĩa bằng những chiếc lá.',skill:'Ghi nhớ',activity:q('match','Tìm ba cặp bạn thân.',[],null,'사과','Chọn từ tiếng Hàn rồi chọn nghĩa tương ứng.','Cả ba cặp đã tìm được nhau!',{pairs:[['사과','🍎 Quả táo'],['물','💧 Nước'],['책','📖 Quyển sách']]})},
{id:'sentence',title:'Chuyến tàu câu chữ',emoji:'🚂',description:'Đưa các toa từ về đúng thứ tự.',skill:'Câu đơn giản',activity:q('arrange','Xếp câu “Mình ăn táo.”',['먹어요','사과를'],['사과를','먹어요'],'사과를 먹어요','사과를 đứng trước 먹어요.','사과를 먹어요. Mình ăn táo.',{tokens:['먹어요','사과를']})},
{id:'chat',title:'Quán trà của Haru',emoji:'🍵',description:'Chọn câu nói cho một buổi gặp vui.',skill:'Hội thoại',activity:q('dialogue','Haru đưa bánh cho bạn. Bạn đáp lại…',['감사합니다!','학교!','물!'],0,'감사합니다','Mình nói lời cảm ơn khi được tặng quà.','감사합니다! Cảm ơn bạn.',{speaker:'🐻 Haru'})},
{id:'find',title:'Thám tử khu rừng',emoji:'🔎',description:'Tìm đồ vật theo lời nhắn tiếng Hàn.',skill:'Nghe & tìm',activity:q('find','Hãy tìm “책” trong giỏ đồ.',['🍎','🥛','📖'],2,'책','Đó là một đồ vật có những trang giấy.','책 là quyển sách.')},
{id:'story',title:'Người giữ hạt sáng',emoji:'🌱',description:'Giải nhiệm vụ cuối câu chuyện của Tokki.',skill:'Đọc hiểu',activity:q('choice','Tokki cần gì để tưới hạt giống?',['물 — Nước','책 — Sách','연필 — Bút chì'],0,'물','Hạt giống cần được tưới để lớn lên.','물 là nước. Hạt sáng đã lớn thêm một chút!')}
];
const CMS_TABS=[['lessons','Bài học'],['areas','Vùng & nhiệm vụ'],['vocabulary','Từ vựng'],['stories','Truyện & bản dịch'],['media','Hình & âm thanh'],['users','Tài khoản & quyền'],['feedback','Phản hồi'],['analytics','Thống kê']];
