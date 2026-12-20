# RTM — คอลัมน์การออกแบบ T12

ใช้คู่กับ RTM ใน [SRS 1.1](SRS-T12.pdf) โดยใช้รหัสข้อกำหนดเดิมและคงวิธีทวนสอบตาม baseline รายละเอียดอยู่ใน [SDD 1.0 บท 8](../design/SDD-T12.pdf) และ [OpenAPI](../design/openapi.yaml)

| รหัสข้อกำหนด | ส่วนใน SDD 1.0 | operationId ใน OpenAPI |
|---|---|---|
| DR-01 | 4.2 Identity Member / Consent | ดูส่วนออกแบบตามคอลัมน์กลาง |
| DR-02 | 4.2 สิทธิ์ Order/Address/Slip; 6.2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| DR-03 | 5.1 Omise; 6.2 Tokenization | ดูส่วนออกแบบตามคอลัมน์กลาง |
| DR-04 | 4.2 Consent; 6.1 SC-03 | registerMember |
| DR-05 | 4.2 การทำข้อมูลไม่ระบุตัวตน | ดูส่วนออกแบบตามคอลัมน์กลาง |
| DR-06 | 4.2 บาทและ decimal string; 6.2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| DR-07 | 4.2 UTC / Asia/Bangkok | ดูส่วนออกแบบตามคอลัมน์กลาง |
| FR-01.01 | 6.1 SC-01; แผนที่และสถานที่ | listPlaces |
| FR-01.02 | 6.1 SC-01; แผนที่และสถานที่ | listPlaces, getPlace |
| FR-01.03 | 6.1 SC-01; แผนที่และสถานที่ | listPlaces, getPlace |
| FR-01.04 | 6.1 SC-01; แผนที่และสถานที่ | listPlaces |
| FR-01.05 | 6.1 SC-01; แผนที่และสถานที่ | listPlaces |
| FR-02.01 | 6.1 SC-01; ข้อมูลชา / QR | listTeas |
| FR-02.02 | 6.1 SC-01; ข้อมูลชา / QR | getTea |
| FR-02.03 | 6.1 SC-01; ข้อมูลชา / QR | getTea |
| FR-02.04 | 6.1 SC-01; ข้อมูลชา / QR | downloadTeaQr |
| FR-02.05 | 6.1 SC-01; ข้อมูลชา / QR | getTea |
| FR-02.06 | 6.1 SC-01; ข้อมูลชา / QR | getTea, setTeaVisibility |
| FR-03.01 | 6.1 SC-02; รีวิว | listReviews |
| FR-03.02 | 6.1 SC-02; รีวิว | listReviews |
| FR-03.03 | 6.1 SC-02; รีวิว | createReview |
| FR-03.04 | 6.1 SC-02; รีวิว | createReview |
| FR-03.05 | 6.1 SC-02; รีวิว | createReview |
| FR-04.01 | 6.1 SC-02; แบบทดสอบ | getQuiz |
| FR-04.02 | 6.1 SC-02; แบบทดสอบ | scoreQuiz |
| FR-04.03 | 6.1 SC-02; แบบทดสอบ | scoreQuiz, setTeaVisibility |
| FR-04.04 | 6.1 SC-02; แบบทดสอบ | scoreQuiz |
| FR-04.05 | 6.1 SC-02; แบบทดสอบ | scoreQuiz |
| FR-04.06 | 6.1 SC-02; แบบทดสอบ | scoreQuiz |
| FR-05.01 | 4.2 Recommendation | listRecommendations |
| FR-05.02 | 4.2 Recommendation | listRecommendations |
| FR-05.03 | 4.2 Recommendation | listRecommendations |
| FR-05.04 | 4.2 Recommendation | listRecommendations |
| FR-05.05 | 4.2 Recommendation | listRecommendations |
| FR-05.06 | 4.2 Recommendation | listRecommendations |
| FR-06.01 | 4.2 Identity; 6.1 SC-03 | registerMember |
| FR-06.02 | 4.2 Identity; 6.1 SC-03 | registerMember |
| FR-06.03 | 4.2 Identity; 6.1 SC-03 | registerMember |
| FR-06.04 | 4.2 Identity; 6.1 SC-03 | createSession |
| FR-06.05 | 4.2 Identity; 6.1 SC-03 | createSession |
| FR-06.06 | 4.2 Identity; 6.1 SC-03 | getProfile, updateProfile |
| FR-06.07 | 4.2 Identity; 6.1 SC-03 | updateProfile |
| FR-06.08 | 4.2 Identity; 6.1 SC-03 | getProfile, getOrder, getSlipResult, readIdentityProjection, readPaymentContext |
| FR-06.09 | 4.2 Identity; 6.1 SC-03 | moderateReview, readIdentityProjection |
| FR-06.10 | 4.2 Identity; 6.1 SC-03 | registerMember |
| FR-06.11 | 4.2 Identity; 6.1 SC-03 | requestPasswordReset, resetPassword |
| FR-07.01 | 5.1 Checkout; 6.1 SC-04 | listProducts, getProduct |
| FR-07.02 | 5.1 Checkout; 6.1 SC-04 | listProducts |
| FR-07.03 | 5.1 Checkout; 6.1 SC-04 | getCart, addCartItem |
| FR-07.04 | 5.1 Checkout; 6.1 SC-04 | addCartItem |
| FR-07.05 | 5.1 Checkout; 6.1 SC-04 | getCart, saveShippingRate |
| FR-07.06 | 5.1 Checkout; 6.1 SC-04 | createOrder |
| FR-07.07 | 5.1 Checkout; 6.1 SC-04 | getPaymentModes |
| FR-07.08 | 5.1 Checkout; 6.1 SC-04 | listOrders, getOrder |
| FR-07.09 | 5.1 Checkout; 6.1 SC-04 | getOrder |
| FR-07.10 | 5.1 Checkout; 6.1 SC-04 | createOrder |
| FR-07.11 | 5.1 Checkout; 6.1 SC-04 | cancelOrder |
| FR-08.01 | 5.1 Slip OCR; 6.1 SC-05 | getTransferQr, attachSlip, readPaymentContext |
| FR-08.02 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip, readSlipImage |
| FR-08.03 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip |
| FR-08.04 | 5.1 OCR / Storage; 4.2 Slip | attachSlip |
| FR-08.05 | 5.1 Payment ตรวจ BRL-03 | attachSlip, readPaymentContext |
| FR-08.06 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip, applyPaymentResult |
| FR-08.07 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip, getSlipResult, applyPaymentResult |
| FR-08.08 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip, getSlipResult |
| FR-08.09 | 5.1 Slip OCR; 6.1 SC-05 | attachSlip |
| FR-09.01 | 5.1 Omise; 6.1 SC-05 | createCharge |
| FR-09.02 | 5.1 Omise; 6.1 SC-05 | createCharge, readPaymentContext |
| FR-09.03 | 5.1 Omise; 6.1 SC-05 | readCharge, receiveOmiseEvent |
| FR-09.04 | 5.1 Omise; 6.1 SC-05 | readCharge, receiveOmiseEvent, applyPaymentResult |
| FR-09.05 | 5.1 Omise; 6.1 SC-05 | readCharge, receiveOmiseEvent |
| FR-09.06 | 5.1 Omise; 6.1 SC-05 | receiveOmiseEvent, applyPaymentResult |
| FR-10.01 | 6.1 SC-06; เนื้อหาและสถิติ | saveContent |
| FR-10.02 | 6.1 SC-06; เนื้อหาและสถิติ | saveContent |
| FR-10.03 | 6.1 SC-06; เนื้อหาและสถิติ | listPlaces, saveContent |
| FR-10.04 | 6.1 SC-06; เนื้อหาและสถิติ | saveContent |
| FR-10.05 | 6.1 SC-06; เนื้อหาและสถิติ | moderateReview |
| FR-10.06 | 6.1 SC-06; เนื้อหาและสถิติ | getSales |
| FR-10.07 | 6.1 SC-06; เนื้อหาและสถิติ | getSales |
| FR-10.08 | 6.1 SC-06; เนื้อหาและสถิติ | setTeaVisibility |
| FR-11.01 | 4.2 InventoryMovement; 5.2 | saveInventory |
| FR-11.02 | 4.2 InventoryMovement; 5.2 | saveInventory |
| FR-11.03 | 4.2 InventoryMovement; 5.2 | createOrder, saveInventory |
| FR-11.04 | 4.2 InventoryMovement; 5.2 | cancelOrder, saveInventory |
| FR-11.05 | 5.2 ตัวตั้งเวลายกเลิก; 4.2 InventoryMovement | saveInventory |
| FR-11.06 | 4.2 InventoryMovement; 5.2 | createOrder, saveInventory |
| FR-12.01 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | listAdminOrders |
| FR-12.02 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | listAdminOrders, decideSlip |
| FR-12.03 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | decideSlip |
| FR-12.04 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | decideSlip |
| FR-12.05 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | recordShipment |
| FR-12.06 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | markReconciled, recordShipment |
| FR-12.07 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | recordShipment |
| FR-12.08 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | adminCancelOrder |
| FR-12.09 | 5.1 จัดส่ง; 5.2; 6.1 SC-06 | saveShippingRate |
| FR-13.01 | 4.2 Settings; 6.1 SC-06 | getPaymentSettings, savePaymentSettings |
| FR-13.02 | 4.2 Settings; 6.1 SC-06 | savePaymentSettings |
| FR-13.03 | 4.2 Settings; 6.1 SC-06 | getTransferQr, savePaymentSettings |
| FR-13.04 | 4.2 Settings; 6.1 SC-06 | savePaymentSettings |
| FR-13.05 | 4.2 Settings; 6.1 SC-06 | getPaymentSettings, savePaymentSettings |
| FR-13.06 | 4.2 Settings; 6.1 SC-06 | createCharge, savePaymentSettings |
| FR-13.07 | 4.2 Settings; 6.1 SC-06 | getPaymentModes, savePaymentSettings |
| FR-14.01 | 4.2 EmailOutbox: ชำระสำเร็จ | applyPaymentResult |
| FR-14.02 | 4.2 EmailOutbox: จัดส่ง; 5.1 UC-10 | recordShipment |
| FR-14.03 | 4.2 EmailOutbox: ยกเลิก | cancelOrder, adminCancelOrder |
| FR-14.04 | 4.2 EmailOutbox: แจ้งผลตรวจสลิป | decideSlip |
| FR-14.05 | 4.2 Consent; 6.2 ข่าวสาร | queueNewsletter, readIdentityProjection |
| FR-14.06 | 4.2 Consent; 6.2 ยกเลิกข่าวสาร | queueNewsletter |
| FR-14.07 | 4.2 EmailOutbox; 6.1 SC-06 | listDeliveryLog |
| NFR-01 | 3.3 Commerce Catalog/Recommendation; 6.1 SC-02 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-02 | 6.1 โครงหน้าจอและ UAT ใน CP2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-03 | 6.1 หน้าจอ responsive | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-04 | 4.2 Place/Tea; 6.1 i18n | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-05 | 3.4 HTTPS; 6.2 x-roles | readIdentityProjection |
| NFR-06 | 4.2 Private Slip/Consent; 6.2 | getProfile, readSlipImage |
| NFR-07 | 5.1–5.2 คำสั่งซื้อ สต๊อก และ dedup | createOrder |
| NFR-08 | 3.4 readiness; เกณฑ์รอบ V1–V3 ใน CP2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-09 | 6.1 หน้าหลัก; browser matrix ใน CP2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-10 | 4.2 Settings; 6.1 SC-06 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-11 | 5.1 OCR; 4.2 Slip | ดูส่วนออกแบบตามคอลัมน์กลาง |
| NFR-12 | 3.3 โมดูลหลัก; coverage ใน CP2 | ดูส่วนออกแบบตามคอลัมน์กลาง |
| SI-01 | 5.1 Omise; 6.2 Omise Test | ดูส่วนออกแบบตามคอลัมน์กลาง |
| SI-02 | 3.4 SMTP; 6.2 EmailOutbox | ดูส่วนออกแบบตามคอลัมน์กลาง |
| UI-01 | 6.1 SC-01; แผนที่ | listPlaces |
| UI-02 | 6.1 SC-01/SC-02; รีวิวและแบบทดสอบ | ดูส่วนออกแบบตามคอลัมน์กลาง |
| UI-03 | 6.1 SC-02/SC-04; รายละเอียดและตะกร้า | ดูส่วนออกแบบตามคอลัมน์กลาง |
| UI-04 | 6.1 SC-05; ชำระและติดตาม | ดูส่วนออกแบบตามคอลัมน์กลาง |
| UI-05 | 6.1 SC-06; จัดการร้าน | ดูส่วนออกแบบตามคอลัมน์กลาง |
