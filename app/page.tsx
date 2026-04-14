"use client";

import { useState } from "react";
import styles from "./page.module.css";

interface Asset {
  id: number;
  name: string;
  category: string;
  serialNumber: string;
  purchaseDate: string;
  price: number;
  manager: string;
  location: string;
}

interface AssetMovement {
  id: number;
  assetName: string;
  fromManager: string;
  toManager: string;
  date: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"register" | "allocation" | "history">("register");
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: 1,
      name: "Dell 모니터",
      category: "기기",
      serialNumber: "SN123456",
      purchaseDate: "2024-01-15",
      price: 250000,
      manager: "김철수",
      location: "개발팀",
    },
  ]);
  const [movements, setMovements] = useState<AssetMovement[]>([
    {
      id: 1,
      assetName: "Dell 모니터",
      fromManager: "이영희",
      toManager: "김철수",
      date: "2024-01-20",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    category: "기기",
    serialNumber: "",
    purchaseDate: "",
    price: "",
    manager: "",
    location: "",
  });

  const [movementForm, setMovementForm] = useState({
    assetId: "",
    fromManager: "",
    toManager: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMovementChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setMovementForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegisterAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.purchaseDate || !formData.manager) {
      alert("필수 항목을 입력하세요.");
      return;
    }
    const newAsset: Asset = {
      id: assets.length + 1,
      name: formData.name,
      category: formData.category,
      serialNumber: formData.serialNumber,
      purchaseDate: formData.purchaseDate,
      price: Number(formData.price) || 0,
      manager: formData.manager,
      location: formData.location,
    };
    setAssets((prev) => [...prev, newAsset]);
    setFormData({
      name: "",
      category: "기기",
      serialNumber: "",
      purchaseDate: "",
      price: "",
      manager: "",
      location: "",
    });
    alert("자산이 등록되었습니다.");
  };

  const handleRecordMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!movementForm.assetId || !movementForm.fromManager || !movementForm.toManager) {
      alert("필수 항목을 입력하세요.");
      return;
    }
    const selectedAsset = assets.find((a) => a.id === Number(movementForm.assetId));
    if (!selectedAsset) {
      alert("자산을 찾을 수 없습니다.");
      return;
    }
    const newMovement: AssetMovement = {
      id: movements.length + 1,
      assetName: selectedAsset.name,
      fromManager: movementForm.fromManager,
      toManager: movementForm.toManager,
      date: new Date().toISOString().split("T")[0],
    };
    setMovements((prev) => [...prev, newMovement]);
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === Number(movementForm.assetId)
          ? { ...asset, manager: movementForm.toManager }
          : asset
      )
    );
    setMovementForm({
      assetId: "",
      fromManager: "",
      toManager: "",
    });
    alert("자산 배치가 기록되었습니다.");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>자산관리 시스템</h1>
        <p>자산 등록, 분류, 배치 및 담당자 추적</p>
      </header>

      <nav className={styles.nav}>
        <button
          className={`${styles.tabButton} ${activeTab === "register" ? styles.active : ""}`}
          onClick={() => setActiveTab("register")}
        >
          자산 등록
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === "allocation" ? styles.active : ""}`}
          onClick={() => setActiveTab("allocation")}
        >
          자산 배치
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === "history" ? styles.active : ""}`}
          onClick={() => setActiveTab("history")}
        >
          이동 이력
        </button>
      </nav>

      <main className={styles.main}>
        {activeTab === "register" && (
          <section className={styles.section}>
            <h2>자산 등록 및 분류</h2>
            <p className={styles.description}>
              구매한 모든 자산(기기, 가구, 소프트웨어 라이선스 등)을 카테고리별로 등록하고 관리합니다.
            </p>

            <form onSubmit={handleRegisterAsset} className={styles.form}>
              <div className={styles.formGroup}>
                <label>자산명 *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="예: Dell 모니터"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>카테고리</label>
                <select name="category" value={formData.category} onChange={handleFormChange}>
                  <option>기기</option>
                  <option>가구</option>
                  <option>소프트웨어 라이선스</option>
                  <option>기타</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>시리얼번호</label>
                <input
                  type="text"
                  name="serialNumber"
                  value={formData.serialNumber}
                  onChange={handleFormChange}
                  placeholder="예: SN123456"
                />
              </div>

              <div className={styles.formGroup}>
                <label>구매일 *</label>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>가격 (원)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleFormChange}
                  placeholder="250000"
                />
              </div>

              <div className={styles.formGroup}>
                <label>담당자 *</label>
                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleFormChange}
                  placeholder="예: 김철수"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>위치/부서</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleFormChange}
                  placeholder="예: 개발팀"
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                자산 등록
              </button>
            </form>

            <div className={styles.assetList}>
              <h3>등록된 자산 목록</h3>
              {assets.length === 0 ? (
                <p className={styles.emptyMessage}>등록된 자산이 없습니다.</p>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>자산명</th>
                      <th>카테고리</th>
                      <th>구매일</th>
                      <th>가격</th>
                      <th>담당자</th>
                      <th>부서</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((asset) => (
                      <tr key={asset.id}>
                        <td>{asset.name}</td>
                        <td>{asset.category}</td>
                        <td>{asset.purchaseDate}</td>
                        <td>{asset.price.toLocaleString()}</td>
                        <td>{asset.manager}</td>
                        <td>{asset.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {activeTab === "allocation" && (
          <section className={styles.section}>
            <h2>자산 배치 및 담당자 추적</h2>
            <p className={styles.description}>
              누가 어떤 자산을 현재 보유하고 있는지 실시간으로 추적할 수 있습니다.
            </p>

            <form onSubmit={handleRecordMovement} className={styles.form}>
              <div className={styles.formGroup}>
                <label>자산 선택 *</label>
                <select
                  name="assetId"
                  value={movementForm.assetId}
                  onChange={handleMovementChange}
                  required
                >
                  <option value="">-- 자산을 선택하세요 --</option>
                  {assets.map((asset) => (
                    <option key={asset.id} value={asset.id}>
                      {asset.name} (담당자: {asset.manager})
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>기존 담당자 *</label>
                <input
                  type="text"
                  name="fromManager"
                  value={movementForm.fromManager}
                  onChange={handleMovementChange}
                  placeholder="예: 이영희"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>신규 담당자 *</label>
                <input
                  type="text"
                  name="toManager"
                  value={movementForm.toManager}
                  onChange={handleMovementChange}
                  placeholder="예: 김철수"
                  required
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                배치 기록
              </button>
            </form>

            <div className={styles.allocationStatus}>
              <h3>현재 자산 배치 현황</h3>
              {assets.length === 0 ? (
                <p className={styles.emptyMessage}>배치된 자산이 없습니다.</p>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>자산명</th>
                      <th>현재 담당자</th>
                      <th>부서/위치</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((asset) => (
                      <tr key={asset.id}>
                        <td>{asset.name}</td>
                        <td>{asset.manager}</td>
                        <td>{asset.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {activeTab === "history" && (
          <section className={styles.section}>
            <h2>자산 이동 이력</h2>
            <p className={styles.description}>자산의 배치 이동 이력을 기록하여 자산 분실 및 관리 책임을 명확히 합니다.</p>

            <div className={styles.historyList}>
              {movements.length === 0 ? (
                <p className={styles.emptyMessage}>이동 이력이 없습니다.</p>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>자산명</th>
                      <th>기존 담당자</th>
                      <th>신규 담당자</th>
                      <th>이동 일시</th>
                    </tr>
                  </thead>
                  <tbody>
                    {movements.map((movement) => (
                      <tr key={movement.id}>
                        <td>{movement.assetName}</td>
                        <td>{movement.fromManager}</td>
                        <td>{movement.toManager}</td>
                        <td>{movement.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
