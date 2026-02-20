const products = [
  {
    id: 1,
    name: "هدفون بلوتوثی",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    description:
      "هدفون بی‌سیم ممتاز با قابلیت حذف نویز و 30 ساعت عمر باتری. ایده‌آل برای علاقه‌مندان به موسیقی و حرفه‌ای‌ها.",
  },
  {
    id: 2,
    name: "ساعت هوشمند",
    price: 900,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    description:
      "ساعت هوشمندی با امکانات فراوان، قابلیت ردیابی تناسب اندام، مانیتور ضربان قلب و اعلان‌های گوشی هوشمند. طراحی مقاوم در برابر آب.",
  },
  {
    id: 3,
    name: "موس ارگونومیک",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    description:
      "پایه لپ‌تاپ آلومینیومی ارگونومیک که وضعیت قرارگیری بدن و سازماندهی فضای کاری را بهبود می‌بخشد. ارتفاع و زاویه قابل تنظیم.",
  },
  {
    id: 4,
    name: "کیبورد مکانیکی",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop",
    description:
      "کیبورد مکانیکی با نور پس زمینه RGB و کلیدهای Cherry MX. ایده‌آل برای علاقه‌مندان به بازی و تایپ.",
  },
  {
    id: 5,
    name: "صفحه نمایشگر",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop",
    description:
      "هاب چند پورته USB-C با HDMI، USB 3.0 و کارت خوان SD. اتصال لپ‌تاپ خود را گسترش دهید.",
  },
  {
    id: 6,
    name: "موس بی‌سیم",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    description:
      "ماوس بی‌سیم ارگونومیک با ردیابی دقیق و عمر باتری طولانی. راحت برای استفاده طولانی مدت.",
  },
  {
    id: 7,
    name: "موبایل هوشمند",
    price: 660,
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    description:
      "پایه مانیتور دوگانه با قابلیت تنظیم ارتفاع و شیب. فضای میز را آزاد کرده و ارگونومی را بهبود می‌بخشد.",
  },
  {
    id: 8,
    name: "وبکم HD",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop",
    description:
      "وب‌کم 1080p HD با فوکوس خودکار و میکروفون داخلی. ایده‌آل برای تماس‌های ویدیویی و پخش آنلاین.",
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}
