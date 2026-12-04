// Language.js - Từ điển dữ liệu ngữ nghĩa (Actions, Targets, Modifiers)
module.exports = {
  actions: {
    CREATE: [
      "tạo", "tạo ra", "tạo mới", "tạo nên", "tạo thành", "tạo lập", "tạo dựng", "tạo cụm",
      "tạo hệ thống", "tạo script", "tạo ui", "tạo gui", "tạo map", "tạo màn", "tạo vòng",
      "tạo boss", "tạo npc", "tạo item", "tạo vật phẩm", "tạo hiệu ứng", "tạo âm thanh",
      "tạo nhạc", "tạo menu", "tạo bảng", "tạo danh sách", "tạo form", "tạo class", "tạo hàm",
      "làm", "làm ra", "làm mới", "làm nên", "làm thành", "làm cho", "làm thêm", "làm lại",
      "viết", "viết ra", "viết code", "viết script", "viết hàm", "viết thêm", "viết mới",
      "code", "lập trình", "sinh", "sinh ra", "phát sinh", "gen", "generate", "xây", "xây dựng",
      "xây nên", "xây thêm", "dựng", "dựng lên", "dựng nên", "khởi tạo", "init", "initialize",
      "new", "make", "build", "create", "spawn", "triệu hồi", "xuất", "xuất ra", "xuất hiện",
      "render", "vẽ", "vẽ ra", "thiết kế", "design", "setup", "cài đặt", "đặt", "đặt ra",
      "đặt tên", "lắp", "lắp ráp", "lắp đặt", "ghép", "ghép nối", "bày ra", "cho ra", "ra lệnh tạo"
    ],
    DELETE: [
      "xóa", "xoá", "xóa bỏ", "xoá bỏ", "xóa hết", "xoá hết", "xóa sạch", "xoá sạch",
      "xóa đi", "xoá đi", "xóa luôn", "xoá luôn", "xóa toàn bộ", "xóa tất cả", "xóa trắng",
      "xóa sổ", "xóa hẳn", "xóa gọn", "bỏ", "bỏ đi", "bỏ hết", "bỏ luôn", "bỏ qua", "bỏ hẳn",
      "vứt", "vứt bỏ", "vứt đi", "vứt hết", "vứt luôn", "loại bỏ", "loại ra", "loại khỏi",
      "huỷ", "hủy", "hủy bỏ", "huỷ bỏ", "hủy hết", "destroy", "delete", "clear", "clean",
      "purge", "wipe", "erase", "remove", "drop", "dẹp", "dẹp bỏ", "dẹp hết", "dẹp luôn",
      "dọn", "dọn sạch", "dọn dẹp", "dọn hết", "thu hồi", "gỡ bỏ", "gỡ hết", "triệt tiêu",
      "phá", "phá hủy", "phá huỷ", "phá bỏ", "đập", "đập bỏ", "đập phá", "tháo", "tháo dỡ",
      "tháo gỡ", "tắt đi", "tắt hết", "ẩn đi", "ẩn hết", "ẩn luôn", "reset"
    ],
    ADD: [
      "thêm", "thêm vào", "thêm mới", "thêm vô", "thêm nữa", "thêm tiếp", "thêm lên",
      "thêm xuống", "thêm bên cạnh", "bổ sung", "bổ sung thêm", "chèn", "chèn vào", "chèn thêm",
      "add", "insert", "nối", "nối vào", "nối thêm", "append", "push", "attach", "gắn",
      "gắn vào", "gắn thêm", "kết nối", "nhét", "nhét vào", "nhét thêm", "bỏ thêm", "cho thêm",
      "lấy thêm", "cộng thêm", "tăng thêm", "nhân thêm", "đưa vào", "đưa thêm", "thêm item",
      "thêm nút", "thêm chữ", "thêm khung", "thêm khối", "thêm hiệu ứng", "thêm sự kiện"
    ],
    REMOVE: [
      "bớt", "bớt đi", "bớt lại", "gỡ", "gỡ ra", "gỡ bớt", "bỏ bớt", "bỏ bớt đi", "trừ",
      "trừ đi", "trừ bớt", "xóa bớt", "xoá bớt", "remove", "pop", "splice", "extract",
      "tách", "tách ra", "tách bỏ", "rút", "rút ra", "rút bớt", "giảm bớt", "giảm đi",
      "cắt", "cắt bớt", "cắt bỏ", "cắt ra", "lấy ra", "lấy bớt", "bỏ ra ngoài", "rút gọn", "lược bỏ"
    ],
    UPDATE: [
      "sửa", "sửa lại", "sửa chữa", "sửa đổi", "sửa cho", "thay đổi", "thay", "thay thế",
      "thay bằng", "thay thành", "chỉnh", "chỉnh sửa", "chỉnh lại", "chỉnh cho", "đổi",
      "đổi lại", "đổi tên", "đổi màu", "đổi kích thước", "đổi size", "đổi vị trí", "đổi chỗ",
      "đổi kiểu", "đổi dạng", "đổi hướng", "đổi giá trị", "update", "fix", "patch", "edit",
      "modify", "change", "set", "config", "configure", "tinh chỉnh", "cập nhật", "nâng cấp",
      "upgrade", "refactor", "tối ưu", "optimize", "format", "canh lại", "căn chỉnh",
      "căn lề", "căn giữa", "di chuyển", "move", "rotate", "xoay", "quay", "scale", "phóng to",
      "thu nhỏ", "đảo", "lật", "bật", "tắt", "toggle", "dí", "đuổi", "rượt", "chase", "follow"
    ]
  },

  targets: {
    BUTTON: [
      "button", "nút", "nút bấm", "nut", "btn", "imagebutton", "textbutton", "nút nhấn",
      "nút điều khiển", "nút chức năng", "nút mở", "nút đóng", "nút tắt", "nút bật", "nút chơi",
      "nút play", "nút start", "nút exit", "nút thoát", "nút lưu", "nút save", "nút gửi",
      "nút submit", "nút xác nhận", "nút hủy", "nút huỷ", "nút mua", "nút bán", "nút nhảy",
      "nút bắn", "nút chạy", "nút tấn công", "nút skill", "nút chiêu", "nút nạp", "nút đổi"
    ],
    LABEL: [
      "label", "textlabel", "chữ", "text", "văn bản", "dòng chữ", "tiêu đề", "title",
      "heading", "nhãn", "nhãn dán", "caption", "mô tả", "description", "desc", "chú thích",
      "nội dung", "đoạn văn", "paragraph", "điểm", "score", "hp", "máu", "thanh máu",
      "tên", "name", "đồng hồ", "timer", "thông báo", "notification", "alert", "toast",
      "badge", "tag", "counter", "bộ đếm", "số lượng", "amount", "giá", "price", "tiền"
    ],
    FRAME: [
      "frame", "khung", "bảng", "hộp", "container", "panel", "box", "screengui", "gui",
      "ui", "menu", "cửa sổ", "window", "modal", "popup", "dialog", "card", "thẻ", "tab",
      "sidebar", "navbar", "thanh công cụ", "toolbar", "header", "footer", "list", "danh sách",
      "grid", "lưới", "scroll", "scrollingframe", "khung cuộn", "khung chat", "khung shop",
      "khung inventory", "khung túi đồ", "khung cài đặt", "khung setting", "khung thông tin"
    ],
    PART: [
      "part", "khối", "vật thể", "brick", "cục", "viên gạch", "block", "meshpart",
      "wedgepart", "cornerwedgepart", "union", "model", "mô hình", "sàn", "floor", "nền",
      "ground", "tường", "wall", "cửa", "door", "cầu thang", "stairs", "cột", "pillar",
      "trụ", "cây", "tree", "đá", "rock", "bẫy", "trap", "spawnlocation", "điểm hồi sinh",
      "checkpoint", "vùng", "zone", "hitbox", "vùng va chạm", "đạn", "bullet", "xe", "vehicle",
      "máy bay", "tàu", "thuyền", "nhà", "house", "căn cứ", "base", "cầu", "bridge", "rương", "chest"
    ],
    RIG: [
      "rig", "dummy", "nhân vật", "character", "người chơi", "player", "npc", "boss",
      "quái", "quái vật", "monster", "enemy", "kẻ địch", "bot", "ai", "đồng đội", "ally",
      "humanoid", "humanoidrootpart", "torso", "head", "đầu", "thân", "tay", "chân",
      "r6", "r15", "khung xương", "skeleton", "avatar", "thú cưng", "pet", "minion", "đệ"
    ],
    EVENT: [
      "sự kiện", "event", "click", "mousebutton1click", "mousebutton2click", "activated",
      "bấm", "nhấn", "chạm", "touched", "touch", "touchstarted", "touchended", "hover",
      "mousehover", "mouseenter", "mouseleave", "inputbegan", "inputended", "inputchanged",
      "keypressed", "phím bấm", "keydown", "keyup", "changed", "propertychanged",
      "childadded", "childremoved", "playeradded", "playerremoving", "characteradded",
      "died", "chết", "hồi sinh", "respawn", "heartbeat", "renderstepped", "remoteevent",
      "remote", "remotefunction", "bindableevent", "bindable", "trigger", "kích hoạt", "connect"
    ]
  },

  modifiers: {
    RAINBOW: [
      "rainbow", "cầu vồng", "7 màu", "bảy màu", "đổi màu", "đổi màu liên tục",
      "đổi màu mượt", "màu cầu vồng", "rgb", "led", "màu sắc", "nhấp nháy màu",
      "chuyển màu", "gradient", "loang màu", "hào quang màu", "màu rgb", "hiệu ứng cầu vồng",
      "chạy màu", "xoay màu", "màu rực rỡ", "nhiều màu", "đa sắc", "sắc màu", "màu chạy",
      "rgb chạy", "led chạy", "đổi màu tự động", "đổi màu chậm", "đổi màu nhanh", "màu biến đổi"
    ],
    CORNER: [
      "bo góc", "bo tròn", "tròn", "uicorner", "góc bo", "góc tròn", "mềm góc", "cong góc",
      "hình tròn", "circle", "round", "rounded", "bo viền tròn", "bo tròn góc", "tròn trịa",
      "không góc nhọn", "bớt góc", "làm tròn", "corner", "radius", "bo cạnh", "viền tròn",
      "bo góc nhẹ", "bo góc mạnh", "bo góc hết cỡ", "hình bầu dục", "pill", "viên thuốc"
    ],
    COLOR_RED: [
      "đỏ", "red", "màu đỏ", "đỏ tươi", "đỏ đậm", "đỏ đô", "đỏ cờ", "đỏ máu", "đỏ rực",
      "đỏ chót", "đỏ hồng", "đỏ cam", "đỏ thẫm", "đỏ sẫm", "crimson", "scarlet", "ruby",
      "maroon", "màu đỏ tươi", "màu đỏ đậm", "sắc đỏ", "tông đỏ", "đỏ gạch", "đỏ son", "đỏ rượu"
    ],
    COLOR_GREEN: [
      "xanh lá", "xanh lá cây", "green", "màu xanh lá", "màu xanh lá cây", "xanh rêu",
      "xanh ngọc", "xanh mint", "xanh chuối", "xanh non", "xanh cốm", "xanh lục", "xanh đậm lá",
      "lime", "emerald", "forest", "olive", "sage", "teal", "sắc xanh lá", "tông xanh lá",
      "xanh chanh", "xanh bơ", "xanh rêu đậm", "xanh ngọc bích", "xanh lá mạ"
    ],
    COLOR_BLUE: [
      "xanh dương", "xanh biển", "blue", "màu xanh dương", "màu xanh biển", "xanh da trời",
      "xanh trời", "xanh nước biển", "xanh thẫm", "xanh sẫm", "sky", "navy", "xanh đậm",
      "xanh coban", "cobalt", "cyan", "xanh lơ", "xanh băng", "indigo", "royal", "tông xanh",
      "xanh lam", "xanh dương đậm", "xanh biển nhạt", "xanh pastel", "xanh sapphire"
    ],
    COLOR_YELLOW: [
      "vàng", "yellow", "màu vàng", "vàng tươi", "vàng đậm", "vàng chanh", "vàng nghệ",
      "vàng cam", "vàng gold", "gold", "golden", "vàng óng", "vàng rực", "vàng nhạt",
      "vàng kem", "vàng đồng", "amber", "tông vàng", "sắc vàng", "vàng chói", "vàng mù tạt"
    ],
    COLOR_PURPLE: [
      "tím", "purple", "màu tím", "tím than", "tím đậm", "tím nhạt", "tím hồng", "tím oải hương",
      "lavender", "violet", "magenta", "plum", "orchid", "tím mộng mơ", "tím huế", "tím sẫm",
      "tông tím", "sắc tím", "tím ngắt", "tím lilac"
    ],
    COLOR_ORANGE: [
      "cam", "orange", "màu cam", "cam đậm", "cam nhạt", "cam tươi", "cam đất", "cam cháy",
      "tangerine", "coral", "peach", "màu đào", "tông cam", "sắc cam", "cam đỏ", "cam vàng"
    ],
    COLOR_PINK: [
      "hồng", "pink", "màu hồng", "hồng phấn", "hồng cánh sen", "hồng đậm", "hồng nhạt",
      "hồng pastel", "hotpink", "rose", "màu hoa hồng", "tông hồng", "sắc hồng", "hồng baby"
    ],
    COLOR_WHITE: [
      "trắng", "white", "màu trắng", "trắng tinh", "trắng tuyết", "trắng ngà", "trắng sữa",
      "ivory", "snow", "trắng sáng", "trắng đục", "tông trắng", "sắc trắng"
    ],
    COLOR_BLACK: [
      "đen", "black", "màu đen", "đen tuyền", "đen mun", "đen đậm", "đen nhám", "đen bóng",
      "charcoal", "ebony", "dark", "tối", "màu tối", "tông đen", "sắc đen", "đen xì"
    ],
    COLOR_GRAY: [
      "xám", "gray", "grey", "màu xám", "xám bạc", "silver", "bạc", "xám đậm", "xám nhạt",
      "xám tro", "xám chì", "slate", "tông xám", "sắc xám", "ghi", "màu ghi", "xám ghi"
    ],
    SIZE_BIG: [
      "to", "lớn", "bự", "big", "large", "huge", "giant", "khổng lồ", "rộng", "cao",
      "dày", "phóng lớn", "phóng to", "tăng size", "tăng kích thước", "cỡ lớn", "đại",
      "siêu to", "to đùng", "to lớn", "bự chảng", "rộng lớn", "cao lớn", "quá khổ", "extra large", "xl"
    ],
    SIZE_SMALL: [
      "nhỏ", "bé", "small", "tiny", "mini", "little", "thu nhỏ", "giảm size",
      "giảm kích thước", "cỡ nhỏ", "tiểu", "nhỏ xíu", "bé tí", "bé xíu", "hẹp", "thấp",
      "mỏng", "nhỏ nhắn", "nhỏ bé", "tí hon", "siêu nhỏ", "gọn", "nhỏ gọn", "extra small", "xs"
    ],
    MOVE_CHASE: [
      "dí", "dí theo", "dí sát", "dí liên tục", "đuổi", "đuổi theo", "đuổi kịp", "rượt",
      "rượt theo", "chase", "chasing", "follow", "theo sau", "bám theo", "bám đuôi",
      "đi theo", "chạy theo", "lần theo", "truy đuổi", "săn đuổi", "tìm và dí", "áp sát"
    ],
    MOVE_PATROL: [
      "tuần tra", "đi qua đi lại", "chạy qua lại", "đi tới đi lui", "patrol", "wander",
      "đi lang thang", "lang thang", "dạo quanh", "chạy vòng quanh", "đi tuần", "lượn"
    ],
    MOVE_TO: [
      "di chuyển", "di chuyển tới", "đi tới", "chạy tới", "tiến tới", "tới vị trí",
      "move to", "moveto", "walk to", "walkto", "pathfind", "pathfinding", "tìm đường",
      "dịch chuyển", "teleport", "tp", "dịch chuyển tới", "nhảy tới"
    ],
    TRANSPARENT: [
      "trong suốt", "transparent", "transparency", "mờ", "bán trong suốt", "trong mờ",
      "glassy", "kính", "làm mờ", "giảm độ đục", "nhìn xuyên", "xuyên thấu", "ẩn mờ", "mờ ảo"
    ],
    OPAQUE: [
      "đục", "không trong suốt", "rõ nét", "rõ ràng", "đậm nét", "đặc", "cứng cáp", "solid", "opaque"
    ],
    ANCHORED: [
      "neo", "anchored", "anchor", "cố định", "giữ cố định", "không rơi", "không trôi",
      "không trượt", "đứng yên", "khóa vị trí", "ghim", "pinned", "fixed", "sticky", "static"
    ],
    UNANCHORED: [
      "thả neo", "unanchored", "rơi tự do", "có trọng lực", "rơi xuống", "tự do", "không cố định",
      "lăn", "trượt", "bay", "bồng bềnh", "lơ lửng", "floating", "gravity"
    ],
    COLLIDE_OFF: [
      "xuyên qua", "đi xuyên", "không va chạm", "cancollide false", "nocollide", "xuyên tường",
      "xuyên vật", "không cản", "bỏ va chạm", "tắt va chạm", "phantom", "ghost", "ma"
    ],
    COLLIDE_ON: [
      "có va chạm", "chặn lại", "cản lại", "cancollide true", "collide", "va chạm", "chạm cứng", "rắn chắc"
    ],
    BORDER: [
      "viền", "có viền", "uistroke", "stroke", "border", "khung viền", "đường viền",
      "viền mỏng", "viền dày", "viền sáng", "viền nổi", "outline", "viền ngoài"
    ],
    SHADOW: [
      "bóng", "đổ bóng", "shadow", "dropshadow", "bóng đổ", "có bóng", "hiệu ứng bóng",
      "bóng mờ", "bóng tối", "tạo bóng", "thêm bóng"
    ],
    BOLD: [
      "đậm", "chữ đậm", "in đậm", "bold", "semibold", "extrabold", "heavy", "nét đậm", "chữ dày"
    ],
    ITALIC: [
      "nghiêng", "chữ nghiêng", "in nghiêng", "italic", "xiên", "chữ xiên"
    ],
    ALIGN_CENTER: [
      "giữa", "căn giữa", "canh giữa", "center", "centered", "middle", "chính giữa", "ở giữa", "tâm"
    ],
    ALIGN_LEFT: [
      "trái", "căn trái", "canh trái", "left", "bên trái", "lề trái"
    ],
    ALIGN_RIGHT: [
      "phải", "căn phải", "canh phải", "right", "bên phải", "lề phải"
    ],
    VISIBLE_ON: [
      "hiện", "hiện ra", "hiển thị", "visible", "show", "mở", "bật hiển thị", "cho hiện"
    ],
    VISIBLE_OFF: [
      "ẩn", "ẩn đi", "che đi", "giấu", "giấu đi", "hide", "hidden", "invisible", "tắt hiển thị"
    ],
    ANIMATED: [
      "chuyển động", "động", "animated", "animate", "tween", "tweenservice", "mượt",
      "mượt mà", "nhún", "rung", "lắc", "nhảy", "xoay vòng", "quay đều", "nhấp nháy",
      "pulse", "bounce", "shake", "spin", "slide", "trượt vào", "trượt ra", "fade", "mờ dần"
    ],
    MATERIAL_NEON: [
      "neon", "phát sáng", "tỏa sáng", "rực sáng", "sáng", "glow", "glowing", "huỳnh quang", "đèn neon"
    ],
    MATERIAL_METAL: [
      "kim loại", "metal", "corrodedmetal", "sắt", "thép", "nhôm", "đồng", "ánh kim", "metallic"
    ],
    MATERIAL_WOOD: [
      "gỗ", "wood", "woodplanks", "ván gỗ", "gỗ tự nhiên", "gỗ sồi", "timber"
    ],
    MATERIAL_GLASS: [
      "thủy tinh", "glass", "pha lê", "crystal", "mặt kính", "trong như kính"
    ],
    MATERIAL_SMOOTH: [
      "nhẵn", "mịn", "smoothplastic", "nhựa nhẵn", "bóng mịn", "phẳng mịn", "clean"
    ]
  }
};
