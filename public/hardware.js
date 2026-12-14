
/**
 * Travel Mystery Box
 * Raspberry Pi 5 虛擬硬體控制面板
 * Frontend Hardware Controller
 */

(function () {

  "use strict";

  // 硬體 API 基礎路徑
  const HARDWARE_API = "/api/hardware";

  // 自動更新間隔：1 秒
  const REFRESH_INTERVAL = 1000;

  let currentState = null;
  let refreshTimer = null;
  let isBusy = false;
  let isRefreshing = false;
  let apiOnline = false;
  let requestVersion = 0;

  // 取得 HTML 元素
  function getElement(id) {
    return document.getElementById(id);
  }

  // 修改文字
  function setText(id, text) {
    const element = getElement(id);

    if (element) {
      element.textContent = text;
    }
  }

  // 修改 active 狀態
  function setActive(id, active) {
    const element = getElement(id);

    if (element) {
      element.classList.toggle(
        "active",
        Boolean(active)
      );
    }
  }

  // 顯示操作訊息
  function showMessage(message, type = "info") {

    const element = getElement("hw-message");

    if (!element) return;

    element.textContent = message;

    element.classList.remove(
      "success",
      "error"
    );

    if (type === "success") {
      element.classList.add("success");
    }

    if (type === "error") {
      element.classList.add("error");
    }

  }

  function updateButtons() {

    // 檢查旅行盲盒整合流程是否正在執行
    const integrationBusy = Boolean(

        window.TravelBoxIntegration &&
        typeof window.TravelBoxIntegration.isBusy
            === "function" &&
        window.TravelBoxIntegration.isBusy()

    );

    // 檢查硬體是否正在進行觸發動畫
    const hardwareTriggered =
        currentState?.status === "triggered";

    const ids = [

        "hw-led-button",

        "hw-buzzer-button",

        "hw-trigger-button",

        "hw-reset-button"

    ];

    ids.forEach(id => {

        const element = getElement(id);

        if (element) {

            element.disabled =

                isBusy ||

                integrationBusy ||

                hardwareTriggered ||

                !apiOnline ||

                !currentState ||

                !currentState.ready;

        }

    });

    const refreshButton =
        getElement("hw-refresh-button");

    if (refreshButton) {

        refreshButton.disabled =

            isBusy || isRefreshing;

    }

}

  // 顯示 API 連線狀態
  function setConnectionStatus(online) {

    apiOnline = online;

    const badge =
      getElement("hw-connection-badge");

    if (badge) {

      badge.classList.remove(
        "online",
        "offline"
      );

      if (online) {

        badge.textContent =
          currentState?.ready
            ? "裝置就緒"
            : "API 已連線";

        badge.classList.add("online");

      } else {

        badge.textContent = "API 離線";
        badge.classList.add("offline");

      }

    }

    updateButtons();

  }

  // 格式化觸發時間
  function formatTriggerTime(value) {

    if (!value) {
      return "尚未觸發";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "時間格式錯誤";
    }

    return date.toLocaleString(
      "zh-TW",
      {
        timeZone: "Asia/Taipei",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }
    );

  }

  // 硬體狀態中文化
  function formatStatus(status) {

    const statusMap = {
      idle: "待機中",
      triggered: "已觸發",
      busy: "處理中",
      error: "發生錯誤"
    };

    return statusMap[status] ||
      status ||
      "未知狀態";

  }

  // 呼叫後端 API
  async function hardwareRequest(
    endpoint,
    method = "GET",
    body = null
  ) {

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 8000);

    const options = {
      method,
      cache: "no-store",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json"
      }
    };

    if (body !== null) {
      options.body = JSON.stringify(body);
    }

    try {

      const response = await fetch(
        `${HARDWARE_API}${endpoint}`,
        options
      );

      let result;

      try {

        result = await response.json();

      } catch {

        throw new Error(
          `API 回傳格式錯誤（HTTP ${response.status}）`
        );

      }

      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          `HTTP ${response.status}`
        );

      }

      return result;

    } finally {

      clearTimeout(timeout);

    }

  }

  // 更新網頁上的硬體狀態
  function renderHardwareState(state) {

    if (!state) return;

    currentState = state;

    // 執行模式
    setText(
      "hw-mode",
      state.mode === "simulation"
        ? "虛擬硬體模擬"
        : state.mode === "raspberry-pi"
          ? "Raspberry Pi 模式"
          : state.mode || "未知模式"
    );

    // 實體裝置連線狀態
    setText(
      "hw-connected",
      state.connected
        ? "已連接"
        : "尚未連接"
    );

    // 裝置名稱
    setText(
      "hw-device",
      state.device || "Raspberry Pi 5"
    );

    // 裝置運作狀態
    setText(
      "hw-status",
      formatStatus(state.status)
    );

    // LED 狀態
    setText(
      "hw-led-state",
      state.led ? "ON" : "OFF"
    );

    setActive(
      "hw-led-state",
      state.led
    );

    setActive(
      "hw-led-indicator",
      state.led
    );

    setActive(
      "hw-board-led",
      state.led
    );

    setText(
      "hw-led-button",
      state.led
        ? "關閉 LED"
        : "開啟 LED"
    );

    // 蜂鳴器狀態
    setText(
      "hw-buzzer-state",
      state.buzzer ? "ON" : "OFF"
    );

    setActive(
      "hw-buzzer-state",
      state.buzzer
    );

    setActive(
      "hw-buzzer-indicator",
      state.buzzer
    );

    setActive(
      "hw-board-buzzer",
      state.buzzer
    );

    setText(
      "hw-buzzer-button",
      state.buzzer
        ? "關閉蜂鳴器"
        : "開啟蜂鳴器"
    );

    // 按鈕觸發次數
    setText(
      "hw-button-count",
      `${state.buttonPressCount || 0} 次`
    );

    // 最近觸發時間
    setText(
      "hw-last-trigger",
      formatTriggerTime(state.lastTriggered)
    );

    setConnectionStatus(true);

  }

  // 從後端取得硬體狀態
  async function refreshHardwareStatus(
    showNotification = false
  ) {

    if (isRefreshing || isBusy) {
      return;
    }

    isRefreshing = true;

    const version = requestVersion;

    updateButtons();

    try {

      const result = await hardwareRequest(
        "/status"
      );

      // 避免舊的查詢結果覆蓋新的操作結果
      if (version !== requestVersion) {
        return;
      }

      const wasOffline = !apiOnline;

      renderHardwareState(result.data);

      if (showNotification || wasOffline) {

        showMessage(
          "硬體控制 API 已連線，裝置狀態已同步。",
          "success"
        );

      }

    } catch (error) {

      if (version !== requestVersion) {
        return;
      }

      console.error(
        "[Hardware] 狀態讀取失敗：",
        error
      );

      setConnectionStatus(false);

      showMessage(
        `無法取得硬體狀態：${error.message}`,
        "error"
      );

    } finally {

      isRefreshing = false;
      updateButtons();

    }

  }

  // 統一處理硬體操作
  async function executeHardwareAction(
    endpoint,
    body = null
  ) {

    if (isBusy || !apiOnline) {
      return false;
    }

    isBusy = true;

    // 讓之前尚未完成的狀態查詢失效
    requestVersion += 1;

    updateButtons();

    try {

      const result = await hardwareRequest(
        endpoint,
        "POST",
        body
      );

      if (result.data) {
        renderHardwareState(result.data);
      }

      showMessage(
        result.message || "操作成功",
        "success"
      );

      return true;

    } catch (error) {

      console.error(
        "[Hardware] 操作失敗：",
        error
      );

      showMessage(
        `操作失敗：${error.message}`,
        "error"
      );

      setConnectionStatus(false);

      return false;

    } finally {

      isBusy = false;
      updateButtons();

    }

  }

  // 切換 LED
  async function toggleLED() {

    if (!currentState) return;

    await executeHardwareAction(
      "/led",
      {
        enabled: !currentState.led
      }
    );

  }

  // 切換蜂鳴器
  async function toggleBuzzer() {

    if (!currentState) return;

    await executeHardwareAction(
      "/buzzer",
      {
        enabled: !currentState.buzzer
      }
    );

  }

  // 模擬實體盲盒按鈕
  async function triggerHardwareButton() {

    return await executeHardwareAction(
      "/button"
    );

  }

  // 重設硬體
  async function resetHardware() {

    return await executeHardwareAction(
      "/reset"
    );

  }

  // 開始自動同步
  function startAutoRefresh() {

    stopAutoRefresh();

    refreshTimer = setInterval(() => {

      if (!document.hidden) {
        refreshHardwareStatus(false);
      }

    }, REFRESH_INTERVAL);

  }

  // 停止自動同步
  function stopAutoRefresh() {

    if (refreshTimer !== null) {

      clearInterval(refreshTimer);
      refreshTimer = null;

    }

  }

  // 綁定按鈕事件
  function bindHardwareEvents() {

    getElement("hw-led-button")
      ?.addEventListener(
        "click",
        toggleLED
      );

    getElement("hw-buzzer-button")
      ?.addEventListener(
        "click",
        toggleBuzzer
      );

    // 虛擬實體按鈕與旅行盲盒整合
    getElement("hw-trigger-button")
        ?.addEventListener(
            "click",
            async () => {

                if (
                    window.TravelBoxIntegration &&
                    typeof window.TravelBoxIntegration.open
                        === "function"
                ) {

                    await window.TravelBoxIntegration
                        .open("hardware");

                } else {

                    // 整合模組尚未載入時，
                    // 保留原本的硬體模擬功能
                    await triggerHardwareButton();

                }

            }
        );

    getElement("hw-reset-button")
      ?.addEventListener(
        "click",
        resetHardware
      );

    getElement("hw-refresh-button")
      ?.addEventListener(
        "click",
        () => refreshHardwareStatus(true)
      );

    // 回到網頁時重新同步
    document.addEventListener(
      "visibilitychange",
      () => {

        if (!document.hidden) {
          refreshHardwareStatus(false);
        }

      }
    );

  }

  // 初始化硬體控制面板
  async function initHardwarePanel() {

    const panel =
      getElement("hardware-panel");

    if (!panel) {

      console.warn(
        "[Hardware] 找不到硬體控制面板"
      );

      return;

    }

    // 防止重複初始化
    if (panel.dataset.initialized === "true") {
      return;
    }

    panel.dataset.initialized = "true";

    console.log(
      "[Hardware] 初始化虛擬硬體控制面板"
    );

    bindHardwareEvents();

    await refreshHardwareStatus(true);

    startAutoRefresh();

  }

  // 提供下一階段整合使用
  window.TravelHardware = {

    refresh: refreshHardwareStatus,

    trigger: triggerHardwareButton,

    reset: resetHardware,

    // 提供旅行盲盒整合模組同步按鈕狀態
    syncButtons: updateButtons,

    getState: function () {

        return currentState
            ? { ...currentState }
            : null;

    }

};

  // 網頁載入後初始化
  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initHardwarePanel
    );

  } else {

    initHardwarePanel();

  }

  window.addEventListener(
    "pagehide",
    stopAutoRefresh
  );

  window.addEventListener(
    "pageshow",
    () => {

      if (getElement("hardware-panel")
          ?.dataset.initialized === "true") {

        startAutoRefresh();
        refreshHardwareStatus(false);

      }

    }
  );

})();
