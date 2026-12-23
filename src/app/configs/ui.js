import images from "../images";

const WISH_API_LINK = ""; // use mock api
const cdnLink =
  "https://res.cloudinary.com/do6sozxbo/image/upload/f_auto,q_auto/v1/wedding5";

// common

// config Confetti

const configConfetti = {
  angle: "188",
  spread: 360,
  startVelocity: "50",
  elementCount: "133",
  dragFriction: 0.12,
  duration: 3000,
  stagger: "0",
  width: "10px",
  height: "10px",
  perspective: "500px",
  colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
};

const weddingInfo = [
  {
    time: {
      date: "01/01",
      year: "2027",
      time: "10:00",
      full: "Thứ sáu, Ngày 1 Tháng 1 năm 2027",
    },
    address: "Thôn Vạc, xã Đường An, thành phố Hải Phòng",
    street: "Thôn Vạc, xã Đường An, thành phố Hải Phòng",
    phone: "086 9330375",
    posision: "bottom left",
  },
  {
    time: {
      date: "02/01",
      year: "2027",
      time: "10:00",
      full: "Thứ bảy, Ngày 2 Tháng 1 năm 2027",
    },
    address: "Thôn Vạc, xã Đường An, thành phố Hải Phòng",
    street: "Thôn Vạc, xã Đường An, thành phố Hải Phòng",
    phone: "086 9330375",
    posision: "bottom left",
  },
];

// January 2027
const daysInMonth = [
  {
    title: "mon",
    days: [0, 4, 11, 18, 25, 0],
  },
  {
    title: "tue",
    days: [0, 5, 12, 19, 26, 0],
  },
  {
    title: "wed",
    days: [0, 6, 13, 20, 27, 0],
  },
  {
    title: "thu",
    days: [0, 7, 14, 21, 28, 0],
  },
  {
    title: "fri",
    days: [1, 8, 15, 22, 29, 0],
  },
  {
    title: "sat",
    days: [2, 9, 16, 23, 30, 0],
  },
  {
    title: "sun",
    days: [3, 10, 17, 24, 31, 0],
  },
];

// invitation intro (first section)
const introSection = {
  mainImage: "/photos/01-bia.jpg",
  brideFirstLetter: "L",
  groomFirstLetter: "H",
};

// profile section

const profileSection = {
  description:
    "Hôn nhân không phải là một điểm đến mà là một cuộc hành trình nơi mà hai người cùng xây dựng và phát triển",
  profiles: [
    {
      title: "bride",
      name: "Vũ Thị Diệu Linh",
      avatar: "/photos/02-co-dau.jpg",
      images: ["/photos/12-doi-5.jpg", "/photos/18-cuoi-3.jpg"],
    },
    {
      title: "groom",
      name: "Lê Phong Hào",
      avatar: "/photos/17-cuoi-2.jpg",
      images: ["/photos/11-doi-4.jpg", "/photos/08-doi-1.jpg"],
    },
  ],
};

// invitation section

const invitationSection = {
  imgs: ["/photos/08-doi-1.jpg", "/photos/01-bia.jpg", "/photos/14-doi-7.jpg"],
  activeDays: [1, 2],
};

// album section

const albumSection = {
  images: [
    "/photos/08-doi-1.jpg",
    "/photos/09-doi-2.jpg",
    "/photos/10-doi-3.jpg",
    "/photos/11-doi-4.jpg",
    "/photos/13-doi-6.jpg",
    "/photos/15-doi-8.jpg",
  ],
};

// guestbook section

const guestbookSection = {
  image: "/photos/12-doi-5.jpg",
  time: "01/01/2027",
};

// gift section

const giftSection = {
  image:
    "/photos/20-share.jpg",
  brideBank: {
    name: "Vũ Thị Diệu Linh",
    bankName: "Vietinbank ",
    qr: images.qr2.default.src,
    bankNumber: "107880386791",
  },
  groomBank: {
    name: "Lê Phong Hào",
    bankName: "MB BANK",
    qr: images.qr.default.src,
    bankNumber: "9999999996654",
  },
};

// timer
const timerSection = {
  weddingTime: {
    year: 2027,
    day: 1,
    month: 1,
  },
};

// final section

const finalSection = {
  images: [
    "/photos/16-cuoi-1.jpg",
    "/photos/17-cuoi-2.jpg",
    "/photos/18-cuoi-3.jpg",
    "/photos/19-cuoi-4.jpg",
  ],
};

// Album Page

const albumPage = {
  topImage: "/photos/13-doi-6.jpg",
  bottomImage: "/photos/19-cuoi-4.jpg",
  mainImage: "/photos/20-share.jpg",
};

const albumA = [
  {
    imgs: [
      {
        id: 1,
        img: "/photos/08-doi-1.jpg",
      },

      {
        id: 2,
        img: "/photos/09-doi-2.jpg",
      },
    ],
  },

  {
    imgs: [
      {
        id: 3,
        img: "/photos/10-doi-3.jpg",
      },
      {
        id: 4,
        img: "/photos/11-doi-4.jpg",
      },
    ],
  },

  {
    imgs: [
      {
        id: 5,
        img: "/photos/12-doi-5.jpg",
      },
      {
        id: 6,
        img: "/photos/13-doi-6.jpg",
      },
    ],
  },

  {
    imgs: [
      {
        id: 7,
        img: "/photos/14-doi-7.jpg",
      },
      {
        id: 8,
        img: "/photos/15-doi-8.jpg",
      },
    ],
  },
];

const albumB = [
  {
    imgs: [
      {
        id: 9,
        img: "/photos/16-cuoi-1.jpg",
      },
    ],
  },

  {
    imgs: [
      {
        id: 10,
        img: "/photos/17-cuoi-2.jpg",
      },
    ],
  },
  {
    imgs: [
      {
        id: 11,
        img: "/photos/18-cuoi-3.jpg",
      },
    ],
  },
  {
    imgs: [
      {
        id: 12,
        img: "/photos/19-cuoi-4.jpg",
      },
    ],
  },
];

const albumC = [
  {
    imgs: [
      {
        id: 13,
        img: "/photos/01-bia.jpg",
      },
    ],
  },
  {
    imgs: [
      {
        id: 14,
        img: "/photos/02-co-dau.jpg",
      },
    ],
  },
  {
    imgs: [
      {
        id: 15,
        img: "/photos/20-share.jpg",
      },
    ],
  },
  {
    imgs: [
      {
        id: 16,
        img: "/photos/14-doi-7.jpg",
      },
    ],
  },
];

const albums = [...albumA, ...albumB, ...albumC]; // for preview

const metaData = {
  main: {
    title: "Báo Hỉ Hào - Linh | Kính Mời",
    graphImage:
      "/photos/20-share.jpg",
  },

  wish: {
    title: "Tất cả lời chúc dành cho Hào - Linh",
    graphImage:
      "/photos/16-cuoi-1.jpg",
  },

  invitation: {
    title: "Báo Hỉ | Form Nhập Tên",
    graphImage:
      "/photos/01-bia.jpg",
  },
  album: {
    title: "Album của Hào - Linh",
    graphImage:
      "/photos/18-cuoi-3.jpg",
  },
};

export {
  weddingInfo,
  daysInMonth,
  albumPage,
  albumA,
  albumB,
  albumC,
  albums,
  configConfetti,
  introSection,
  profileSection,
  invitationSection,
  albumSection,
  guestbookSection,
  giftSection,
  timerSection,
  finalSection,
  WISH_API_LINK,
  metaData,
};
