// Dữ liệu 50 sách. Đổi đường dẫn "image" để thay ảnh bìa (ví dụ images/01.png)
const BOOKS = [
 {
  "id": 1,
  "title": "Mắt Biếc",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Lãng mạn",
  "publisher": "NXB Trẻ",
  "price": 120000,
  "image": "images/01.png",
  "desc": "Câu chuyện tình yêu đơn phương trong sáng, day dứt của tuổi học trò, gắn liền với những ký ức thanh xuân."
 },
 {
  "id": 2,
  "title": "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Lãng mạn",
  "publisher": "NXB Trẻ",
  "price": 120000,
  "image": "images/02.png",
  "desc": "Bức tranh tuổi thơ miền quê Việt Nam với tình anh em, tình bạn và những rung động đầu đời."
 },
 {
  "id": 3,
  "title": "Cô Gái Đến Từ Hôm Qua",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Lãng mạn",
  "publisher": "NXB Trẻ",
  "price": 110000,
  "image": "images/03.png",
  "desc": "Một câu chuyện nhẹ nhàng về tình yêu học trò, những kỷ niệm và sự trưởng thành."
 },
 {
  "id": 4,
  "title": "Ngày Xưa Có Một Chuyện Tình",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Lãng mạn",
  "publisher": "NXB Trẻ",
  "price": 120000,
  "image": "images/04.png",
  "desc": "Tình yêu, tình bạn và những lựa chọn khiến con người trưởng thành."
 },
 {
  "id": 5,
  "title": "Bên Nhau Trọn Đời",
  "author": "Cố Mạn",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 106000,
  "image": "images/05.png",
  "desc": "Chuyện tình kéo dài qua năm tháng, thử thách bởi xa cách và hiểu lầm."
 },
 {
  "id": 6,
  "title": "Yêu Em Từ Cái Nhìn Đầu Tiên",
  "author": "Cố Mạn",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 135000,
  "image": "images/06.png",
  "desc": "Tình yêu bắt đầu từ thế giới trò chơi trực tuyến và phát triển ngoài đời."
 },
 {
  "id": 7,
  "title": "Anh Có Thích Nước Mỹ Không?",
  "author": "Tân Di Ổ",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 125000,
  "image": "images/07.png",
  "desc": "Câu chuyện về tuổi trẻ, tình yêu, sự lựa chọn và tiếc nuối."
 },
 {
  "id": 8,
  "title": "Hóa Ra Anh Vẫn Ở Đây",
  "author": "Tân Di Ổ",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 130000,
  "image": "images/08.png",
  "desc": "Một chuyện tình nhiều biến cố, nơi ký ức cũ luôn níu giữ hai con người."
 },
 {
  "id": 9,
  "title": "Nếu Gặp Người Ấy Cho Tôi Gửi Lời Chào",
  "author": "Ichikawa Takuji",
  "genre": "Lãng mạn",
  "publisher": "NXB Trẻ",
  "price": 95000,
  "image": "images/09.png",
  "desc": "Những câu chuyện tình cảm đan xen nỗi nhớ, sự chia xa và điều chưa kịp nói."
 },
 {
  "id": 10,
  "title": "Đồi Gió Hú",
  "author": "Emily Brontë",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 148000,
  "image": "images/10.png",
  "desc": "Chuyện tình mãnh liệt, ám ảnh và đầy bi kịch."
 },
 {
  "id": 11,
  "title": "Jane Eyre",
  "author": "Charlotte Brontë",
  "genre": "Lãng mạn",
  "publisher": "NXB Văn Học",
  "price": 145000,
  "image": "images/11.png",
  "desc": "Hành trình tìm kiếm tình yêu, lòng tự trọng và sự độc lập."
 },
 {
  "id": 12,
  "title": "Nhà Giả Kim",
  "author": "Paulo Coelho",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Hội Nhà Văn",
  "price": 95000,
  "image": "images/12.png",
  "desc": "Hành trình phiêu lưu của Santiago đi tìm kho báu và khám phá ý nghĩa ước mơ."
 },
 {
  "id": 13,
  "title": "Cây Cam Ngọt Của Tôi",
  "author": "José Mauro de Vasconcelos",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Hội Nhà Văn",
  "price": 125000,
  "image": "images/13.png",
  "desc": "Câu chuyện cảm động về tuổi thơ và tình thương."
 },
 {
  "id": 14,
  "title": "Không Gia Đình",
  "author": "Hector Malot",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 160000,
  "image": "images/14.png",
  "desc": "Cuộc hành trình của cậu bé Rémi qua nhiều vùng đất."
 },
 {
  "id": 15,
  "title": "Hai Số Phận",
  "author": "Jeffrey Archer",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Lao Động",
  "price": 295000,
  "image": "images/15.png",
  "desc": "Hai cuộc đời trái ngược được kết nối bởi tham vọng và biến cố."
 },
 {
  "id": 16,
  "title": "Ông Già Và Biển Cả",
  "author": "Ernest Hemingway",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 62000,
  "image": "images/16.png",
  "desc": "Cuộc chiến kiên cường giữa ngư dân già và cá kiếm khổng lồ."
 },
 {
  "id": 17,
  "title": "Cuốn Theo Chiều Gió",
  "author": "Margaret Mitchell",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 180000,
  "image": "images/17.png",
  "desc": "Bức tranh tình yêu và cuộc sống giữa biến động chiến tranh."
 },
 {
  "id": 18,
  "title": "Những Người Khốn Khổ",
  "author": "Victor Hugo",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 250000,
  "image": "images/18.png",
  "desc": "Tác phẩm phản ánh số phận con người, công lý và lòng nhân ái."
 },
 {
  "id": 19,
  "title": "Bố Già",
  "author": "Mario Puzo",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 180000,
  "image": "images/19.png",
  "desc": "Thế giới mafia với quyền lực và lòng trung thành."
 },
 {
  "id": 20,
  "title": "Nỗi Buồn Chiến Tranh",
  "author": "Bảo Ninh",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Trẻ",
  "price": 150000,
  "image": "images/20.png",
  "desc": "Góc nhìn sâu sắc về tổn thương tinh thần do chiến tranh để lại."
 },
 {
  "id": 21,
  "title": "Số Đỏ",
  "author": "Vũ Trọng Phụng",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 85000,
  "image": "images/21.png",
  "desc": "Bức tranh châm biếm xã hội thành thị."
 },
 {
  "id": 22,
  "title": "Tuổi Thơ Dữ Dội",
  "author": "Phùng Quán",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Kim Đồng",
  "price": 180000,
  "image": "images/22.png",
  "desc": "Những thiếu niên tham gia kháng chiến với lòng dũng cảm."
 },
 {
  "id": 23,
  "title": "Thép Đã Tôi Thế Đấy",
  "author": "Nikolai Ostrovsky",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 145000,
  "image": "images/23.png",
  "desc": "Hành trình trưởng thành và lý tưởng sống của Pavel."
 },
 {
  "id": 24,
  "title": "Chúa Tể Những Chiếc Nhẫn",
  "author": "J. R. R. Tolkien",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Trẻ",
  "price": 250000,
  "image": "images/24.png",
  "desc": "Cuộc phiêu lưu kỳ ảo nhằm bảo vệ thế giới."
 },
 {
  "id": 25,
  "title": "Hoàng Tử Bé",
  "author": "Antoine de Saint-Exupéry",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Hội Nhà Văn",
  "price": 75000,
  "image": "images/25.png",
  "desc": "Câu chuyện kỳ ảo về chuyến du hành của một hoàng tử nhỏ qua các hành tinh, gửi gắm những thông điệp sâu sắc về tình yêu, tình bạn và giá trị cuộc sống."
 },
 {
  "id": 26,
  "title": "Ngôi Nhà Ma Ám",
  "author": "Shirley Jackson",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 75000,
  "image": "images/26.png",
  "desc": "Một nhóm người đến khảo sát ngôi nhà Hill House nổi tiếng với những hiện tượng siêu nhiên. Những bí mật đáng sợ dần xuất hiện, tạo nên bầu không khí ám ảnh và căng thẳng."
 },
 {
  "id": 27,
  "title": "Gã Hề Ma Quái (IT)",
  "author": "Stephen King",
  "genre": "Kinh dị",
  "publisher": "NXB Hội Nhà Văn",
  "price": 250000,
  "image": "images/27.png",
  "desc": "Một nhóm trẻ đối mặt với thực thể đáng sợ mang hình dạng chú hề."
 },
 {
  "id": 28,
  "title": "Thị Kiến (The Shining)",
  "author": "Stephen King",
  "genre": "Kinh dị",
  "publisher": "NXB Hội Nhà Văn",
  "price": 180000,
  "image": "images/28.png",
  "desc": "Gia đình bị ám ảnh trong khách sạn hẻo lánh."
 },
 {
  "id": 29,
  "title": "Chiếc Máy Bay Đánh Chữ Đẫm Máu Ở Vùng Núi Tuyết (Misery)",
  "author": "Stephen King",
  "genre": "Kinh dị",
  "publisher": "NXB Hội Nhà Văn",
  "price": 165000,
  "image": "images/29.png",
  "desc": "Nhà văn bị giam giữ bởi người hâm mộ cuồng nhiệt."
 },
 {
  "id": 30,
  "title": "Nghĩa Địa Thú Cưng (Pet Sematary)",
  "author": "Stephen King",
  "genre": "Kinh dị",
  "publisher": "NXB Hội Nhà Văn",
  "price": 190000,
  "image": "images/30.png",
  "desc": "Nghĩa địa bí ẩn hồi sinh người chết với hậu quả đáng sợ."
 },
 {
  "id": 31,
  "title": "Dracula",
  "author": "Bram Stoker",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 145000,
  "image": "images/31.png",
  "desc": "Câu chuyện kinh điển về bá tước ma cà rồng."
 },
 {
  "id": 32,
  "title": "Frankenstein",
  "author": "Mary Shelley",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 120000,
  "image": "images/32.png",
  "desc": "Nhà khoa học tạo ra sinh vật nhân tạo và hậu quả."
 },
 {
  "id": 33,
  "title": "Tiếng Gọi Nơi Hoang Dã",
  "author": "Jack London",
  "genre": "Tiểu thuyết",
  "publisher": "NXB Văn Học",
  "price": 90000,
  "image": "images/33.png",
  "desc": "Hành trình sinh tồn của chú chó Buck."
 },
 {
  "id": 34,
  "title": "Căn Phòng Khóa",
  "author": "Emma Donoghue",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 135000,
  "image": "images/34.png",
  "desc": "Câu chuyện bí ẩn xoay quanh căn phòng kín."
 },
 {
  "id": 35,
  "title": "Cô Gái Trên Tàu",
  "author": "Paula Hawkins",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 150000,
  "image": "images/35.png",
  "desc": "Một vụ mất tích bí ẩn và những bí mật nguy hiểm."
 },
 {
  "id": 36,
  "title": "Sự Im Lặng Của Bầy Cừu",
  "author": "Thomas Harris",
  "genre": "Kinh dị",
  "publisher": "NXB Văn Học",
  "price": 160000,
  "image": "images/36.png",
  "desc": "Cuộc điều tra tâm lý tội phạm căng thẳng."
 },
 {
  "id": 37,
  "title": "Án Mạng Trên Chuyến Tàu Tốc Hành Phương Đông",
  "author": "Agatha Christie",
  "genre": "Kinh dị",
  "publisher": "NXB Trẻ",
  "price": 120000,
  "image": "images/37.png",
  "desc": "Thám tử Poirot điều tra vụ án mạng nổi tiếng."
 },
 {
  "id": 38,
  "title": "Và Rồi Chẳng Còn Ai",
  "author": "Agatha Christie",
  "genre": "Kinh dị",
  "publisher": "NXB Trẻ",
  "price": 130000,
  "image": "images/38.png",
  "desc": "Mười người mắc kẹt trên đảo và đối mặt cái chết bí ẩn."
 },
 {
  "id": 39,
  "title": "Thú Tội",
  "author": "Minato Kanae",
  "genre": "Kinh dị",
  "publisher": "NXB Nhà Văn",
  "price": 85000,
  "image": "images/39.png",
  "desc": "Một câu chuyện tâm lý kinh dị, ớn lạnh, thuyết phục, gây bất ngờ không chỉ một lần...Day dứt, tàn nhẫn và choáng váng."
 },
 {
  "id": 40,
  "title": "Ba Chàng Ngốc",
  "author": "Chetan Bhagat",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 120000,
  "image": "images/40.png",
  "desc": "Ba người bạn đối mặt với áp lực học tập và cuộc sống."
 },
 {
  "id": 41,
  "title": "Nhật Ký Chú Bé Nhút Nhát",
  "author": "Jeff Kinney",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 75000,
  "image": "images/41.png",
  "desc": "Những tình huống dở khóc dở cười trong học đường."
 },
 {
  "id": 42,
  "title": "Những Cuộc Phiêu Lưu Của Tom Sawyer",
  "author": "Mark Twain",
  "genre": "Hài kịch",
  "publisher": "NXB Kim Đồng",
  "price": 95000,
  "image": "images/42.png",
  "desc": "Những trò nghịch ngợm và chuyến phiêu lưu thú vị."
 },
 {
  "id": 43,
  "title": "Những Cuộc Phiêu Lưu Của Huckleberry Finn",
  "author": "Mark Twain",
  "genre": "Hài kịch",
  "publisher": "NXB Kim Đồng",
  "price": 110000,
  "image": "images/43.png",
  "desc": "Hành trình đầy tình huống bất ngờ trên sông Mississippi."
 },
 {
  "id": 44,
  "title": "Tôi Là Bêtô",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Hài kịch",
  "publisher": "NXB Trẻ",
  "price": 95000,
  "image": "images/44.png",
  "desc": "Những câu chuyện đời thường đáng yêu qua góc nhìn của chú chó."
 },
 {
  "id": 45,
  "title": "Cho Tôi Xin Một Vé Đi Tuổi Thơ",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Hài kịch",
  "publisher": "NXB Trẻ",
  "price": 100000,
  "image": "images/45.png",
  "desc": "Những suy nghĩ hóm hỉnh về tuổi thơ."
 },
 {
  "id": 46,
  "title": "Kính Vạn Hoa",
  "author": "Nguyễn Nhật Ánh",
  "genre": "Hài kịch",
  "publisher": "NXB Kim Đồng",
  "price": 120000,
  "image": "images/46.png",
  "desc": "Những câu chuyện học trò vui nhộn."
 },
 {
  "id": 47,
  "title": "Truyện Cười Dân Gian Việt Nam",
  "author": "Nguyễn Kim Sơn",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 65000,
  "image": "images/47.png",
  "desc": "Tuyển tập truyện cười dân gian."
 },
 {
  "id": 48,
  "title": "Ba Người Đàn Ông Trong Một Chiếc Thuyền",
  "author": "Jerome K. Jerome",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 130000,
  "image": "images/48.png",
  "desc": "Chuyến du lịch đường sông đầy tình huống hài hước."
 },
 {
  "id": 49,
  "title": "Gulliver Du Ký",
  "author": "Jonathan Swift",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 125000,
  "image": "images/49.png",
  "desc": "Những chuyến phiêu lưu kỳ lạ đến vùng đất mới."
 },
 {
  "id": 50,
  "title": "Alice Ở Xứ Sở Diệu Kỳ",
  "author": "Lewis Carroll",
  "genre": "Hài kịch",
  "publisher": "NXB Văn Học",
  "price": 100000,
  "image": "images/50.png",
  "desc": "Cuộc phiêu lưu kỳ ảo với những nhân vật kỳ quặc."
 }
];
