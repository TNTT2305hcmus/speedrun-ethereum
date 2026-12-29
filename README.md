# LAB 03: SPEEDRUN ETHEREUM

- **Họ và tên:** Trần Nguyễn Trí Thanh
- **MSSV:** 23120356

## Mô tả

Repository lưu trữ bài làm **Lab 03 – SpeedRun Ethereum**, bao gồm 6 thử thách xây dựng, kiểm thử, triển khai (deploy) và xác minh (verify) các ứng dụng phi tập trung (dApp) cùng smart contract trên Ethereum bằng Scaffold-ETH 2:

1. **Challenge 0 – Tokenization** (`challenge-tokenization`): Triển khai hợp đồng ERC-721 NFT, quản lý minting, overrides và tìm hiểu gas/wallets.
2. **Challenge 1 – Decentralized Crowdfunding** (`challenge-crowdfunding`): Xây dựng hợp đồng gọi vốn cộng đồng với cơ chế đóng góp (`contribute`), rút tiền (`withdraw`), state machine theo deadline/threshold và hàm `receive`.
3. **Challenge 2 – Token Vendor** (`challenge-token-vendor`): Tạo token chuẩn ERC-20 và hợp đồng Vendor hỗ trợ mua/bán token (`buyTokens`, `sellTokens`) và rút ETH (`Ownable`).
4. **Challenge 3 – Dice Game** (`challenge-dice-game`): Phân tích tính ngẫu nhiên trên chuỗi (on-chain randomness) và triển khai hợp đồng `RiggedRoll` để dự đoán kết quả trước khi gọi `rollTheDice`.
5. **Challenge 4 – Minimum Viable DEX** (`challenge-dex`): Triển khai sàn giao dịch phi tập trung theo công thức AMM constant-product ($x \cdot y = k$), hỗ trợ khởi tạo thanh khoản, tính giá, hoán đổi ETH/Token và nạp/rút thanh khoản.
6. **Challenge 5 – Oracles** (`challenge-oracles`): Xây dựng các mô hình Oracle gồm Whitelist Oracle, Staking Oracle và Optimistic Oracle (cơ chế dispute, rewards và quản lý trạng thái).
