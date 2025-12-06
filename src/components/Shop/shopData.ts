import { Product } from "@/types/product";
const shopData: Product[] = [
  {
    title: "Havit HV-G69 USB Gamepad",
    reviews: 15,
    price: 59.0,
    discountedPrice: 29.0,
    id: 1,
    imgs: {
      thumbnails: [
        "/images/products/product-1-sm-1.png",
        "/images/products/product-1-sm-2.png",
      ],
      previews: [
        "/images/products/product-1-bg-1.png",
        "/images/products/product-1-bg-2.png",
      ],
    },
  },
  {
    title: "iPhone 14 Plus , 6/128GB",
    reviews: 5,
    price: 899.0,
    discountedPrice: 99.0,
    id: 2,
    imgs: {
      thumbnails: [
        "/images/products/product-2-sm-1.png",
        "/images/products/product-2-sm-2.png",
      ],
      previews: [
        "/images/products/product-2-bg-1.png",
        "/images/products/product-2-bg-2.png",
      ],
    },
  },
  {
    title: "Apple iMac M1 24-inch 2021",
    reviews: 5,
    price: 59.0,
    discountedPrice: 29.0,
    id: 3,
    imgs: {
      thumbnails: [
        "/images/products/product-3-sm-1.png",
        "/images/products/product-3-sm-2.png",
      ],
      previews: [
        "/images/products/product-3-bg-1.png",
        "/images/products/product-3-bg-2.png",
      ],
    },
  },
  {
    title: "MacBook Air M1 chip, 8/256GB",
    reviews: 6,
    price: 59.0,
    discountedPrice: 29.0,
    id: 4,
    imgs: {
      thumbnails: [
        "/images/products/product-4-sm-1.png",
        "/images/products/product-4-sm-2.png",
      ],
      previews: [
        "/images/products/product-4-bg-1.png",
        "/images/products/product-4-bg-2.png",
      ],
    },
  },
  {
    title: "Apple Watch Ultra",
    reviews: 3,
    price: 99.0,
    discountedPrice: 29.0,
    id: 5,
    imgs: {
      thumbnails: [
        "/images/products/product-5-sm-1.png",
        "/images/products/product-5-sm-2.png",
      ],
      previews: [
        "/images/products/product-5-bg-1.png",
        "/images/products/product-5-bg-2.png",
      ],
    },
  },
  {
    title: "Logitech MX Master 3 Mouse",
    reviews: 15,
    price: 59.0,
    discountedPrice: 29.0,
    id: 6,
    imgs: {
      thumbnails: [
        "/images/products/product-6-sm-1.png",
        "/images/products/product-6-sm-2.png",
      ],
      previews: [
        "/images/products/product-6-bg-1.png",
        "/images/products/product-6-bg-2.png",
      ],
    },
  },
  {
    title: "Apple iPad Air 5th Gen - 64GB",
    reviews: 15,
    price: 59.0,
    discountedPrice: 29.0,
    id: 7,
    imgs: {
      thumbnails: [
        "/images/products/product-7-sm-1.png",
        "/images/products/product-7-sm-2.png",
      ],
      previews: [
        "/images/products/product-7-bg-1.png",
        "/images/products/product-7-bg-2.png",
      ],
    },
  },
  {
    title: "Asus RT Dual Band Router",
    reviews: 15,
    price: 59.0,
    discountedPrice: 29.0,
    id: 8,
    imgs: {
      thumbnails: [
        "/images/products/product-8-sm-1.png",
        "/images/products/product-8-sm-2.png",
      ],
      previews: [
        "/images/products/product-8-bg-1.png",
        "/images/products/product-8-sm-2.png",
      ],
    },
  },
  {
    title: "Cegacy Slim ",
    reviews: 13,
    price: 124.0,
    discountedPrice: 99.0,
    id: 9,
    imgs: {
      thumbnails: [
        "/images/products/product-9-sm-1.png",
        "/images/products/product-9-sm-2.png",
      ],
      previews: [
        "/images/products/product-9-bg-1.png",
        "/images/products/product-9-sm-1.png",
      ],
    },
  },
  {
    title: "Eagle Tan",
    reviews: 6,
    price: 99.0,
    discountedPrice: 70.0,
    id: 10,
    imgs: {       
      thumbnails: [
        "/images/products/product-10-sm-1.png",
        "/images/products/product-10-sm-2.png",
      ],
      previews: [
        "/images/products/product-10-bg-1.png",
        "/images/products/product-10-bg-2.png",
      ],
    },
  },
  {
    title: "Pulse Silver",
    reviews: 8,
    price: 124.0,
    discountedPrice: 99.0,
    id: 11,
    imgs: {
      thumbnails: [
        "/images/products/product-11-sm-1.png",
        "/images/products/product-11-sm-2.png",
      ],
      previews: [
        "/images/products/product-11-bg-1.png",
        "/images/products/product-11-sm-2.png",
      ],
    },
  },
  {
    title: "Signature Square",
    reviews: 10,
    price: 150.0,
    discountedPrice: 120.0,
    id: 12,
    imgs: {
      thumbnails: [
        "/images/products/product-12-sm-1.png",
        "/images/products/product-12-sm-2.png",
      ],
      previews: [
        "/images/products/product-12-bg-1.png",
        "/images/products/product-12-bg-2.png",
      ],
    },
  },
  {
    title: "iPhone 14 Pro Max , 6/256GB",
    reviews: 15,
    price: 649.0,
    discountedPrice: 499.0,
    id: 13,
    imgs: {
      thumbnails: [
        "/images/products/phone-1-sm-2.png",
        "/images/products/phone-1-sm-1.png",
      ],
      previews: [
        "/images/products/phone-1-bg-1.png",
        "/images/products/phone-1-sm-2.png",
      ],
    },
  },
  {
    title: "iPhone 14 Plus , 6/128GB",
    reviews: 8,
    price: 599.0,
    discountedPrice: 350.0,
    id: 14,
    imgs: {
      thumbnails: [
        "/images/products/phone-2-sm-1.png",
        "/images/products/phone-2-sm-2.png",
      ],
      previews: [
        "/images/products/phone-2-sm-1.png",
        "/images/products/phone-2-bg-1.png",
      ],
    },
  },
  {
    title: "Apple Watch Ultra",
    reviews: 7,
    price: 59.0,
    discountedPrice: 39.0,
    id: 15,
    imgs: {
      thumbnails: [
        "/images/products/wach-2-sm-1.png",
        "/images/products/wach-2-sm-2.png",
      ],
      previews: [
        "/images/products/wach-2-sm-2.png",
        "/images/products/wach-2-bg-1.png",
      ],
    },
  },
  {
    title: "MacBook Air M1 chip, 8/256GB",
    reviews: 6,
    price: 990.0,
    discountedPrice: 800.0,
    id: 16,
    imgs: {
      thumbnails: [
        "/images/products/laptop-4-sm-1.png",
        "/images/products/laptop-4-sm-2.png",
      ],
      previews: [
        "/images/products/laptop-4-bg-1.png",
        "/images/products/laptop-4-sm-2.png",
      ],
    },
  },
  {
    title: "MacBook Air M1",
    reviews: 9,
    price: 1200.0,
    discountedPrice: 999.0,
    id: 17,
    imgs: {
      thumbnails: [
        "/images/products/laptop-3-sm-1.png",
        "/images/products/laptop-3-sm-2.png",
      ],
      previews: [
        "/images/products/laptop-3-sm-1.png",
        "/images/products/laptop-3-bg-1.png",
      ],
    },
  },
  {
    title: "MacBook Air M1 chip, 8/256GB",
    reviews: 15,
    price: 1059.0,
    discountedPrice: 829.0,
    id: 18,
    imgs: {
      thumbnails: [
        "/images/products/laptop-2-sm-1.png",
        "/images/products/laptop-2-sm-2.png",
      ],
      previews: [
        "/images/products/laptop-2-bg-1.png",
        "/images/products/laptop-2-sm-1.png",
      ],
    },
  },
  {
    title: "Apple watch Series 7",
    reviews: 15,
    price: 59.0,
    discountedPrice: 40.0,
    id: 19,
    imgs: {
      thumbnails: [
        "/images/products/watc-1-sm-1.png",
        "/images/products/wach-1-sm-2.png",
      ],
      previews: [
        "/images/products/wach-1-bg-1.png",
        "/images/products/wach-1-sm-1.png",
      ],
    },
  },
  {
    title: "Gaming headset",
    reviews: 13,
    price: 39.0,
    discountedPrice: 25.0,
    id: 20,
    imgs: {
      thumbnails: [
        "/images/products/headphone-3-sm-1.png",
        "/images/products/headphone-3-sm-2.png",
      ],
      previews: [
        "/images/products/headphone-3-bg-1.png",
        "/images/products/headphone-3-sm-1.png",
      ],
    },
  },
  {
    title: "Gaming headset pink",
    reviews: 13,
    price: 40.0,
    discountedPrice: 29.0,
    id: 21,
    imgs: {
      thumbnails: [
        "/images/products/headphone-1-sm-1.png",
        "/images/products/headphone-1-sm-2.png",
      ],
      previews: [
        "/images/products/headphone-1-bg-1.png",
        "/images/products/headphone-1-sm-1.png",
      ],
    },
  },
  {
    title: "Laptop Silver",
    reviews: 10,
    price: 1099.0,
    discountedPrice: 870.0,
    id: 22,
    imgs: {       
      thumbnails: [
        "/images/products/laptop-1-sm-1.png",
        "/images/products/laptop-1-sm-2.png",
      ],
      previews: [
        "/images/products/laptop-1-bg-1.png",
        "/images/products/laptop-1-bg-2.png",
      ],
    },
  },
  {
    title: "Gaming headset black",
    reviews: 8,
    price: 24.0,
    discountedPrice: 19.0,
    id: 23,
    imgs: {
      thumbnails: [
        "/images/products/headphone-4-sm-2.png",
        "/images/products/headphone-4-sm-1.png",
      ],
      previews: [
        "/images/products/headphone-4-bg-1.png",
        "/images/products/headphone-4-sm-1.png",
      ],
    },
  },
  {
    title: "Gaming headset white",
    reviews: 10,
    price: 40.0,
    discountedPrice: 20.0,
    id: 24,
    imgs: {
      thumbnails: [
        "/images/products/headphone-5-sm-1.png",
        "/images/products/headphone-5-sm-2.png",
      ],
      previews: [
        "/images/products/headphone-5-bg-1.png",
        "/images/products/headphone-5-sm-1.png",
      ],
    },
  },
  {
    title: "Gaming headset white",
    reviews: 9,
    price: 50.0,
    discountedPrice: 30.0,
    id: 25,
    imgs: {
      thumbnails: [
        "/images/products/headphone-2-bg-1.png",
        "/images/products/headphone-1-sm-1.png",
      ],
      previews: [
        "/images/products/headphone-2-bg-2.png",
        "/images/products/headphone-2-bg-1.png",
      ],
    },
  },
  {
    title: "Gaming headset gray",
    reviews: 12,
    price: 30.0,
    discountedPrice: 20.0,
    id: 26,
    imgs: {
      thumbnails: [
        "/images/products/headphone-1-sm-1.png",
        "/images/products/headphone-1-bg-1.png",
      ],
      previews: [
        "/images/products/headphone-1-sm-2.png",
        "/images/products/headphone-1-sm-1.png",
      ],
    },
  },
];

export default shopData;
