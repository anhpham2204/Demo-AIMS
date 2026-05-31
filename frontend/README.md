# AIMS Frontend

AIMS Frontend la phan giao dien cho he thong ban hang media, gom 2 khu vuc chinh:

- `customer`: giao dien khach hang de xem san pham, gio hang, dat hang va thanh toan.
- `product-manager`: giao dien quan ly san pham va don hang cho Product Manager.

Du an dung TypeScript thuần, HTML, CSS va mock API trong frontend. Ma TypeScript duoc bien dich sang JavaScript trong thu muc `dist`.

## Yeu cau cai dat

Can cai truoc:

- Node.js 18 tro len
- npm 9 tro len
- Trinh duyet hien dai nhu Chrome, Edge, Firefox hoac Safari

Sau khi clone project ve may:

```bash
npm install
```

Neu dung Windows PowerShell va gap loi `running scripts is disabled`, dung `npm.cmd` thay cho `npm`, vi du:

```bash
npm.cmd install
npm.cmd run build
```

## Cach chay du an

Bien dich TypeScript sang JavaScript:

```bash
npm run build
```

Neu dang code va muon tu dong build lai khi file thay doi:

```bash
npm run watch
```

Sau khi build, mo truc tiep cac file HTML trong trinh duyet:

- Customer home: `customer/pages/home/index.html`
- Customer opening: `customer/pages/opening/index.html`
- Product Manager home: `product-manager/pages/home/index.html`

Luu y: cac file HTML dang import JavaScript tu `dist`, vi vay nen chay `npm run build` sau khi sua file `.ts`.

## Lenh test

```bash
npm test
```

Hien tai project da cau hinh Jest qua `jest.config.js`, nhung chua co test rieng trong source app.

## Cau truc thu muc

```text
frontend/
├── customer/
│   ├── components/
│   ├── pages/
│   └── services/
├── product-manager/
│   └── pages/
├── shared/
│   ├── css/
│   └── ts/
├── dist/
├── package.json
├── package-lock.json
├── tsconfig.json
├── jest.config.js
├── requirement.txt
└── README.md
```

## Vai tro cac thu muc va file quan trong

### `customer/`

Chua toan bo giao dien danh cho khach hang.

- `customer/pages/opening`: man hinh mo dau.
- `customer/pages/splash`: man hinh splash/gioi thieu.
- `customer/pages/home`: danh sach san pham, loc danh muc, loc gia.
- `customer/pages/product-detail`: chi tiet san pham.
- `customer/pages/cart`: gio hang.
- `customer/pages/place-order`: dat hang.
- `customer/pages/payment`: thanh toan.
- `customer/components/navbar.ts`: component thanh dieu huong dung cho phia customer.
- `customer/services/product.service.ts`: logic lay/quan ly du lieu san pham cho customer.
- `customer/services/cart.service.ts`: logic gio hang.

### `product-manager/`

Chua giao dien danh cho Product Manager.

- `product-manager/pages/home`: trang chinh cua Product Manager.
- `product-manager/pages/product-management`: xem va quan ly danh sach san pham.
- `product-manager/pages/create-product`: tao san pham moi.
- `product-manager/pages/update-product`: cap nhat thong tin san pham.
- `product-manager/pages/order-management`: xem va quan ly danh sach don hang.
- `product-manager/pages/order-detail`: xem chi tiet don hang, phe duyet hoac tu choi don.

### `shared/`

Chua code va style dung chung cho nhieu man hinh.

- `shared/css/variables.css`: bien mau sac, spacing, token giao dien.
- `shared/css/components.css`: style component dung chung.
- `shared/css/customer.css`: style dung chung cho phia customer.
- `shared/ts/types.ts`: dinh nghia kieu du lieu chung nhu `Product`, `Order`, `OrderDetail`.
- `shared/ts/api.ts`: tang API, hien dang dung mock data; co `BASE_URL` san cho backend Flask khi can ket noi that.
- `shared/ts/utils.ts`: ham tien ich dung chung.

### `dist/`

Thu muc output sau khi chay `npm run build`. Cac file HTML dang import JavaScript tu thu muc nay.

Khong nen sua truc tiep file trong `dist`, hay sua file `.ts` goc roi build lai.

### File cau hinh root

- `package.json`: chua script `build`, `watch`, `test` va danh sach dependency.
- `package-lock.json`: khoa phien ban dependency de cac may cai giong nhau.
- `tsconfig.json`: cau hinh TypeScript, output ra `dist`.
- `jest.config.js`: cau hinh Jest/ts-jest.
- `requirement.txt`: tom tat moi truong va goi can cai.

## API va du lieu

File `shared/ts/api.ts` hien dang dat:

```ts
const USE_MOCK = true;
const BASE_URL = "http://localhost:5000/api";
```

Khi backend Flask san sang, co the doi `USE_MOCK` thanh `false` va dam bao backend chay dung `BASE_URL`.

## Luu y khi day len GitHub

Nen commit cac file source va cau hinh:

- `customer/`
- `product-manager/`
- `shared/`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `jest.config.js`
- `README.md`
- `requirement.txt`

Khong nen commit:

- `node_modules/`
- cac file local tam thoi cua IDE

Neu nhom muon moi nguoi build lai tai may rieng, co the khong commit `dist/`. Neu muon mo HTML ngay sau khi clone ma khong build, co the commit `dist/`.
