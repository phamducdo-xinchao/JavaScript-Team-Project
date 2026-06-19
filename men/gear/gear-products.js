/**
 * accessories-products.js
 * Danh sách dữ liệu sản phẩm cho trang Men's Accessories & Equipment (PLP).
 * Cấu trúc tương tự products.js (Men's Shoes) để tái dùng chung logic filter/sort/render.
 *
 * Trường dữ liệu:
 *  - id            : mã định danh duy nhất
 *  - name          : tên sản phẩm
 *  - type          : loại / mô tả ngắn (hiển thị dưới tên, ví dụ "Backpack (25L)")
 *  - price         : giá (số nguyên, đơn vị VNĐ)
 *  - img           : ảnh đại diện (dùng cho PLP card + ảnh chính PDP)
 *  - images        : (optional) danh sách ảnh phụ dùng cho thumbnail ở trang chi tiết
 *  - badge         : nhãn hiển thị phía trên tên SP, để trống "" nếu không có
 *  - recycled      : true nếu sản phẩm dùng vật liệu tái chế -> hiện badge "Recycled Materials"
 *                    + khối "How This Was Made" ở trang chi tiết
 *  - gender        : "men" | "women" | "unisex"
 *  - category      : "bags-backpacks" | "balls" | "gloves-mitts" | "hats-visors-headbands"
 *                     | "pads-guards-protection" | "socks"
 *  - colors        : mảng slug màu, dùng để filter theo Color
 *  - brand         : slug brand, dùng để filter theo Brand
 *  - sport          : mảng slug sport, dùng để filter theo Sports
 *  - features      : mảng slug feature, dùng để filter theo Features
 *  - technology    : mảng slug technology, dùng để filter theo Technology
 *  - sizes         : mảng size hiển thị ở PDP. ["One Size"] nếu không phân size
 *  - colorVariants : (optional) các màu khác của SP, hiển thị dưới dạng thumbnail nhỏ ở PDP
 *  - colorName     : tên màu đầy đủ hiển thị trong specs
 *  - styleCode     : mã style
 *  - origin        : nơi sản xuất
 *  - description   : mô tả sản phẩm
 *  - completeLook  : (optional) danh sách outfit gợi ý cho khối "Complete the look" ở PDP
 */

const ACCESSORY_PRODUCTS = [
    {
        id: "a001",
        name: "Nike ACG 'DAYMAX'",
        type: "Backpack (25L)",
        price: 3569000,
        img: "https://placehold.co/600x600/2f4f4f/ffffff?text=Nike+ACG+DAYMAX",
        images: [
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Front",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Back",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Side",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Top",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Pocket",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Straps",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Mesh",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Detail+1",
            "https://placehold.co/600x600/2f4f4f/ffffff?text=Detail+2",
        ],
        badge: "Recycled Materials",
        recycled: true,
        gender: "unisex",
        category: "bags-backpacks",
        colors: ["green", "black", "blue"],
        brand: "acg",
        sport: ["outdoor", "hiking"],
        features: ["packable"],
        technology: [],
        sizes: ["One Size"],
        colorVariants: [
            { img: "https://placehold.co/120x120/111111/ffffff?text=Black", label: "Black/College Grey" },
            { img: "https://placehold.co/120x120/d9d9d9/111111?text=Grey", label: "College Grey/Grey Fog/Safety Orange" },
            { img: "https://placehold.co/120x120/2f4f4f/ffffff?text=Teal", label: "Mineral Slate/Black Spruce/Baltic Blue" },
        ],
        colorName: "Mineral Slate/Black Spruce/Baltic Blue",
        styleCode: "HJ8178-382",
        origin: "Indonesia",
        description:
            "Get the most out of your adventures with the Nike ACG 'DAYMAX' backpack. A large main compartment with front and side pockets offers easy access to small and large items. Adjustable side webbing and front strap provide attachment points for extra gear.",
        completeLook: [
            {
                items: [
                    { img: "https://placehold.co/160x160/111111/ffffff?text=Tee", label: "Dri-FIT Tee" },
                    { img: "https://placehold.co/160x160/111111/ffffff?text=Visor", label: "Visor" },
                    { img: "https://placehold.co/160x160/111111/ffffff?text=Shorts", label: "Shorts" },
                    { img: "https://placehold.co/160x160/2f4f4f/ffffff?text=Backpack", label: "ACG DAYMAX" },
                ],
            },
            {
                items: [
                    { img: "https://placehold.co/160x160/9e9e9e/111111?text=Tee", label: "Tee" },
                    { img: "https://placehold.co/160x160/9e9e9e/111111?text=Cap", label: "Cap" },
                    { img: "https://placehold.co/160x160/e8dcc8/111111?text=Pants", label: "Pants" },
                    { img: "https://placehold.co/160x160/2f4f4f/ffffff?text=Backpack", label: "ACG DAYMAX" },
                ],
            },
            {
                items: [
                    { img: "https://placehold.co/160x160/7d8c84/111111?text=Tee", label: "Tee" },
                    { img: "https://placehold.co/160x160/111111/ffffff?text=Socks", label: "Socks" },
                    { img: "https://placehold.co/160x160/c9c9c9/111111?text=Pants", label: "Pants" },
                    { img: "https://placehold.co/160x160/2f4f4f/ffffff?text=Backpack", label: "ACG DAYMAX" },
                ],
            },
        ],
    },
    {
        id: "a002",
        name: "Nike Utility Power 2.0",
        type: "Duffel Bag (Small, 31L)",
        price: 1659000,
        img: "https://placehold.co/600x600/2f6e63/ffffff?text=Utility+Power+2.0",
        badge: "Recycled Materials",
        recycled: true,
        gender: "unisex",
        category: "bags-backpacks",
        colors: ["green", "black"],
        brand: "nike",
        sport: ["training-gym"],
        features: [],
        technology: [],
        sizes: ["One Size"],
        colorName: "Bicoastal/Black/Black",
        styleCode: "DR6248-339",
        origin: "Vietnam",
        description:
            "Get to and from the gym in style with the Nike Utility Power 2.0 Duffel Bag. A wide-mouth opening makes it easy to load and unload your gear, while a dedicated end pocket helps keep shoes separate from the rest of your things.",
    },
    {
        id: "a003",
        name: "Nike Academy Team",
        type: "Football",
        price: 569000,
        img: "https://placehold.co/600x600/f4511e/ffffff?text=Academy+Team+Ball",
        badge: "",
        recycled: false,
        gender: "men",
        category: "balls",
        colors: ["white", "orange"],
        brand: "nike",
        sport: ["football"],
        features: [],
        technology: [],
        sizes: ["Size 5"],
        colorName: "White/Total Orange/Black",
        styleCode: "DN3601-100",
        origin: "Pakistan",
        description:
            "Train like the pros with the Nike Academy Team ball. Its machine-stitched casing is built for everyday durability, while a butyl bladder keeps the air in longer for consistent play.",
    },
    {
        id: "a004",
        name: "Nike Hyperwarm",
        type: "Field Player Gloves",
        price: 459000,
        img: "https://placehold.co/600x600/111111/ffffff?text=Hyperwarm+Gloves",
        badge: "",
        recycled: false,
        gender: "men",
        category: "gloves-mitts",
        colors: ["black"],
        brand: "nike-sportswear",
        sport: ["football", "training-gym"],
        features: ["breathable"],
        technology: ["dri-fit"],
        sizes: ["S", "M", "L", "XL"],
        colorName: "Black/Black/White",
        styleCode: "PA1101-010",
        origin: "China",
        description:
            "Stay warm without sacrificing feel. The Nike Hyperwarm field player gloves use a thermal fleece lining and a grip-friendly palm so you can keep full control of the ball in cold conditions.",
    },
    {
        id: "a005",
        name: "Nike Dri-FIT ADV Club",
        type: "Unstructured Cap",
        price: 729000,
        img: "https://placehold.co/600x600/111111/ffffff?text=Dri-FIT+ADV+Cap",
        badge: "Just In",
        recycled: false,
        gender: "men",
        category: "hats-visors-headbands",
        colors: ["black", "white"],
        brand: "nike",
        sport: ["golf", "lifestyle"],
        features: ["curved-peak", "breathable"],
        technology: ["dri-fit-adv"],
        sizes: ["S/M", "M/L"],
        colorName: "Black/White",
        styleCode: "FB5380-010",
        origin: "Cambodia",
        description:
            "The Nike Dri-FIT ADV Club cap delivers a comfortable, low-profile fit with sweat-wicking performance, so you can stay focused from warm-up to the final whistle.",
    },
    {
        id: "a006",
        name: "Nike Aerobill",
        type: "Featherlight Visor",
        price: 559000,
        img: "https://placehold.co/600x600/eeeeee/111111?text=Aerobill+Visor",
        badge: "",
        recycled: false,
        gender: "unisex",
        category: "hats-visors-headbands",
        colors: ["white"],
        brand: "nike",
        sport: ["running", "tennis"],
        features: ["short-peak", "reflective"],
        technology: ["dri-fit"],
        sizes: ["One Size"],
        colorName: "White/Black",
        styleCode: "BV7853-100",
        origin: "Vietnam",
        description:
            "Stay cool and keep the sun out of your eyes with the ultra-light, breathable Nike Aerobill visor — built for your fastest miles.",
    },
    {
        id: "a007",
        name: "Nike Hyperstrong",
        type: "Football Shin Guards",
        price: 869000,
        img: "https://placehold.co/600x600/c1121f/ffffff?text=Hyperstrong+Shin+Guards",
        badge: "",
        recycled: false,
        gender: "men",
        category: "pads-guards-protection",
        colors: ["black", "red"],
        brand: "nike",
        sport: ["football"],
        features: ["vented"],
        technology: [],
        sizes: ["S", "M", "L"],
        colorName: "Black/University Red",
        styleCode: "SE0173-061",
        origin: "China",
        description:
            "Lightweight and low-profile, the Nike Hyperstrong shin guards offer reliable protection without weighing down your game, with secure compression sleeve straps for a snug fit.",
    },
    {
        id: "a008",
        name: "Nike Everyday Plus Cushioned",
        type: "Crew Socks (3 Pairs)",
        price: 399000,
        img: "https://placehold.co/600x600/111111/ffffff?text=Everyday+Plus+Socks",
        badge: "",
        recycled: false,
        gender: "men",
        category: "socks",
        colors: ["multi-colour", "black"],
        brand: "nike",
        sport: ["training-gym", "lifestyle"],
        features: [],
        technology: ["dri-fit"],
        sizes: ["M", "L"],
        colorName: "Multi-Colour",
        styleCode: "SX6897-901",
        origin: "Thailand",
        description:
            "Sweat-wicking Dri-FIT technology and cushioning in key areas make the Nike Everyday Plus crew socks a reliable choice for training day after day.",
    },
    {
        id: "a009",
        name: "Nike ACG",
        type: "Stash Hip Pack (3L)",
        price: 1299000,
        img: "https://placehold.co/600x600/757575/ffffff?text=ACG+Stash+Hip+Pack",
        badge: "Recycled Materials",
        recycled: true,
        gender: "unisex",
        category: "bags-backpacks",
        colors: ["grey", "orange"],
        brand: "acg",
        sport: ["hiking", "outdoor"],
        features: ["packable"],
        technology: [],
        sizes: ["One Size"],
        colorName: "Smoke Grey/Safety Orange",
        styleCode: "DC9170-070",
        origin: "Vietnam",
        description:
            "A compact hip pack built for quick adventures, the Nike ACG Stash keeps your essentials close with a water-resistant zip compartment and adjustable waist strap.",
    },
    {
        id: "a010",
        name: "Nike Brasilia 9.5",
        type: "Training Duffel Bag (Medium, 41L)",
        price: 999000,
        img: "https://placehold.co/600x600/111111/ffffff?text=Brasilia+Duffel",
        badge: "",
        recycled: false,
        gender: "men",
        category: "bags-backpacks",
        colors: ["black"],
        brand: "nike-sportswear",
        sport: ["training-gym"],
        features: [],
        technology: [],
        sizes: ["One Size"],
        colorName: "Black/Black/White",
        styleCode: "DM3976-010",
        origin: "Cambodia",
        description:
            "The Nike Brasilia duffel bag has the room you need to bring your gear from the locker room to the gym, with a durable build that's ready for daily training.",
    },
];

// Nếu chạy trong Node hoặc dùng module bundler, có thể export như sau:
// export default ACCESSORY_PRODUCTS;