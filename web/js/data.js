/* Màu riêng cho một số môn, các môn còn lại lấy màu theo mã. */
const TONE = { ET2060E: 'olive', ET2101E: 'clay', AC2040E: 'slate', PH1026: 'ember', SSH1111: 'olive', ET2022: 'slate', ED3220: 'clay' };
/* Ảnh nền: giấy phép Unsplash, dùng miễn phí. */
const SCENES = [
  { id: 'betong', name: 'Biệt thự bê tông', by: 'D5 Render', page: 'a-car-is-parked-in-front-of-a-modern-house-80dI7S2Kodo', img: '1682681857663-7a5cf876ad1a', mode: 'day' },
  { id: 'cucquang', name: 'Cực quang Bắc Âu', kind: 'aurora', by: 'David Becker', page: 'a-green-and-white-aurora-bore-above-a-mountain-range-Ct6C0bsMUvI', img: '1649452815618-1f359a5b3d14', mode: 'night' },
  { id: 'bancong', name: 'Ban công nhìn núi', by: 'Luca Schweizer', page: 'modern-house-balcony-overlooks-a-mountain-landscape-koX6Pwna4KU', img: '1768765170694-9df20303257f', mode: 'day' },
  { id: 'langchai', name: 'Làng chài Na Uy', kind: 'aurora', by: 'Keith Häsler', page: 'northern-lights-over-snow-capped-mountains-and-village-gAlCSCoa_j4', img: '1767076375923-afcbc92bc5a3', mode: 'night' },
  { id: 'chieutoi', name: 'Ô cửa sáng đèn', by: 'Sean Thoman', page: 'a-building-with-a-lot-of-windows-at-sunset-qPkl0OLdEAs', img: '1729353908342-176a51a4d4e7', mode: 'night' },
  { id: 'bobien', name: 'Bờ biển đầy sao', kind: 'aurora', by: 'Sami Matias Breilin', page: 'aurora-borealis-t6xpHxXxC90', img: '1570470767483-286963cb60cf', mode: 'night' },
  { id: 'songnui', name: 'Sông dưới núi tuyết', by: 'Simon Spring', page: 'a-river-running-through-a-lush-green-valley-WgEx-9nHuyg', img: '1686922187941-2a63394fe5ed', mode: 'day' },
  { id: 'vomsang', name: 'Vòm sáng Iceland', kind: 'aurora', by: 'Matze Weiss', page: 'a-green-and-purple-aurora-over-a-mountain-range-X5FTJs_eBO0', img: '1634661522215-9441dbd96083', mode: 'night' },
  { id: 'matterhorn', name: 'Hồ dưới đỉnh Matterhorn', by: 'Pingchuan Ma', page: 'matterhorn-mountain-reflecting-in-alpine-lake-ckmLChpahLY', img: '1795852966462-cd9558053fe0', mode: 'day' },
  { id: 'rangtim', name: 'Ráng tím trên hồ', kind: 'aurora', by: 'Jonatan Pie', page: 'aurora-borealis-over-dark-mountain-lake-e2MnKlEFcTg', img: '1504858700536-882c978a3464', mode: 'night' },
  { id: 'phongkhach', name: 'Phòng khách kính', kind: 'city', by: 'Kalaman', page: 'a-living-room-filled-with-furniture-and-large-windows-K0jO51c8K2s', img: '1699225741963-5e8e15e40719', two: ['city-with-high-rise-buildings-during-night-time-THbc_EQrgEI', 'Andres Garcia'], mode: 'night' },
  { id: 'gockinh', name: 'Góc kính chạng vạng', kind: 'city', by: 'Caroline Ross', page: 'a-room-with-a-view-of-a-city-at-night-817moHz0Tdc', img: '1712111891126-8496eb91f0a0', mode: 'night' },
  { id: 'bandoc', name: 'Bàn đọc sách bên cửa sổ', kind: 'film', by: 'camilatpb', page: 'rain-rainy-night-window-319697', film: 'js/canh/bandoc', mode: 'night' },
  { id: 'meongu', name: 'Mèo ngủ trên chồng sách', kind: 'film', by: 'TuneZoro', page: 'anime-illustration-cat-sleeping-345856', film: 'js/canh/meongu', mode: 'night' },
  { id: 'bep', name: 'Căn bếp giữa rừng mưa', kind: 'film', by: 'Phile-Rain', page: 'cabin-interior-room-window-forest-153221', film: 'js/canh/bep', mode: 'night', at: { glow: .62 } },
  { id: 'losuoi', name: 'Phòng khách bên lò sưởi', kind: 'film', by: 'Pixy323', page: 'fireplace-fire-rain-nighttime-332723', film: 'js/canh/losuoi', mode: 'night', at: { glow: .72 } },
];
/* Trang tạm ẩn. Bỏ mã khỏi HIDE là trang hiện lại, dữ liệu Notebook vẫn còn nguyên trong trình duyệt. */
const HIDE = ['notebook', 'notes'], nbOn = !HIDE.includes('notebook');
const NAV = [
  ['home', 'Trang chủ', 'M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z'],
  ['timetable', 'Thời khóa biểu', 'M5 6.5h14V20H5zM5 10.5h14M9 4v4M15 4v4'],
  ['gpa', 'GPA, CPA', 'M4.5 19.5h15M7 16v-4M12 16V8.5M17 16V5'],
  ['courses', 'Môn học', 'M4.5 5.5h6v6h-6zM13.5 5.5h6v6h-6zM4.5 14h6v6h-6zM13.5 14h6v6h-6z'],
  ['notebook', 'Notebook', 'M7 4h11v16H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 8.5h5.5M9 12h5.5M5 16.5h13'],
  ['plan', 'To-do list', 'M5 6h2M5 12h2M5 18h2M10.500 6H19M10.500 12H19M10.500 18H16'],
  ['practice', 'Luyện tập', 'M12 4a8 8 0 1 0 8 8M12 8a4 4 0 1 0 4 4M12 12l7.5-7.5M16 5v3h3'],
  ['notes', 'Ghi chú', 'M5 5h14v9.5L14 20H5zM14 20v-5.5h5M8.5 9h7M8.5 12.5h4'],
  ['roadmap', 'Roadmap', 'M6.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5'],
].filter(n => !HIDE.includes(n[0]));
