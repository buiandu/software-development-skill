# Quy tắc vẽ `architecture-beta`

## 1. Cú pháp nền tảng

- **Khai báo theo thứ tự**: group → service → junction → edge.
- **ID** dùng `snake_case` hoặc `camelCase`, không dấu, không khoảng trắng. **Label** nằm trong `[...]` và có thể viết tiếng Việt.
- **Mẫu edge**: `A:<cạnh nguồn> -- <cạnh đích>:B`, với cạnh là `T`, `B`, `L`, `R`.
- **Mũi tên**: `--` không mũi tên, `-->` mũi tên về đích, `<--` về nguồn, `<-->` hai chiều.
- **Group lồng nhau**: `group a(icon)[Tên] in b`. Nên lồng tối đa 2 cấp.

## 2. Icon

- Mặc định chỉ có 5 icon: `cloud`, `database`, `disk`, `internet`, `server`.
- Muốn dùng `logos:...` thì phải đăng ký icon pack trước khi render:

```js
mermaid.registerIconPacks([
  { name: 'logos', loader: () => import('@iconify-json/logos').then((m) => m.icons) }
]);
```

- Hoặc khi dùng CLI `render-mermaid.mjs`:
  `--icon-pack-urls "logos#https://cdn.jsdelivr.net/npm/@iconify-json/logos@1/icons.json"`
- Tra tên icon trên [icones.js.org](https://icones.js.org), vì tên sai sẽ hiện dấu `?`.
- Mỗi sơ đồ chỉ nên dùng một bộ icon, không trộn lẫn.

## 3. Tư duy lưới (quy tắc quan trọng nhất)

Layout của `architecture-beta` là **lưới**, không phải auto-layout. Cặp port bạn viết *quyết định vị trí* node:

| Cặp port | Kết quả |
| --- | --- |
| `A:R -- L:B` | B nằm bên **phải** A |
| `A:B -- T:B` | B nằm **dưới** A |
| `A:T -- B:B` | B nằm **trên** A |

Hệ quả:

1. **Quy ước một hướng dòng chảy chính**, ví dụ trái → phải cho request, trên → dưới cho async/queue.
2. **Không tạo vị trí mâu thuẫn**: A bên trái B, B bên trái C, rồi lại C bên trái A là sai.
3. Nên **phác lưới trên giấy trước** (cột = tầng, hàng = service cùng tầng), sau đó mới viết edge.
4. Hạn chế cặp port lệch như `R:T`. Nó chạy được nhưng dây dễ xoắn.

## 4. Quy tắc port và junction

1. **Mỗi cạnh của một service chỉ dùng cho 1 đường.** Cần nhiều đường thì dùng junction.
2. **Fan-out (1 → nhiều)**: đi qua junction, `src:R -- L:j`, rồi `j:T`, `j:R`, `j:B` tỏa ra.
3. **Fan-in (nhiều → 1)**: nhiều service cùng vào một junction, rồi junction nối tới đích.
4. Junction chỉ có 4 cạnh. Hơn 3 đường thì chia thành 2 junction.
5. Junction nên đặt **cùng group với node nó phục vụ**, hoặc ở cấp ngoài cùng nếu nó nối nhiều group.

## 5. Quy tắc group

1. Group đại diện cho **ranh giới thật** (VPC, tier, nhóm client, dịch vụ ngoài), không dùng để trang trí.
2. Service không thuộc group nào thì để ở cấp gốc, hoặc cho vào group cha gần nhất.
3. **`{group}`**: thêm sau tên service (`core{group}`) chỉ khi bạn muốn dây gắn vào **viền của group** thay vì vào chính service. Chỉ dùng cho edge xuyên group và khi service đó nằm trong một group. Nếu muốn nối đúng service thì **đừng dùng**.
4. Edge nối service ↔ service giữa 2 group khác nhau vẫn hợp lệ mà không cần `{group}`.

## 6. Quy ước đặt tên và trình bày

- Một dòng cho một edge, gom theo luồng và có comment `%%` ngăn cách.
- Thứ tự edge theo luồng dữ liệu: client → gateway → service → data → external.
- Dùng `--` cho đoạn đi vào junction và `-->` cho đoạn cuối tới đích (quy ước nhất quán).
- Mỗi sơ đồ nên có **tối đa ~12 node**. Nhiều hơn thì tách thành nhiều sơ đồ (context, container, data flow).

## 7. Mẫu chuẩn

```mermaid
architecture-beta
    %% 1. Groups
    group client(internet)[Client]
    group vpc(cloud)[VPC]
    group app(server)[Application] in vpc
    group data(database)[Data] in vpc

    %% 2. Services
    service web(internet)[Web App] in client
    service gateway(server)[API Gateway] in vpc
    service core(server)[Core API] in app
    service worker(server)[Worker] in app
    service db(database)[PostgreSQL] in data
    service mq(disk)[Queue] in data

    %% 3. Luồng chính: trái -> phải
    web:R --> L:gateway
    gateway:R --> L:core
    core:R --> L:db

    %% 4. Luồng async: trên -> dưới
    core:B --> T:worker
    worker:R --> L:mq
```

Lưới tương ứng: cột 1 là `web`, cột 2 là `gateway`, cột 3 là `core` (trên) và `worker` (dưới), cột 4 là `db` (trên) và `mq` (dưới).

## 8. Checklist trước khi render

- [ ] Icon pack đã đăng ký (hoặc chỉ dùng icon built-in)
- [ ] Mỗi cạnh T/B/L/R của mỗi node chỉ có tối đa 1 edge
- [ ] Không có vị trí mâu thuẫn trong lưới
- [ ] `{group}` chỉ dùng khi thật sự muốn nối vào viền group
- [ ] Mọi service đều có ít nhất 1 edge (không có node mồ côi)
- [ ] Sơ đồ ≤ ~12 node, nếu hơn thì tách

## 9. Các bẫy layout thực tế & Cách khắc phục

1. **Khung Group đè lên Group khác (Bounding Box Overlapping)**:
   - **Nguyên nhân**: Các node của cùng một group bị đẩy sang các cột cách xa nhau, khiến bounding box của group phải giãn to và đè lên group khác.
   - **Giải pháp**: Mỗi group/tier nên gom trọn vào một cột (hoặc khối liền kề).
2. **Ràng buộc vị trí mâu thuẫn**:
   - **Nguyên nhân**: Một node vừa bị bắt nằm ngang với node A (`A:R --> L:X`), vừa bị bắt nằm dọc với node B (`B:T --> B:X`) ở hàng khác.
   - **Giải pháp**: Luôn ưu tiên nối ngang hàng đồng cấp; nếu cần chia sẻ tài nguyên thì chia qua junction.
3. **Dịch vụ bên ngoài bị lọt vào khung VPC**:
   - **Nguyên nhân**: Đặt service ngoài ngay dưới node trong VPC khiến bounding box của VPC bao trùm luôn service đó.
   - **Giải pháp**: Đẩy service ngoài xuống hàng riêng hẳn bên dưới và nối vào qua một junction trung gian.
4. **Dây dọc xuyên qua nhãn của Service**:
   - **Hạn chế của Mermaid**: Dây đi ra từ cạnh `T` hoặc `B` có thể đi qua vùng chữ của label.
   - **Giải pháp**: Rút ngắn text label (ví dụ `[Order Svc]` thay vì `[Order Processing Service]`), ưu tiên dây ngang (`L`/`R`), hạn chế dây dọc khi không cần thiết.
